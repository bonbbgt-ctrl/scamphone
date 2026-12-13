"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export function AuthForm({ mode, next }: { mode: "login" | "register"; next: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [pending, start] = useTransition();
  const router = useRouter();
  const isLogin = mode === "login";

  return (
    <Card className="w-full max-w-sm">
      <form className="space-y-4" onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const sb = createClient();
          if (isLogin) {
            const { error } = await sb.auth.signInWithPassword({ email, password });
            if (error) return void toast.error("Sai email hoặc mật khẩu.");
          } else {
            const { data, error } = await sb.auth.signUp({ email, password, options: { data: { name } } });
            if (error) return void toast.error(error.message.includes("registered") ? "Email này đã được đăng ký." : "Không đăng ký được. Mật khẩu cần ít nhất 6 ký tự.");
            if (!data.session) return void toast.success("Hãy kiểm tra email để xác nhận tài khoản.");
          }
          router.replace(next);
          router.refresh();
        });
      }}>
        <h1 className="text-2xl font-bold">{isLogin ? "Đăng nhập" : "Tạo tài khoản"}</h1>
        {!isLogin && <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên hiển thị" autoComplete="nickname" required />}
        <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" autoComplete="email" required />
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mật khẩu" minLength={6} autoComplete={isLogin ? "current-password" : "new-password"} required />
        <Button type="submit" className="w-full" disabled={pending}>{pending ? "Đang xử lý…" : isLogin ? "Đăng nhập" : "Đăng ký"}</Button>
        <p className="text-center text-sm">
          {isLogin ? <>Chưa có tài khoản? <Link className="font-bold text-brand" href="/register">Đăng ký</Link></> : <>Đã có tài khoản? <Link className="font-bold text-brand" href="/login">Đăng nhập</Link></>}
        </p>
      </form>
    </Card>
  );
}
