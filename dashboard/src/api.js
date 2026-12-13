import axios from "axios";

// Central backend API URL and marketing site URL from environment variables
export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
export const FRONTEND_URL =
  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

// Shared axios instance so every request sends the HttpOnly session cookie
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export default api;
