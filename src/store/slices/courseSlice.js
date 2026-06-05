import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { getErrorMessage } from "../utils/errorMessage";

/* ================= FETCH ALL (PAGINATED) ================= */

export const fetchAllCourses = createAsyncThunk(
  "courses/fetchAllCourses",
  async ({ page = 0, size = 8 } = {}, { rejectWithValue }) => {
    try {
      const res = await api.get(
        `/api/getAllCourse?pageNumber=${page}&pageSize=${size}`,
        { skipAuth: true }
      );

      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load courses"));
    }
  }
);

/* ================= FETCH BY ID ================= */

export const fetchCourseById = createAsyncThunk(
  "courses/fetchCourseById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/api/getCourseById/${id}`, {
        skipAuth: true,
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load course"));
    }
  }
);

/* ================= BY CATEGORY ================= */

export const fetchCoursesByCategoryId = createAsyncThunk(
  "courses/fetchCoursesByCategoryId",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/api/getCategory/${id}`, {
        skipAuth: true,
      });

      const payload = res.data;

      return {
        courses: payload?.courses || payload || [],
        categoryName: payload?.name || "",
      };
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load category courses")
      );
    }
  }
);

/* ================= SLICE ================= */

const courseSlice = createSlice({
  name: "courses",

  initialState: {
    list: [],

    currentPage: 0,
    totalPages: 0,
    totalItems: 0,
    pageSize: 8,

    listLoading: false,
    listError: "",

    current: null,
    currentLoading: false,
    currentError: "",

    categoryCourses: [],
    categoryName: "",
    categoryCoursesLoading: false,
    categoryCoursesError: "",
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      /* ========== ALL COURSES ========== */

      .addCase(fetchAllCourses.pending, (state) => {
        state.listLoading = true;
        state.listError = "";
      })

      .addCase(fetchAllCourses.fulfilled, (state, action) => {
        state.listLoading = false;

        state.list = action.payload.courses;
        state.currentPage = action.payload.currentPage;
        state.totalPages = action.payload.totalPages;
        state.totalItems = action.payload.totalItems;
        state.pageSize = action.payload.pageSize;
      })

      .addCase(fetchAllCourses.rejected, (state, action) => {
        state.listLoading = false;
        state.listError = action.payload;
      })

      /* ========== SINGLE COURSE ========== */

      .addCase(fetchCourseById.pending, (state) => {
        state.currentLoading = true;
        state.currentError = "";
        state.current = null;
      })

      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.currentLoading = false;
        state.current = action.payload;
      })

      .addCase(fetchCourseById.rejected, (state, action) => {
        state.currentLoading = false;
        state.currentError = action.payload;
      })

      /* ========== CATEGORY ========== */

      .addCase(fetchCoursesByCategoryId.pending, (state) => {
        state.categoryCoursesLoading = true;
        state.categoryCoursesError = "";
      })

      .addCase(fetchCoursesByCategoryId.fulfilled, (state, action) => {
        state.categoryCoursesLoading = false;
        state.categoryCourses = action.payload.courses;
        state.categoryName = action.payload.categoryName;
      })

      .addCase(fetchCoursesByCategoryId.rejected, (state, action) => {
        state.categoryCoursesLoading = false;
        state.categoryCoursesError = action.payload;
      });
  },
});

export default courseSlice.reducer;