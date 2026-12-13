import "server-only";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_THRESHOLDS } from "@/lib/risk/score";
import type {
  Banner, Category, PhoneRecord, PublicComment, PublicStats, Thresholds,
} from "@/types/domain";

export async function getCategories(): Promise<Category[]> {
  const sb = await createClient();
  const { data } = await sb.from("scam_categories").select("*").order("sort_order");
  return (data ?? []) as Category[];
}

export async function getPublicStats(): Promise<PublicStats> {
  const sb = await createClient();
  const { data } = await sb.rpc("public_stats");
  return (data as PublicStats | null) ?? { reported_numbers: 0, total_reports: 0, lookups_today: 0 };
}

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const sb = await createClient();
  const { data } = await sb.from("site_settings").select("value").eq("key", key).maybeSingle();
  return ((data as { value: T } | null)?.value ?? fallback) as T;
}
export const getThresholds = () => getSetting<Thresholds>("risk_thresholds", DEFAULT_THRESHOLDS);
export const getBanner = () => getSetting<Banner>("banner", { on: false, message: "" });

export async function getHotAlerts(limit = 3): Promise<PhoneRecord[]> {
  const sb = await createClient();
  const { data } = await sb.from("phone_numbers").select("*")
    .eq("pinned", true).eq("removed", false).eq("whitelisted", false)
    .order("updated_at", { ascending: false }).limit(limit);
  return (data ?? []) as PhoneRecord[];
}

export async function getRecentReported(limit = 6): Promise<PhoneRecord[]> {
  const sb = await createClient();
  const { data } = await sb.from("phone_numbers").select("*")
    .gt("report_count", 0).eq("removed", false).eq("whitelisted", false)
    .order("last_reported_at", { ascending: false, nullsFirst: false }).limit(limit);
  return (data ?? []) as PhoneRecord[];
}

export async function getAlertList(limit = 50): Promise<PhoneRecord[]> {
  const sb = await createClient();
  const { data } = await sb.from("phone_numbers").select("*")
    .gt("report_count", 0).eq("removed", false).eq("whitelisted", false)
    .order("pinned", { ascending: false }).order("risk_score", { ascending: false }).limit(limit);
  return (data ?? []) as PhoneRecord[];
}

export async function getPhone(e164: string): Promise<PhoneRecord | null> {
  const sb = await createClient();
  const { data } = await sb.from("phone_numbers").select("*").eq("phone", e164).maybeSingle();
  return (data as PhoneRecord | null) ?? null;
}

export async function getComments(e164: string, limit = 30): Promise<PublicComment[]> {
  const sb = await createClient();
  const { data } = await sb.from("public_comments").select("*").eq("phone", e164)
    .order("created_at", { ascending: false }).limit(limit);
  return (data ?? []) as PublicComment[];
}

export async function getBreakdown(e164: string): Promise<{ category: string; n: number }[]> {
  const sb = await createClient();
  const { data } = await sb.from("phone_category_stats").select("category, n").eq("phone", e164).order("n", { ascending: false });
  return (data ?? []) as { category: string; n: number }[];
}

export async function trackLookup(): Promise<void> {
  const sb = await createClient();
  await sb.rpc("track_lookup");
}
