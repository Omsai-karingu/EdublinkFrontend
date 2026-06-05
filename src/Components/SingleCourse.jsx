import React, { useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllCourses, fetchCourseById } from "../store/slices/courseSlice";
import {
  confirmEnrollment,
  createPaymentOrder,
  verifyPayment,
} from "../store/slices/paymentSlice";
import {
  addPurchasedCoursesForUser,
  notifyEnrollmentsUpdated,
} from "../utils/enrollment";
import { isNumericSlug, normalizeSlugParam, toSlug } from "../utils/slug";

const SingleCourse = () => {
  const { courseSlug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const courses = useSelector((state) => state.courses.list);
  const listLoading = useSelector((state) => state.courses.listLoading);
  const course = useSelector((state) => state.courses.current);
  const courseLoading = useSelector((state) => state.courses.currentLoading);
  const courseError = useSelector((state) => state.courses.currentError);

  const normalizedCourseSlug = normalizeSlugParam(courseSlug);
  const numericCourseId = isNumericSlug(normalizedCourseSlug)
    ? Number(normalizedCourseSlug)
    : null;

  const matchedCourse = useMemo(
    () =>
      courses.find(
        (courseItem) => toSlug(courseItem.title) === normalizedCourseSlug,
      ),
    [courses, normalizedCourseSlug],
  );

  const resolvedCourseId = matchedCourse?.id ?? numericCourseId;
  const slugLookupFailed =
    Boolean(normalizedCourseSlug) &&
    !listLoading &&
    courses.length > 0 &&
    !resolvedCourseId;

  useEffect(() => {
    if (!courses.length) {
      dispatch(fetchAllCourses());
    }
  }, [courses.length, dispatch]);

  useEffect(() => {
    if (!resolvedCourseId) {
      return;
    }

    dispatch(fetchCourseById(resolvedCourseId));
  }, [dispatch, resolvedCourseId]);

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
    if (!course) {
      return;
    }

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const razorpayLoaded = await loadRazorpay();
    if (!razorpayLoaded) {
      alert("Razorpay SDK failed to load");
      return;
    }

    try {
      const order = await dispatch(
        createPaymentOrder(Number(course.price)),
      ).unwrap();

      const options = {
        key: "rzp_test_SGLTEHXsT6poOf",
        amount: order.amount,
        currency: order.currency,
        name: "EduBlink",
        description: course.title,
        order_id: order.id,
        handler: async (response) => {
          await dispatch(
            verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              userId,
              courseId: course.id,
            }),
          ).unwrap();

          addPurchasedCoursesForUser(userId, [course.id]);

          try {
            await dispatch(
              confirmEnrollment({
                userId,
                courseId: course.id,
              }),
            ).unwrap();
          } catch {
          }

          notifyEnrollmentsUpdated();
          alert("Enrolled successfully");
          navigate("/my-courses");
        },
        prefill: {
          email: JSON.parse(localStorage.getItem("user") || "{}")?.email,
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

  if ((courseLoading || listLoading) && !course) {
    return <h2>Loading...</h2>;
  }

  if (courseError) {
    return <h2>{courseError}</h2>;
  }

  if (slugLookupFailed || !course) {
    return <h2>Course not found.</h2>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-teal-50 p-6">

      <div className="max-w-lg w-full bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-100 p-8">

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Confirm Your Purchase
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            You are about to enroll in this course
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl p-5 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {course.title}
          </h2>
          <p className="text-gray-500 text-sm">
            {course.description}
          </p>
        </div>

        <div className="flex items-center justify-between bg-teal-50 rounded-xl p-5 mb-6 border border-teal-100">
          <span className="text-gray-600 font-medium">Total Price</span>
          <span className="text-3xl font-bold text-teal-600">
            Rs {course.price}
          </span>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-6">
          <p>- Lifetime course access</p>
          <p>- Learn at your own pace</p>
          <p>- Certificate after completion</p>
        </div>

        <button
          onClick={handleBuyNow}
          className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-semibold py-3 rounded-xl shadow-lg transition transform hover:scale-105"
        >
          Confirm & Pay Securely
        </button>

        <p className="text-center text-xs text-gray-400 mt-4">
          Secure payment powered by Razorpay
        </p>

      </div>

    </div>
  );
};

export default SingleCourse;
