import { NextResponse } from "next/server";
import { z } from "zod";
import { normalizePhone } from "@/lib/phone/normalize";
import { createClient } from "@/lib/supabase/server";

const schema = z.object({ phone: z.string().min(6).max(20) });

export async function GET(request: Request) {
  const parsed = schema.safeParse({ phone: new URL(request.url).searchParams.get("phone") });
  if (!parsed.success) return NextResponse.json({ error: "Số không hợp lệ" }, { status: 400 });

  const phone = normalizePhone(parsed.data.phone);
  if (!phone) return NextResponse.json({ error: "Số không hợp lệ" }, { status: 400 });

  const supabase = await createClient();
  const { data } = await supabase.from("phone_numbers").select("*").eq("phone", phone).maybeSingle();
  return NextResponse.json({ phone, record: data });
}
