import { AuthForm } from "@/components/features/auth/auth-form";
import { safeNext } from "@/lib/safe-next";

export const metadata = { title: "Đăng ký" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return <AuthForm mode="register" next={safeNext(next)} />;
}
