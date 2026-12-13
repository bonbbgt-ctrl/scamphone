import { NextResponse } from "next/server";
import { normalizePhone } from "@/lib/phone/normalize";
import { effectiveScore } from "@/lib/risk/score";
import { createClient } from "@/lib/supabase/server";
import type { PhoneRecord } from "@/types/domain";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { phones?: unknown } | null;
  const raw = Array.isArray(body?.phones) ? (body!.phones as unknown[]).filter((x): x is string => typeof x === "string") : [];
  if (raw.length === 0 || raw.length > 20) return NextResponse.json({ error: "Nhập từ 1 đến 20 số." }, { status: 400 });

  const items = raw.map((input) => ({ input, phone: normalizePhone(input) }));
  const valid = [...new Set(items.flatMap((i) => (i.phone ? [i.phone] : [])))];
  const sb = await createClient();
  const { data } = valid.length ? await sb.from("phone_numbers").select("*").in("phone", valid) : { data: [] };
  const map = new Map(((data ?? []) as PhoneRecord[]).map((r) => [r.phone, r]));

  return NextResponse.json({
    results: items.map(({ input, phone }) => {
      const rec = phone ? map.get(phone) : undefined;
      return { input, phone, valid: !!phone, score: effectiveScore(rec ?? null), reports: rec?.report_count ?? 0, category: rec?.category ?? null };
    }),
  });
}
