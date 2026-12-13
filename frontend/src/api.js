import axios from "axios";

// Central API base URL and Dashboard URL from environment variables
export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
export const DASHBOARD_URL =
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

// Shared axios instance so every request automatically sends cookies
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export default api;
