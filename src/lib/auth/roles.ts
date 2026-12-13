import type { AppRole } from "@/types/domain";

export const RANK: Record<AppRole, number> = { user: 0, moderator: 1, editor: 2, super_admin: 3 };

export const isStaff = (r: AppRole) => RANK[r] >= RANK.moderator;
export const isSuper = (r: AppRole) => r === "super_admin";

/** Ma trận quyền (giao diện). Quyền thật được ép bằng RLS trong supabase/migrations/0002_rls.sql */
export const can = {
  reviewReports: (r: AppRole) => isStaff(r),
  hideComment: (r: AppRole) => isStaff(r),
  editNumber: (r: AppRole) => RANK[r] >= RANK.editor,
  deleteAnything: (r: AppRole) => isSuper(r),
  manageUsers: (r: AppRole) => isSuper(r),
  editSettings: (r: AppRole) => isSuper(r),
};
