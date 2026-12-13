"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { normalizePhone } from "@/lib/phone/normalize";
import { reportSchema } from "@/lib/validators/report";
import { commentSchema, unlistSchema } from "@/lib/validators/comment";
import { allow, clientKey } from "@/lib/rate-limit";
import { fail } from "@/lib/errors";
import type { ActionResult } from "@/types/domain";

export async function submitReport(input: unknown, evidence: string[] = []): Promise<ActionResult> {
  const parsed = reportSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" };
  const phone = normalizePhone(parsed.data.phone);
  if (!phone) return { ok: false, error: "Số điện thoại không hợp lệ." };

  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!(await allow(sb, `report:${await clientKey(user?.id)}`, 5, 3600)))
    return { ok: false, error: "Bạn gửi quá nhiều báo cáo. Vui lòng thử lại sau." };

  const { error } = await sb.rpc("submit_report", {
    p_phone: phone, p_category: parsed.data.category, p_description: parsed.data.description,
    p_lost: parsed.data.lost_money, p_evidence: evidence.slice(0, 3),
  });
  if (error) return fail(error);
  return { ok: true, message: "Đã gửi báo cáo. Cảm ơn bạn! Báo cáo sẽ hiển thị sau khi được duyệt." };
}

export async function addComment(input: unknown): Promise<ActionResult> {
  const parsed = commentSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" };
  const phone = normalizePhone(parsed.data.phone);
  if (!phone) return { ok: false, error: "Số điện thoại không hợp lệ." };

  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return { ok: false, error: "Hãy đăng nhập để bình luận." };
  if (!(await allow(sb, `comment:${user.id}`, 5, 60))) return { ok: false, error: "Bạn bình luận quá nhanh, chờ một chút nhé." };

  const { error } = await sb.rpc("add_comment", { p_phone: phone, p_body: parsed.data.body, p_category: parsed.data.category });
  if (error) return fail(error);
  revalidatePath(`/check/${phone.slice(1)}`);
  return { ok: true, message: "Đã đăng bình luận." };
}

export async function toggleLike(commentId: string): Promise<ActionResult & { likes?: number }> {
  const sb = await createClient();
  const { data, error } = await sb.rpc("toggle_like", { p_comment: commentId });
  if (error) return error.code === "42501" ? { ok: false, error: "Hãy đăng nhập để bấm hữu ích." } : fail(error);
  return { ok: true, likes: data as number };
}

export async function flagComment(commentId: string): Promise<ActionResult> {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!(await allow(sb, `flag:${await clientKey(user?.id)}`, 10, 3600))) return { ok: false, error: "Thao tác quá nhiều." };
  const { error } = await sb.rpc("flag_comment", { p_comment: commentId });
  return error ? fail(error) : { ok: true, message: "Đã gửi báo cáo bình luận cho quản trị viên." };
}

export async function submitUnlist(input: unknown): Promise<ActionResult> {
  const parsed = unlistSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ" };
  const phone = normalizePhone(parsed.data.phone);
  if (!phone) return { ok: false, error: "Số điện thoại không hợp lệ." };
  const sb = await createClient();
  const { error } = await sb.rpc("submit_unlist", { p_phone: phone, p_reason: parsed.data.reason });
  if (error) return error.code === "42501" ? { ok: false, error: "Hãy đăng nhập để gửi yêu cầu gỡ số." } : fail(error);
  return { ok: true, message: "Đã nhận yêu cầu. Chúng tôi sẽ phản hồi trong 72 giờ." };
}

export async function signOut() {
  const sb = await createClient();
  await sb.auth.signOut();
  redirect("/");
}
