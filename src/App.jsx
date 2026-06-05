import React from "react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useSelector } from "react-redux";

/* Auth Pages */
import Login from "./auth/Login";
import Register from "./auth/Register";
import ForgotPassword from "./auth/ForgotPassword";
import ResetPassword from "./auth/ResetPassword";

/* Layout */
import UserLayout from "./Components/UserLayout";

/* Pages */
import Home from "./Components/Home";
import AllCourses from "./Components/AllCourses";
import SingleCourse from "./Components/SingleCourse";
import SingleCourse2 from "./Components/SingleCourse2";
import Instructor from "./Components/Instructor";
import InstructorDetail from "./Components/InstructorDetail";
import About from "./Components/About";
import Coursecat from "./Components/Coursecat";
import RazorpayPayment from "./Components/payment/RazorpayPayment";
import Checkout from "./Components/Checkout";
import Contact from "./Components/Contact";
import Cart from "./Components/Cart";
import Curriculum from "./Components/Curriculum";
import MyCourses from "./Components/MyCourses";

/* ========================================
   TOKEN VALIDATION
======================================== */

const normalizeToken = (token) => {
  if (typeof token !== "string") {
    return null;
  }

  const trimmed = token.trim();
  if (!trimmed || trimmed === "undefined" || trimmed === "null") {
    return null;
  }

  const withoutBearer = trimmed.replace(/^Bearer\s+/i, "").trim();
  return withoutBearer || null;
};

const clearAuthStorage = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user");
  localStorage.removeItem("userId");
};

const decodeToken = (token) => {
  try {
    const normalizedToken = normalizeToken(token);
    if (!normalizedToken) {
      return null;
    }

    const parts = normalizedToken.split(".");
    if (parts.length < 2) {
      return null;
    }

    const base64Payload = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const paddedPayload = base64Payload.padEnd(
      Math.ceil(base64Payload.length / 4) * 4,
      "=",
    );
    const decoded = atob(paddedPayload);
    return JSON.parse(decoded);
  } catch {
    return null;
  }
};

const useAuth = () => {
  const tokenFromRedux = useSelector((state) => state.auth.token);
  const tokenFromStorage = localStorage.getItem("token");

  const token = normalizeToken(tokenFromRedux) || normalizeToken(tokenFromStorage);

  if (!token) {
    return { isAuthenticated: false };
  }

  const payload = decodeToken(token);

  if (payload?.exp) {
    const isExpired = payload.exp * 1000 < Date.now();

    if (isExpired) {
      clearAuthStorage();
      return { isAuthenticated: false };
    }
  }

  return { isAuthenticated: true };
};

/* ========================================
   PROTECTED ROUTE
======================================== */

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <Outlet />;
};

/* ========================================
   PUBLIC ROUTE
======================================== */

const PublicRoute = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

/* ========================================
   MAIN APP
======================================== */

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routess */}
        <Route element={<PublicRoute />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot" element={<ForgotPassword />} />
          <Route path="/reset" element={<ResetPassword />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<UserLayout />}>

            <Route path="/home" element={<Home />} />
            <Route path="/courses" element={<AllCourses />} />
            <Route path="/courses/:courseSlug" element={<SingleCourse />} />
            <Route path="/course/:courseSlug" element={<SingleCourse2 />} />
            <Route path="/instructor" element={<Instructor />} />
            <Route path="/instructor/:instructorSlug" element={<InstructorDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/category/:categorySlug" element={<Coursecat />} />
            <Route path="/razorpay" element={<RazorpayPayment />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/my-courses" element={<MyCourses />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/addtocart" element={<Cart />} />
            <Route path="/curiculum" element={<Curriculum />} />
          </Route>
        </Route>

        <Route
          path="*"
          element={
            <Navigate
              to={isAuthenticated ? "/home" : "/login"}
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
