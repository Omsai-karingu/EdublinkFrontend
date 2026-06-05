import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  confirmEnrollment,
  createPaymentOrder,
  verifyPayment,
} from "../../store/slices/paymentSlice";

const demoCourse = {
  id: 1,
  title: "React Mastery",
  price: 999,
};

const RazorpayPayment = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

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

  const handleBuyNow = async () => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    if (!userId || !token) {
      alert("Please login first to purchase this course.");
      navigate("/login");
      return;
    }

    const loaded = await loadRazorpay();

    if (!loaded) {
      alert("Razorpay SDK failed to load");
      return;
    }

    try {
      const order = await dispatch(createPaymentOrder(demoCourse.price)).unwrap();

      const options = {
        key: "rzp_test_SGLTEHXsT6poOf",
        amount: order.amount,
        currency: order.currency,
        name: "EduBlink",
        description: demoCourse.title,
        order_id: order.id,
        handler: async (response) => {
          await dispatch(
            verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              userId,
              courseId: demoCourse.id,
            })
          ).unwrap();

          await dispatch(
            confirmEnrollment({
              userId,
              courseId: demoCourse.id,
            })
          ).unwrap();

          alert("Payment successful");
          navigate("/my-courses");
        },
        prefill: {
          name: "Student",
          email: "student@gmail.com",
          contact: "9999999999",
        },
        theme: {
          color: "#1AB69D",
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      const message =
        typeof error === "string" ? error : error?.message || "Payment failed";
      alert(message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8fafa",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Razorpay Demo Payment</h2>

      <h3>Course: {demoCourse.title}</h3>
      <p>Price: $ {demoCourse.price}</p>

      <button
        style={{
          padding: "12px 30px",
          background: "#1AB69D",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          cursor: "pointer",
          marginTop: "20px",
        }}
        onClick={handleBuyNow}
      >
        Buy Now
      </button>
    </div>
  );
};

export default RazorpayPayment;
