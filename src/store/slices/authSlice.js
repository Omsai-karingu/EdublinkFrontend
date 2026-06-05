import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { getErrorMessage } from "../utils/errorMessage";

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

const pickFirstValue = (source, keys) => {
  if (!source) {
    return null;
  }

  for (const key of keys) {
    const value = source[key];
    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return null;
};

const extractAuthPayload = (responseData = {}) => {
  const candidates = [
    responseData,
    responseData?.data,
    responseData?.data?.data,
    responseData?.result,
    responseData?.payload,
    responseData?.payload?.data,
  ].filter(Boolean);

  let token = null;
  let user = null;
  let role = null;

  for (const candidate of candidates) {
    if (!token) {
      token = normalizeToken(
        pickFirstValue(candidate, ["token", "accessToken", "jwtToken", "jwt", "authToken"]),
      );
    }

    if (!user && candidate?.user) {
      user = candidate.user;
    }

    if (!role && candidate?.role) {
      role = candidate.role;
    }
  }

  if (!role && user?.role) {
    role = user.role;
  }

  return {
    ...responseData,
    token,
    user,
    role,
  };
};

const getStoredUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

const getStoredToken = () => {
  return normalizeToken(localStorage.getItem("token"));
};

const persistAuth = (payload = {}) => {
  const token = normalizeToken(payload?.token);
  if (token) {
    localStorage.setItem("token", token);
  }

  const role = payload?.role || payload?.user?.role || null;
  if (role) {
    localStorage.setItem("role", role);
  }

  if (payload?.user) {
    localStorage.setItem("user", JSON.stringify(payload.user));

    const userId = payload.user.id ?? payload.user.userId ?? payload.user._id;
    if (userId !== undefined && userId !== null) {
      localStorage.setItem("userId", String(userId));
    }
  }
};

const clearAuthStorage = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("user");
  localStorage.removeItem("userId");
};

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await api.post("/api/register", formData, { skipAuth: true });
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Registration failed"));
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await api.post("/api/login", credentials, { skipAuth: true });
      return extractAuthPayload(res.data);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Invalid email or password"));
    }
  }
);

export const sendOtpLogin = createAsyncThunk(
  "auth/sendOtpLogin",
  async (phone, { rejectWithValue }) => {
    try {
      const res = await api.post("/api/sendotp", { phone }, { skipAuth: true });

      if (res.data?.success === false) {
        return rejectWithValue(res.data?.message || "Failed to send OTP");
      }

      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to send OTP"));
    }
  }
);

export const verifyOtpLogin = createAsyncThunk(
  "auth/verifyOtpLogin",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/api/verify-otp", payload, { skipAuth: true });
      const normalizedPayload = extractAuthPayload(res.data);

      if (res.data?.success === false || res.data?.verified === false) {
        return rejectWithValue(res.data?.message || "Wrong OTP");
      }

      return normalizedPayload;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Wrong OTP"));
    }
  }
);

export const resetUserPassword = createAsyncThunk(
  "auth/resetUserPassword",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/api/reset-password", payload, { skipAuth: true });
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to reset password"));
    }
  }
);

const initialState = {
  user: getStoredUser(),
  token: getStoredToken(),
  role: localStorage.getItem("role"),
  loading: false,
  loadingAction: "",
  otpSent: false,
  message: "",
  error: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthFeedback: (state) => {
      state.message = "";
      state.error = "";
    },
    resetOtpState: (state) => {
      state.otpSent = false;
    },
    logoutUser: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.otpSent = false;
      state.message = "";
      state.error = "";
      clearAuthStorage();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true; 
        state.loadingAction = "register";
        state.error = "";
        state.message = "";
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.message = action.payload?.message || "Registered successfully";
        state.error = "";
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.error = action.payload || "Registration failed";
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.loadingAction = "password";
        state.error = "";
        state.message = "";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.user = action.payload?.user || null;
        state.token = action.payload?.token || null;
        state.role = action.payload?.role || null;
        state.error = "";
        state.message = "Login successful";
        persistAuth(action.payload);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.error = action.payload || "Invalid email or password";
      })
      .addCase(sendOtpLogin.pending, (state) => {
        state.loading = true;
        state.loadingAction = "send-otp";
        state.error = "";
        state.message = "";
      })
      .addCase(sendOtpLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.otpSent = true;
        state.error = "";
        state.message = action.payload?.message || "OTP sent successfully";
      })
      .addCase(sendOtpLogin.rejected, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.error = action.payload || "Failed to send OTP";
      })
      .addCase(verifyOtpLogin.pending, (state) => {
        state.loading = true;
        state.loadingAction = "verify-otp";
        state.error = "";
        state.message = "";
      })
      .addCase(verifyOtpLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.user = action.payload?.user || null;
        state.token = action.payload?.token || null;
        state.role = action.payload?.role || null;
        state.otpSent = false;
        state.error = "";
        state.message = action.payload?.message || "Login successful";
        persistAuth(action.payload);
      })
      .addCase(verifyOtpLogin.rejected, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.error = action.payload || "Wrong OTP";
      })
      .addCase(resetUserPassword.pending, (state) => {
        state.loading = true;
        state.loadingAction = "reset-password";
        state.error = "";
        state.message = "";
      })
      .addCase(resetUserPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.error = "";
        state.message = action.payload?.message || "Password reset successful";
      })
      .addCase(resetUserPassword.rejected, (state, action) => {
        state.loading = false;
        state.loadingAction = "";
        state.error = action.payload || "Failed to reset password";
      });
  },
});

export const { clearAuthFeedback, resetOtpState, logoutUser } = authSlice.actions;
export default authSlice.reducer;
