import axios from "axios";

const BASE = import.meta.env.VITE_BACKEND_URL || "https://healthmate-backend-production-c80c.up.railway.app/api";

const api = axios.create({
  baseURL: BASE,
});

// attach JWT if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("hm_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
