import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { getErrorMessage } from "../utils/errorMessage";

const normalizeInstructorList = (payload) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  if (Array.isArray(payload?.instructors)) {
    return payload.instructors;
  }

  if (Array.isArray(payload?.content)) {
    return payload.content;
  }

  return [];
};

const normalizeCourseList = (value) => {
  if (Array.isArray(value)) {
    return value;
  }

  if (Array.isArray(value?.content)) {
    return value.content;
  }

  if (Array.isArray(value?.data)) {
    return value.data;
  }

  return null;
};

const normalizeInstructorDetail = (payload) => {
  const source = payload?.data ?? payload;

  if (Array.isArray(source)) {
    return { courses: source };
  }

  if (!source || typeof source !== "object") {
    return { courses: [] };
  }

  const possibleCourseLists = [
    source.courses,
    source.course,
    source.courseList,
    source.courseDTOList,
    source.courseDtoList,
    source.instructorCourses,
  ];

  const courses =
    possibleCourseLists.reduce((list, value) => {
      if (list) {
        return list;
      }

      return normalizeCourseList(value);
    }, null) || [];

  return {
    ...source,
    courses,
  };
};

export const fetchAllInstructors = createAsyncThunk(
  "instructors/fetchAllInstructors",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/api/instructors/getAllInstructor", {
        skipAuth: true,
      });
      return normalizeInstructorList(res.data);
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load instructors"),
      );
    }
  },
);

export const fetchInstructorById = createAsyncThunk(
  "instructors/fetchInstructorById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/api/instructors/getInstructorById/${id}`);
      return res.data?.data || res.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(error, "Failed to load instructor"),
      );
    }
  },
);

export const fetchgetInstructorCourseById = createAsyncThunk(
  "instructors/fetchgetInstructorCourseById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.get(`/api/instructors/getInstructorCourseById/${id}`);
      return res.data?.data || res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Failed to load "));
    }
  },
);

const instructorSlice = createSlice({
  name: "instructors",
  initialState: {
    list: [],
    listStatus: "idle",
    listLoading: false,
    listError: "",
    current: null,
    currentLoading: false,
    currentError: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllInstructors.pending, (state) => {
        state.listStatus = "loading";
        state.listLoading = true;
        state.listError = "";
      })
      .addCase(fetchAllInstructors.fulfilled, (state, action) => {
        state.listStatus = "succeeded";
        state.listLoading = false;
        state.list = action.payload;
      })
      .addCase(fetchAllInstructors.rejected, (state, action) => {
        state.listStatus = "failed";
        state.listLoading = false;
        state.listError = action.payload || "Failed to load instructors";
      })
      .addCase(fetchInstructorById.pending, (state) => {
        state.currentLoading = true;
        state.currentError = "";
        state.current = null;
      })
      .addCase(fetchInstructorById.fulfilled, (state, action) => {
        state.currentLoading = false;
        state.current = action.payload;
      })
      .addCase(fetchInstructorById.rejected, (state, action) => {
        state.currentLoading = false;
        state.currentError = action.payload || "Failed to load instructor";
      })
      // ================= GET INSTRUCTOR COURSES =================

      .addCase(fetchgetInstructorCourseById.pending, (state) => {
        state.currentLoading = true;
        state.currentError = "";
      })

      .addCase(fetchgetInstructorCourseById.fulfilled, (state, action) => {
        state.currentLoading = false;

        // API returns instructor with courses
        state.current = normalizeInstructorDetail(action.payload);
      })

      .addCase(fetchgetInstructorCourseById.rejected, (state, action) => {
        state.currentLoading = false;
        state.currentError = action.payload || "Failed to load courses";
      });
  },
});

export default instructorSlice.reducer;
