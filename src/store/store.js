import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import categoryReducer from "./slices/categorySlice";
import courseReducer from "./slices/courseSlice";
import instructorReducer from "./slices/instructorSlice";
import paymentReducer from "./slices/paymentSlice";
import cartReducer from "../utils/addtocart"

const store = configureStore({
  reducer: {
    auth: authReducer,
    categories: categoryReducer,
    courses: courseReducer,
    instructors: instructorReducer,
    payment: paymentReducer,
    cart:cartReducer
  },
});

export default store;
