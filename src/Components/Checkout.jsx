import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  confirmEnrollment,
  createPaymentOrder,
  verifyPayment,
} from "../store/slices/paymentSlice";
import { clearCart, getCartItems, isLoggedIn } from "../utils/cart";
import {
  addPurchasedCoursesForUser,
  notifyEnrollmentsUpdated,
} from "../utils/enrollment";
import { buildMediaUrl } from "../utils/media";

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [items, setItems] = useState(() => getCartItems());
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    const syncCart = () => setItems(getCartItems());

    window.addEventListener("cart-updated", syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener("cart-updated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const totalAmount = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price || 0), 0),
    [items],
  );

  const loadRazorpay = () =>
    new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleBuyAll = async () => {
    if (!items.length || processing) {
      return;
    }

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      alert("Please login first to continue.");
      navigate("/login");
      return;
    }

    const razorpayLoaded = await loadRazorpay();
    if (!razorpayLoaded) {
      alert("Razorpay SDK failed to load");
      return;
    }

    setProcessing(true);

    try {
      const order = await dispatch(createPaymentOrder(totalAmount)).unwrap();

      const options = {
        key: "rzp_test_SGLTEHXsT6poOf",
        amount: order.amount,
        currency: order.currency,
        name: "EduBlink",
        description: `${items.length} Courses Purchase`,
        order_id: order.id,
        handler: async (response) => {
          try {
            await dispatch(
              verifyPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                userId,
                courseId: items[0]?.id,
              }),
            ).unwrap();

            const courseIds = items.map((item) => Number(item.id)).filter(Boolean);
            addPurchasedCoursesForUser(userId, courseIds);

            const enrollmentResults = await Promise.allSettled(
              courseIds.map((courseId) =>
                dispatch(
                  confirmEnrollment({
                    userId,
                    courseId,
                  }),
                ).unwrap(),
              ),
            );

            const failedCount = enrollmentResults.filter(
              (result) => result.status === "rejected",
            ).length;

            clearCart();
            setItems([]);
            notifyEnrollmentsUpdated();

            if (failedCount > 0) {
              alert(
                "Payment successful. Courses are available in My Courses, but some enrollments could not sync with server.",
              );
            } else {
              alert("Payment successful. All courses have been added to My Courses.");
            }

            navigate("/my-courses");
          } catch (error) {
            const message =
              typeof error === "string"
                ? error
                : error?.message || "Enrollment update failed after payment";
            alert(message);
          } finally {
            setProcessing(false);
          }
        },
        prefill: {
          email: JSON.parse(localStorage.getItem("user") || "{}")?.email,
        },
        theme: {
          color: "#1AB69D",
        },
      };

      const razor = new window.Razorpay(options);
      razor.on("payment.failed", () => {
        setProcessing(false);
      });
      razor.open();
    } catch (error) {
      const message =
        typeof error === "string" ? error : error?.message || "Checkout failed";
      alert(message);
      setProcessing(false);
    }
  };

  if (!items.length) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="text-gray-600 mt-4">Your cart is empty.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            to="/courses"
            className="px-5 py-2 rounded-md bg-[#1AB69D] text-white hover:bg-[#159a86] transition"
          >
            Browse Courses
          </Link>
          <Link
            to="/my-courses"
            className="px-5 py-2 rounded-md border border-gray-300 hover:bg-gray-100 transition"
          >
            Go to My Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <img
                src={buildMediaUrl(item.imagePath || item.imagepath || item.image_path)}
                alt={item.title}
                className="w-full sm:w-36 h-24 object-cover rounded-md"
              />
              <div className="flex-1">
                <h2 className="font-semibold text-lg">{item.title}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  {item.level || "Beginner"} | {item.duration || "Self paced"}
                </p>
              </div>
              <p className="font-semibold text-[#E53935]">Rs {Number(item.price || 0)}</p>
            </div>
          ))}
        </div>

        <div className="border rounded-xl p-5 h-fit sticky top-24">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <p className="text-sm text-gray-600">Courses: {items.length}</p>
          <p className="text-sm text-gray-600 mt-1">Payment: Single transaction</p>
          <div className="border-t mt-4 pt-4">
            <p className="text-lg font-semibold">
              Total: <span className="text-[#E53935]">$ {totalAmount.toFixed(2)}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleBuyAll}
            disabled={processing}
            className="w-full mt-5 py-3 rounded-md bg-[#1AB69D] text-white font-semibold hover:bg-[#159a86] transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {processing ? "Processing..." : "Buy All Courses"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
