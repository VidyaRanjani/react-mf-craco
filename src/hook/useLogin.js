
// import { useMutation } from "@tanstack/react-query";
// import { apiClientV1 as apiClient } from "../api/axiosClient";


// export function useLogin() {
//   return useMutation({
//     mutationFn: async (data) => {
//       const response = await apiClient.post(
//         "/auth/login", // baseURL already includes /api/v1
//         data, // axios uses `data`, NOT `body`
//       )

//       return response.data;
//     },
//   });
// }

// host/src/hooks/useLogin.js
import { useMutation } from "@tanstack/react-query";
import { apiClientV1 } from "../api/axiosClient"; // your JS axios client

export function useLogin() {
  return useMutation({
    mutationFn: async (data) => {
      // data should be { username, password }
      const response = await apiClientV1.post("/auth/login", data);
      return response.data;
    },
    onSuccess: (data) => {
      // Save token to localStorage
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      console.log("Login successful:", data);
    },
    onError: (error) => {
      console.error("Login error:", error.message);
    },
  });
}

