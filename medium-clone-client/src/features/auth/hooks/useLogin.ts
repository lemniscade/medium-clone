import { useMutation } from "@tanstack/react-query";
import { api } from "@/shared/api/axios";
import { useAuthStore } from "../store/auth.store";

export const useLogin = () => {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: async (data: {
      email: string;
      password: string;
    }) => {
      const res = await api.post("/auth/login", data);
      return res.data;
    },

    onSuccess: (data) => {
      setAuth(data.user, data.accessToken);
    },
  });
};