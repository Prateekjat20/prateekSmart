import axios from "axios";

// Base URL for API (if using Vite, better: import.meta.env.VITE_API_URL)
// const API_URL = "/api/auth/";
const API_URL = "http://localhost:5000/api/auth/";

// Register user
const register = async (userData) => {
  try {
    const response = await axios.post(API_URL + "register", userData);

    if (response.data) {
      localStorage.setItem("user", JSON.stringify(response.data));
    }

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Registration failed";
  }
};

// Login user
const login = async (userData) => {
  try {
    const response = await axios.post(API_URL + "login", userData);

    if (response.data) {
      localStorage.setItem("user", JSON.stringify(response.data));
    }

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Login failed";
  }
};

// Logout user
const logout = () => {
  localStorage.removeItem("user");
};

const authService = {
  register,
  login,
  logout,
};

export default authService;
