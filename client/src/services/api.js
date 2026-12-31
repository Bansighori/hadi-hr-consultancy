
import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 15000
});

// Automatically attach admin JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("hadi-admin-token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Let Axios set the correct multipart boundary for file uploads.
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("hadi-admin-token");
      localStorage.removeItem("hadi-admin");
    }

    return Promise.reject(error);
  }
);

export default api;
