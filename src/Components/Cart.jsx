// import React, { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   clearCart,
//   getCartItems,
//   isLoggedIn,
//   removeCourseFromCart,
// } from "../utils/cart";
// import {
//   addPurchasedCoursesForUser,
//   notifyEnrollmentsUpdated,
// } from "../utils/enrollment";
// import { buildMediaUrl } from "../utils/media";
// import {
//   confirmEnrollment,
//   createPaymentOrder,
//   verifyPayment,
// } from "../store/slices/paymentSlice";
// import { toSlug } from "../utils/slug";

// const Cart = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [items, setItems] = useState(() => getCartItems());
//   const [processing, setProcessing] = useState(false);
//   const selector = useSelector((state)=>state.cart.value);
//   console.log(selector);
  
//   useEffect(() => {
//     if (!isLoggedIn()) {
//       navigate("/login");
//     }
//   }, [navigate]);

//   useEffect(() => {
//     const syncCart = () => setItems(getCartItems());

//     window.addEventListener("cart-updated", syncCart);
//     window.addEventListener("storage", syncCart);

//     return () => {
//       window.removeEventListener("cart-updated", syncCart);
//       window.removeEventListener("storage", syncCart);
//     };
//   }, []);

//   const totalPrice = useMemo(
//     () => items.reduce((sum, item) => sum + Number(item.price || 0), 0),
//     [items],
//   );

//   const handleRemove = (courseId) => {
//     const updatedItems = removeCourseFromCart(courseId);
//     setItems(updatedItems);
//   };

//   const handleClearCart = () => {
//     clearCart();
//     setItems([]);
//   };

//   const loadRazorpay = () =>
//     new Promise((resolve) => {
//       if (window.Razorpay) {
//         resolve(true);
//         return;
//       }

//       const script = document.createElement("script");
//       script.src = "https://checkout.razorpay.com/v1/checkout.js";
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);
//       document.body.appendChild(script);
//     });

//   const handleBuyAllCourses = async () => {
//     if (!items.length || processing) {
//       return;
//     }

//     const token = localStorage.getItem("token");
//     const userId = localStorage.getItem("userId");

//     if (!token || !userId) {
//       alert("Please login first to continue.");
//       navigate("/login");
//       return;
//     }

//     const razorpayLoaded = await loadRazorpay();
//     if (!razorpayLoaded) {
//       alert("Razorpay SDK failed to load");
//       return;
//     }

//     setProcessing(true);

//     try {
//       const order = await dispatch(createPaymentOrder(totalPrice)).unwrap();

//       const options = {
//         key: "rzp_test_SGLTEHXsT6poOf",
//         amount: order.amount,
//         currency: order.currency,
//         name: "EduBlink",
//         description: `${items.length} Courses Purchase`,
//         order_id: order.id,
//         handler: async (response) => {
//           try {
//             await dispatch(
//               verifyPayment({
//                 razorpay_order_id: response.razorpay_order_id,
//                 razorpay_payment_id: response.razorpay_payment_id,
//                 razorpay_signature: response.razorpay_signature,
//                 userId,
//                 courseId: items[0]?.id,
//               }),
//             ).unwrap();

//             const courseIds = items.map((item) => Number(item.id)).filter(Boolean);
//             addPurchasedCoursesForUser(userId, courseIds);

//             const enrollmentResults = await Promise.allSettled(
//               courseIds.map((courseId) =>
//                 dispatch(
//                   confirmEnrollment({
//                     userId,
//                     courseId,
//                   }),
//                 ).unwrap(),
//               ),
//             );

//             const failedCount = enrollmentResults.filter(
//               (result) => result.status === "rejected",
//             ).length;

//             clearCart();
//             setItems([]);
//             notifyEnrollmentsUpdated();

//             if (failedCount > 0) {
//               alert(
//                 "Payment successful. Courses are available in My Courses, but some enrollments could not sync with server.",
//               );
//             } else {
//               alert("Payment successful. All courses are now available in My Courses.");
//             }

//             navigate("/my-courses");
//           } catch (error) {
//             const message =
//               typeof error === "string"
//                 ? error
//                 : error?.message || "Enrollment update failed after payment";
//             alert(message);
//           } finally {
//             setProcessing(false);
//           }
//         },
//         prefill: {
//           email: JSON.parse(localStorage.getItem("user") || "{}")?.email,
//         },
//         theme: {
//           color: "#1AB69D",
//         },
//       };

//       const razor = new window.Razorpay(options);
//       razor.on("payment.failed", () => {
//         setProcessing(false);
//       });
//       razor.open();
//     } catch (error) {
//       const message =
//         typeof error === "string" ? error : error?.message || "Checkout failed";
//       alert(message);
//       setProcessing(false);
//     }
//   };

//   if (!items.length) {
//     return (
//       <div className="max-w-4xl mx-auto px-4 py-16 text-center">
//         <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
//         <p className="mt-3 text-gray-500">
//           Add courses using the heart icon from course cards.
//         </p>
//         <Link
//           to="/courses"
//           className="inline-block mt-6 px-6 py-3 bg-[#1AB69D] text-white rounded-lg hover:bg-[#159a86] transition"
//         >
//           Browse Courses
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-10">
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
//         <h1 className="text-3xl font-bold">Cart</h1>
//         <button
//           type="button"
//           onClick={handleClearCart}
//           className="px-4 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition"
//         >
//           Clear Cart
//         </button>
//       </div>

//       <div className="grid gap-5">
//         {items.map((item) => (
//           <div
//             key={item.id}
//             className="border rounded-xl p-4 flex flex-col md:flex-row md:items-center gap-4"
//           >
//             <img
//               src={buildMediaUrl(item.imagePath || item.imagepath || item.image_path)}
//               alt={item.title}
//               className="w-full md:w-40 h-28 object-cover rounded-lg"
//             />

//             <div className="flex-1">
//               <h2 className="text-lg font-semibold">{item.title}</h2>
//               <p className="text-sm text-gray-500 mt-1">
//                 {item.level || "Beginner"} | {item.duration || "Self paced"}
//               </p>
//               <p className="text-[#E53935] font-semibold mt-2">Rs {Number(item.price || 0)}</p>
//             </div>

//             <div className="flex gap-3">
//               <Link
//                 to={`/courses/${toSlug(item.title)}`}
//                 className="px-4 py-2 bg-[#1AB69D] text-white rounded-md hover:bg-[#159a86] transition"
//               >
//                 Buy Now
//               </Link>
//               <button
//                 type="button"
//                 onClick={() => handleRemove(item.id)}
//                 className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
//               >
//                 Remove
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="mt-8 border-t pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//         <div>
//           <p className="text-xl font-semibold">
//             Total: <span className="text-[#E53935]">Rs {totalPrice.toFixed(2)}</span>
//           </p>
//           <p className="text-sm text-gray-500 mt-1">{items.length} courses in cart</p>
//         </div>

//         <button
//           type="button"
//           disabled={processing}
//           onClick={handleBuyAllCourses}
//           className="px-5 py-3 rounded-md bg-[#1AB69D] text-white font-semibold hover:bg-[#159a86] transition disabled:opacity-60 disabled:cursor-not-allowed"
//         >
//           {processing ? "Processing..." : "Buy All Courses"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Cart;






















































import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import {
  clearCart,
  getCartItems,
  isLoggedIn,
  removeCourseFromCart,
} from "../utils/cart";

import {
  addPurchasedCoursesForUser,
  notifyEnrollmentsUpdated,
} from "../utils/enrollment";

import { buildMediaUrl } from "../utils/media";
import {
  confirmEnrollment,
  createPaymentOrder,
  verifyPayment,
} from "../store/slices/paymentSlice";

import { toSlug } from "../utils/slug";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [items, setItems] = useState(() => getCartItems());
  const [processing, setProcessing] = useState(false);

  /* LOGIN CHECK */
  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/login");
    }
  }, [navigate]);

  /* SYNC CART */
  useEffect(() => {
    const syncCart = () => setItems(getCartItems());

    window.addEventListener("cart-updated", syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener("cart-updated", syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  /* TOTAL PRICE */
  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price || 0), 0),
    [items]
  );

  /* REMOVE ITEM */
  const handleRemove = (courseId) => {
    const updatedItems = removeCourseFromCart(courseId);
    setItems(updatedItems);
  };

  /* CLEAR CART */
  const handleClearCart = () => {
    clearCart();
    setItems([]);
  };

  /* LOAD RAZORPAY */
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

  /* BUY ALL COURSES */
  const handleBuyAllCourses = async () => {
    if (!items.length || processing) return;

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      alert("Please login first.");
      navigate("/login");
      return;
    }

    const razorLoaded = await loadRazorpay();
    if (!razorLoaded) {
      alert("Razorpay failed to load");
      return;
    }

    setProcessing(true);

    try {
      const order = await dispatch(createPaymentOrder(totalPrice)).unwrap();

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
              })
            ).unwrap();

            const courseIds = items.map((c) => Number(c.id)).filter(Boolean);

            addPurchasedCoursesForUser(userId, courseIds);

            await Promise.all(
              courseIds.map((courseId) =>
                dispatch(confirmEnrollment({ userId, courseId })).unwrap()
              )
            );

            clearCart();
            setItems([]);
            notifyEnrollmentsUpdated();

            alert("Payment successful!");
            navigate("/my-courses");
          } catch (err) {
            alert("Enrollment update failed.");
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
      alert("Checkout failed");
      setProcessing(false);
    }
  };

  /* EMPTY CART */
  if (!items.length) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Your Cart is Empty</h1>

        <p className="mt-3 text-gray-500">
          Add courses using the heart icon.
        </p>

        <Link
          to="/courses"
          className="inline-block mt-6 px-6 py-3 bg-[#1AB69D] text-white rounded-lg"
        >
          Browse Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      {/* HEADER */}
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">Cart</h1>

        <button
          onClick={handleClearCart}
          className="px-4  border border-red-300 text-red-600 rounded-md"
        >
          Clear Cart
        </button>
      </div>

      {/* CART ITEMS */}
      <div className="grid gap-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl p-4 flex flex-col md:flex-row gap-4"
          >
            <img
              src={buildMediaUrl(item.imagePath || item.imagepath || item.image_path)}
              alt={item.title}
              className="w-full md:w-40 h-28 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h2 className="text-lg font-semibold">{item.title}</h2>

              <p className="text-[#E53935] font-semibold mt-2">
                Rs {Number(item.price || 0)}
              </p>
            </div>

            <div className="flex h-[100px] gap-2 items-center text-center justify-center">
              <Link
                to={`/course/${toSlug(item.title)}`}
                className="px-4 p-2 bg-[#1AB69D] text-white rounded-md"
              >
                Buy Now
              </Link>

              <button
                onClick={() => handleRemove(item.id)}
               className="px-4 p-2 border border-red-300 text-red-600 rounded-md"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div className="mt-8 border-t pt-6 flex justify-between">
        <p className="text-xl font-semibold">
          Total: <span className="text-[#E53935]">Rs {totalPrice}</span>
        </p>

        <button
          disabled={processing}
          onClick={handleBuyAllCourses}
          className="px-5 py-3 bg-[#1AB69D] text-white rounded-md"
        >
          {processing ? "Processing..." : "Buy All Courses"}
        </button>
      </div>
    </div>
  );
};

export default Cart;