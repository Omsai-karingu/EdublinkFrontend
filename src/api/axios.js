import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const api = axios.create({
  baseURL: API_BASE_URL,
});

const normalizeToken = (token) => {
  if (typeof token !== "string") {
    return "";
  }

  const trimmed = token.trim();
  if (!trimmed || trimmed === "undefined" || trimmed === "null") {
    return "";
  }

  return trimmed.replace(/^Bearer\s+/i, "").trim();
};

api.interceptors.request.use((config) => {
  const token = normalizeToken(localStorage.getItem("token"));

  if (token && !config.skipAuth) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
