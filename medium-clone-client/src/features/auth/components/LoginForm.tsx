import { useLogin } from "../hooks/useLogin";

export function LoginForm() {
  const loginMutation = useLogin();

  const handleSubmit = async () => {
    await loginMutation.mutateAsync({
      email: "test@test.com",
      password: "123456",
    });
  };

  return <button onClick={handleSubmit}>Login</button>;
}