import axios from "axios";
import { useAuthStore } from "@/features/auth/store/auth.store";

export const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      const response = await api.post("/auth/refresh");

      const { accessToken, user } = response.data;

      useAuthStore.getState().setAuth(user, accessToken);

      original.headers.Authorization = `Bearer ${accessToken}`;

      return api(original);
    }

    return Promise.reject(error);
  }
);