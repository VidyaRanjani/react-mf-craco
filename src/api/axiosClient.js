import axios from "axios";

// -------------------------------
// API Clients
// -------------------------------

// Client for :3001/api/v1
export const apiClientV1 = axios.create({
  baseURL: "http://164.52.215.125:3001/api/v1",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
  validateStatus: (status) => (status >= 200 && status < 300) || status === 304,
});

// Client for :3002
export const apiClientV2 = axios.create({
  baseURL: "http://164.52.215.125:3002",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
  validateStatus: (status) => (status >= 200 && status < 300) || status === 304,
});

// -------------------------------
// Interceptors
// -------------------------------

const setupInterceptors = (client) => {
  // Request interceptor
  client.interceptors.request.use(
    (config) => {
      config.headers = config.headers || {};
      const token = localStorage.getItem("token");
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        console.error("API error response:", error.response.data);
        return Promise.reject(
          new Error(error.response.data?.message || "Server Error")
        );
      } else if (error.request) {
        console.error("No response from API:", error.request);
        return Promise.reject(new Error("No response from server"));
      } else {
        console.error("Axios error:", error.message);
        return Promise.reject(new Error(error.message || "Unknown error"));
      }
    }
  );
};

// -------------------------------
// Apply interceptors
// -------------------------------

setupInterceptors(apiClientV1);
setupInterceptors(apiClientV2);
