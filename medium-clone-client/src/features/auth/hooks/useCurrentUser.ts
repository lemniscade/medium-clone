import { useQuery } from "@tanstack/react-query";
import { api } from "@/shared/api/axios";
import { useAuthStore } from "../store/auth.store";
import { useEffect } from "react";

type MeResponse = {
  user: {
    id: string;
    email: string;
  };
  accessToken: string;
};

export const useCurrentUser = () => {
  const setAuth = useAuthStore((s) => s.setAuth);

  const query = useQuery<MeResponse>({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await api.get("/auth/me");
      return res.data;
    },
    retry: false,
  });

  useEffect(() => {
    if (query.data) {
      setAuth(query.data.user, query.data.accessToken);
    }
  }, [query.data, setAuth]);

  return query;
};