import { api } from "@/shared/api/axios";
import { useAuthStore } from "../store/auth.store";

export const useLogout = () => {
  const logout = useAuthStore((s) => s.logout);

  return async () => {
    await api.post("/auth/logout");
    logout();
  };
};