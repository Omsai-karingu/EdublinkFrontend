import React, { useState } from "react";
import AuthLayout from "./AuthLayout";
import { useNavigate } from "react-router-dom";

const indianPhoneRegex = /^[6-9]\d{9}$/;

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");

  const sanitizePhone = (value) =>
    value.replace(/\D/g, "").slice(0, 10);

  const submit = () => {
    if (!indianPhoneRegex.test(phone)) {
      setMsg("Enter a valid Indian mobile number");
      return;
    }

    navigate(`/login?mode=otp&phone=${phone}`);
  };

  return (
    <AuthLayout title="Forgot Password">
      {msg && (
        <p className="text-red-500 text-center mb-3">
          {msg}
        </p>
      )}

      <input
        className="auth-input"
        placeholder="Enter Mobile Number"
        value={phone}
        inputMode="numeric"
        maxLength={10}
        pattern="[6-9][0-9]{9}"
        onChange={(e) =>
          setPhone(sanitizePhone(e.target.value))
        }
      />

      <button className="auth-btn" onClick={submit}>
        Continue to OTP Login
      </button>
    </AuthLayout>
  );
}
