import { AuthForm } from "@/components/auth-form";

export default async function RegisterPage({ searchParams }) {
  const params = await searchParams;
  return <AuthForm mode="register" from={params?.from || "/"} />;
}
