import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { getErrorMessage } from "../utils/errorMessage";

export const createPaymentOrder = createAsyncThunk(
  "payment/createPaymentOrder",
  async (amount, { rejectWithValue }) => {
    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return rejectWithValue("Invalid amount");
    }

    try {
      const res = await api.post("/api/payment/create-order", null, {
        params: { amount: parsedAmount },
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to create payment order")
      );
    }
  }
);

export const verifyPayment = createAsyncThunk(
  "payment/verifyPayment",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await api.post("/api/payment/verify", payload);
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Payment verification failed"));
    }
  }
);

export const confirmEnrollment = createAsyncThunk(
  "payment/confirmEnrollment",
  async ({ userId, courseId }, { rejectWithValue }) => {
    try {
      const res = await api.post("/api/confirm-enrollment", null, {
        params: { userId, courseId },
      });
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Enrollment failed"));
    }
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    loading: false,
    action: "",
    order: null,
    verified: false,
    message: "",
    error: "",
  },
  reducers: {
    clearPaymentFeedback: (state) => {
      state.message = "";
      state.error = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPaymentOrder.pending, (state) => {
        state.loading = true;
        state.action = "create-order";
        state.error = "";
        state.message = "";
      })
      .addCase(createPaymentOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.action = "";
        state.order = action.payload;
      })
      .addCase(createPaymentOrder.rejected, (state, action) => {
        state.loading = false;
        state.action = "";
        state.error = action.payload || "Failed to create payment order";
      })
      .addCase(verifyPayment.pending, (state) => {
        state.loading = true;
        state.action = "verify-payment";
        state.error = "";
      })
      .addCase(verifyPayment.fulfilled, (state, action) => {
        state.loading = false;
        state.action = "";
        state.verified = true;
        state.message = action.payload?.message || "Payment verified";
      })
      .addCase(verifyPayment.rejected, (state, action) => {
        state.loading = false;
        state.action = "";
        state.error = action.payload || "Payment verification failed";
      })
      .addCase(confirmEnrollment.pending, (state) => {
        state.loading = true;
        state.action = "confirm-enrollment";
        state.error = "";
      })
      .addCase(confirmEnrollment.fulfilled, (state, action) => {
        state.loading = false;
        state.action = "";
        state.message = action.payload?.message || "Enrollment confirmed";
      })
      .addCase(confirmEnrollment.rejected, (state, action) => {
        state.loading = false;
        state.action = "";
        state.error = action.payload || "Enrollment failed";
      });
  },
});

export const { clearPaymentFeedback } = paymentSlice.actions;
export default paymentSlice.reducer;
