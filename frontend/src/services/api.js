
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach main JWT only when request has no Authorization header.
// HRMS requests already provide their own HRMS token.
api.interceptors.request.use(
  (config) => {
    const existingAuthorization =
      config.headers?.get?.("Authorization") ||
      config.headers?.Authorization ||
      config.headers?.authorization;

    if (!existingAuthorization) {
      const token = localStorage.getItem("token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
