import type { ActionResult } from "@/types/domain";

/** Chuyển lỗi Supabase/Postgres sang thông báo tiếng Việt. */
export function fail(error: { code?: string; message?: string } | null | undefined): ActionResult {
  const code = error?.code;
  const msg = error?.message ?? "";
  if (code === "42501" || msg.includes("forbidden")) return { ok: false, error: "Bạn không có quyền thực hiện thao tác này." };
  if (msg.includes("invalid_phone")) return { ok: false, error: "Số điện thoại không hợp lệ." };
  if (msg.includes("cannot_change_self")) return { ok: false, error: "Không thể đổi vai trò của chính bạn." };
  if (code === "23514") return { ok: false, error: "Nội dung không hợp lệ (quá ngắn hoặc quá dài)." };
  return { ok: false, error: "Có lỗi xảy ra, vui lòng thử lại." };
}
