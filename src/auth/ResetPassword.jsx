import React, { useEffect, useState } from "react";
import AuthLayout from "./AuthLayout";
import { useDispatch, useSelector } from "react-redux";
import {
  clearAuthFeedback,
  resetUserPassword,
} from "../store/slices/authSlice";

export default function ResetPassword() {
  const dispatch = useDispatch();
  const { loading, loadingAction, error, message } = useSelector(
    (state) => state.auth
  );

  const [form, setForm] = useState({
    email: "",
    otp: "",
    newPassword: "",
  });

  useEffect(() => {
    dispatch(clearAuthFeedback());
  }, [dispatch]);

  const submit = async () => {
    dispatch(clearAuthFeedback());

    try {
      await dispatch(resetUserPassword(form)).unwrap();
      alert("Password reset successful");
    } catch {
      // Error is already in Redux state.
    }
  };

  return (
    <AuthLayout title="Reset Password">
      {error ? <p className="text-red-500 text-center mb-3">{error}</p> : null}
      {!error && message ? (
        <p className="text-green-600 text-center mb-3">{message}</p>
      ) : null}

      <input
        className="auth-input"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        className="auth-input"
        placeholder="OTP"
        onChange={(e) => setForm({ ...form, otp: e.target.value })}
      />

      <input
        type="password"
        className="auth-input"
        placeholder="New Password"
        onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
      />

      <button className="auth-btn" onClick={submit} disabled={loading}>
        {loading && loadingAction === "reset-password"
          ? "Resetting..."
          : "Reset Password"}
      </button>
    </AuthLayout>
  );
}
