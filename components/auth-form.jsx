"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase/client";

export function AuthForm({ mode, from = "/" }) {
  const router = useRouter();
  const isRegister = mode === "register";
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    if (!supabase) {
      setMessage("Supabase env vars are not configured yet.");
      setLoading(false);
      return;
    }

    const email = `${phone}@heelwa.com`;
    try {
      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { username, phone } } });
        if (error) throw error;
        if (!data?.user?.id) throw new Error("Register success. Please confirm your account before logging in.");
        const { error: profileError } = await supabase.from("profiles").upsert({ id: data.user.id, username, phone });
        if (profileError) throw profileError;
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }

      router.replace(from);
    } catch (error) {
      setMessage(error.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f0e8] px-5 py-28">
      <Card className="w-full max-w-md bg-white/95">
        <CardHeader>
          <CardTitle className="text-center text-2xl">{isRegister ? "Create Account" : "Sign In"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            {isRegister && <Input required placeholder="Nama" value={username} onChange={(event) => setUsername(event.target.value)} />}
            <Input required type="tel" placeholder="Nomor WA" value={phone} onChange={(event) => setPhone(event.target.value)} />
            <Input required type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} />
            {message && <p className="text-center text-sm text-red-600">{message}</p>}
            <Button disabled={loading} className="w-full">{loading ? "Please wait..." : isRegister ? "Register" : "Login"}</Button>
          </form>
          <p className="mt-6 text-center text-sm text-neutral-500">
            {isRegister ? "Already have an account? " : "Don't have an account? "}
            <Link href={`${isRegister ? "/login" : "/register"}?from=${encodeURIComponent(from)}`} className="font-semibold text-neutral-950 underline-offset-4 hover:underline">
              {isRegister ? "Login" : "Register"}
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
