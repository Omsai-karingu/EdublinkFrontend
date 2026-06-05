import React, { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  clearAuthFeedback,
  loginUser,
  resetOtpState,
  sendOtpLogin,
  verifyOtpLogin,
} from "../store/slices/authSlice";

const indianPhoneRegex = /^[6-9]\d{9}$/;

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const initialPhone = String(searchParams.get("phone") || "")
    .replace(/\D/g, "")
    .slice(0, 10);

  const [form, setForm] = useState({
    email: "",
    password: "",
    phone: initialPhone,
    otp: "",
  });
  const [localMessage, setLocalMessage] = useState("");
  const [localIsError, setLocalIsError] = useState(true);
  const useOtpLogin = searchParams.get("mode") === "otp";

  const { loading, loadingAction, error, message, otpSent } = useSelector(
    (state) => state.auth
  );

  const sanitizePhone = (value) => value.replace(/\D/g, "").slice(0, 10);
  const validateIndianPhone = () => indianPhoneRegex.test(form.phone);

  useEffect(() => {
    dispatch(clearAuthFeedback());
    if (!useOtpLogin) {
      dispatch(resetOtpState());
    }
  }, [dispatch, useOtpLogin]);

  const setValidationError = (msg) => {
    setLocalMessage(msg);
    setLocalIsError(true);
  };

  const clearLocalFeedback = () => {
    setLocalMessage("");
    setLocalIsError(true);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    clearLocalFeedback();
    dispatch(clearAuthFeedback());

    try {
      await dispatch(
        loginUser({
          email: form.email,
          password: form.password,
        })
      ).unwrap();

      navigate("/home");
    } catch {
      
    }
  };

  const handleSendOtp = async () => {
    if (!validateIndianPhone()) {
      setValidationError("Enter a valid Indian mobile number");
      return;
    }

    clearLocalFeedback();
    dispatch(clearAuthFeedback());

    try {
      await dispatch(sendOtpLogin(form.phone)).unwrap();
      setLocalMessage("OTP sent successfully");
      setLocalIsError(false);
    } catch {
      
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (!validateIndianPhone()) {
      setValidationError("Enter a valid Indian mobile number");
      return;
    }

    if (!form.otp.trim()) {
      setValidationError("Enter OTP");
      return;
    }

    clearLocalFeedback();
    dispatch(clearAuthFeedback());

    try {
      await dispatch(
        verifyOtpLogin({
          phone: form.phone,
          otp: form.otp,
        })
      ).unwrap();

      navigate("/home");
    } catch {
      
    }
  };

  const toggleLoginMode = () => {
    setLocalMessage("");
    dispatch(clearAuthFeedback());
    setForm((prev) => ({
      ...prev,
      otp: "",
    }));

    if (useOtpLogin) {
      dispatch(resetOtpState());
      navigate("/home");
      return;
    }
    navigate(`/login?mode=otp&phone=${form.phone}`);
  };

  const feedback = localMessage || error || message;
  const isError = localMessage ? localIsError : Boolean(error);
  const otpInputVisible = useOtpLogin && otpSent;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1AB69D]">
      <form
        onSubmit={useOtpLogin ? handleVerifyOtp : handleLogin}
        className="bg-white p-8 w-full max-w-md rounded-xl shadow-xl"
      >
        <h2 className="text-2xl font-bold mb-5 text-center">
          {useOtpLogin ? "Login with OTP" : "Login"}
        </h2>

        {feedback ? (
          <p className={`text-center mb-3 ${isError ? "text-red-500" : "text-green-600"}`}>
            {feedback}
          </p>
        ) : null}

        {useOtpLogin ? (
          <>
            <input
              placeholder="Mobile Number"
              type="tel"
              required
              value={form.phone}
              inputMode="numeric"
              maxLength={10}
              pattern="[6-9][0-9]{9}"
              title="Enter a valid number starting with 6, 7, 8 or 9"
              className="w-full border p-2 mb-3 rounded"
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: sanitizePhone(e.target.value),
                })
              }
            />

            <button
              type="button"
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full bg-[#1AB69D] text-white py-2 rounded mb-3"
            >
              {loadingAction === "send-otp"
                ? "Sending OTP..."
                : otpSent
                ? "Resend OTP"
                : "Send OTP"}
            </button>

            {otpInputVisible ? (
              <input
                placeholder="Enter OTP"
                type="text"
                required
                value={form.otp}
                className="w-full border p-2 mb-4 rounded"
                onChange={(e) =>
                  setForm({
                    ...form,
                    otp: e.target.value,
                  })
                }
              />
            ) : null}

            {otpInputVisible ? (
              <button disabled={loading} className="w-full bg-[#1AB69D] text-white py-2 rounded mb-3">
                {loadingAction === "verify-otp" ? "Verifying OTP..." : "Verify OTP"}
              </button>
            ) : null}
          </>
        ) : (
          <>
            <input
              placeholder="Email"
              type="email"
              required
              className="w-full border p-2 mb-3 rounded"
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />

            <input
              placeholder="Password"
              type="password"
              required
              className="w-full border p-2 mb-4 rounded"
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />

            <button disabled={loading} className="w-full bg-[#1AB69D] text-white py-2 rounded mb-3">
              {loadingAction === "password" ? "Logging in..." : "Login"}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={toggleLoginMode}
          className="w-full border border-[#1AB69D] text-[#1AB69D] py-2 rounded mb-3"
        >
          {useOtpLogin ? "Login with Email & Password" : "Login with OTP"}
        </button>

        <p className="text-sm mt-4 text-center">
          Don't have account?{" "}
          <Link to="/register" className="text-[#1AB69D] font-semibold">
            Register
          </Link>
        </p>

        {!useOtpLogin ? (
          <p className="text-sm mt-2 text-center">
            <Link to="/login?mode=otp" className="text-[#1AB69D] font-semibold">
              Forgot Password? Login with OTP
            </Link>
          </p>
        ) : null}
      </form>
    </div>
  );
};

export default Login;
