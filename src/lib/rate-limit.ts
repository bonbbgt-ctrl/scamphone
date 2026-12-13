import "server-only";
import { headers } from "next/headers";
import type { createClient } from "@/lib/supabase/server";

type Sb = Awaited<ReturnType<typeof createClient>>;

export async function clientKey(userId?: string | null): Promise<string> {
  if (userId) return `u:${userId}`;
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? h.get("x-real-ip") ?? "anon";
  return `ip:${ip}`;
}

/** true = được phép. Nếu CSDL lỗi thì cho qua (không chặn người dùng thật). */
export async function allow(sb: Sb, key: string, max: number, windowSeconds: number): Promise<boolean> {
  const { data, error } = await sb.rpc("hit_rate_limit", { p_key: key, p_max: max, p_window_seconds: windowSeconds });
  return error ? true : data === true;
}
