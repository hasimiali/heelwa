import { AuthForm } from "@/components/auth-form";

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  return <AuthForm mode="login" from={params?.from || "/"} />;
}
