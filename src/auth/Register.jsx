import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearAuthFeedback, registerUser } from "../store/slices/authSlice";

const indianPhoneRegex = /^[6-9]\d{9}$/;

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, loadingAction, message, error } = useSelector(
    (state) => state.auth
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    dispatch(clearAuthFeedback());
  }, [dispatch]);

  const sanitizePhone = (value) => value.replace(/\D/g, "").slice(0, 10);

  const submit = async (e) => {
    e.preventDefault();

    if (!indianPhoneRegex.test(form.phone)) {
      setLocalError("Enter a valid Indian mobile number");
      return;
    }

    setLocalError("");
    dispatch(clearAuthFeedback());

    try {
      await dispatch(registerUser(form)).unwrap();
      alert("Registered successfully");
      navigate("/login");
    } catch {
      // Error is already available in Redux state.
    }
  };

  const feedback = localError || error || message;
  const isError = Boolean(localError || error);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1AB69D]">
      <form
        onSubmit={submit}
        className="bg-white p-8 w-full max-w-md rounded-xl shadow-xl"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

        {feedback ? (
          <p className={`text-center mb-3 ${isError ? "text-red-500" : "text-green-600"}`}>
            {feedback}
          </p>
        ) : null}

        <input
          placeholder="Name"
          required
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          type="email"
          required
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Phone (10 digits)"
          type="tel"
          required
          value={form.phone}
          inputMode="numeric"
          maxLength={10}
          pattern="[6-9][0-9]{9}"
          title="Enter a valid Indian number starting with 6, 7, 8 or 9"
          className="w-full border p-2 mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              phone: sanitizePhone(e.target.value),
            })
          }
        />

        <input
          placeholder="Password"
          type="password"
          required
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#1AB69D] text-white py-2 rounded font-semibold"
        >
          {loading && loadingAction === "register" ? "Registering..." : "Register"}
        </button>

        <p className="text-center mt-4 text-sm">
          Already have account?{" "}
          <Link to="/login" className="text-[#1AB69D] font-semibold">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
