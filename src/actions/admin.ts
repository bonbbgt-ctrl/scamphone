"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { fail } from "@/lib/errors";
import type { ActionResult, AppRole, UnlistStatus } from "@/types/domain";

// Mỗi thao tác chỉ gọi hàm SQL tương ứng; hàm SQL tự kiểm tra vai trò và ghi nhật ký.
async function call(fn: string, args: Record<string, unknown>, paths: string[], message: string): Promise<ActionResult> {
  const sb = await createClient();
  const { error } = await sb.rpc(fn, args);
  if (error) return fail(error);
  paths.forEach((p) => revalidatePath(p));
  return { ok: true, message };
}

export const reviewReport = async (id: string, approve: boolean, reason?: string) =>
  call("review_report", { p_id: id, p_approve: approve, p_reason: reason ?? null }, ["/admin", "/admin/reports"],
    approve ? "Đã duyệt báo cáo" : "Đã từ chối báo cáo");

export const deleteReport = async (id: string) =>
  call("admin_delete_report", { p_id: id }, ["/admin", "/admin/reports"], "Đã xoá báo cáo");

export const saveNumber = async (phone: string, score: number | null, pinned: boolean, whitelisted: boolean) =>
  call("admin_set_number", { p_phone: phone, p_score: score, p_pinned: pinned, p_whitelisted: whitelisted },
    ["/", "/admin/numbers", `/check/${phone.slice(1)}`], "Đã lưu thay đổi");

export const deleteNumber = async (phone: string) =>
  call("admin_delete_number", { p_phone: phone }, ["/", "/admin/numbers", "/admin"], "Đã xoá số khỏi hệ thống");

export const hideComment = async (id: string, hidden: boolean) =>
  call("admin_hide_comment", { p_id: id, p_hidden: hidden }, ["/admin/comments"], hidden ? "Đã ẩn bình luận" : "Đã hiện lại bình luận");

export const deleteComment = async (id: string) =>
  call("admin_delete_comment", { p_id: id }, ["/admin/comments"], "Đã xoá bình luận");

export const resolveUnlist = async (id: string, status: UnlistStatus, response: string) =>
  call("admin_resolve_unlist", { p_id: id, p_status: status, p_response: response }, ["/admin/unlist", "/admin"], "Đã cập nhật yêu cầu");

export const setRole = async (userId: string, role: AppRole) =>
  call("admin_set_role", { p_user: userId, p_role: role }, ["/admin/users"], "Đã đổi vai trò");

export const saveSetting = async (key: string, value: unknown) =>
  call("admin_save_setting", { p_key: key, p_value: value }, ["/", "/admin/settings"], "Đã lưu cấu hình");
