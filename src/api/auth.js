import axios from "axios";

// Simulate a login API
export const login = async ({ username, password }) => {
  // Simulate delay
  await new Promise((res) => setTimeout(res, 500));

  // Mock response
  if (username === "admin" && password === "password") {
    return { token: "mock-jwt-token", user: { name: "Admin User" } };
  } else {
    throw new Error("Invalid credentials");
  }
};
