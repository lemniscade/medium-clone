import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";

type Props = {
  children: React.ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const { isLoading } = useCurrentUser();

  if (isLoading) return <div>Loading...</div>;

  return <>{children}</>;
};