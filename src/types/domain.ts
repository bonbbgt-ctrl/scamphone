export type AppRole = "user" | "moderator" | "editor" | "super_admin";
export type ReportStatus = "pending" | "approved" | "rejected";
export type UnlistStatus = "received" | "reviewing" | "resolved" | "denied";

export interface Profile { id: string; display_name: string | null; role: AppRole }
export interface Category { key: string; label: string; icon: string; sort_order: number }

export interface PhoneRecord {
  phone: string;
  category: string | null;
  risk_score: number;
  report_count: number;
  pinned: boolean;
  whitelisted: boolean;
  removed: boolean;
  score_override: number | null;
  first_reported_at: string | null;
  last_reported_at: string | null;
  updated_at: string;
}
export interface PublicComment {
  id: string; phone: string; category: string | null; body: string;
  likes: number; created_at: string; author_mask: string;
}
export interface CommentRow {
  id: string; phone: string; category: string | null; body: string;
  hidden: boolean; flagged: boolean; likes: number; created_at: string;
}
export interface ReportRow {
  id: string; phone: string; category: string | null; description: string; lost_money: boolean;
  status: ReportStatus; reject_reason: string | null; created_at: string;
}
export interface UnlistRow {
  id: string; phone: string; reason: string; status: UnlistStatus;
  response: string | null; due_at: string; created_at: string;
}
export interface AuditRow {
  id: number; actor_id: string | null; action: string; target: string | null;
  detail: Record<string, unknown> | null; created_at: string;
}
export interface Thresholds { danger: number; warn: number }
export interface Banner { on: boolean; message: string }
export interface PublicStats { reported_numbers: number; total_reports: number; lookups_today: number }
export interface Dashboard {
  pending_reports: number; pending_unlist: number; total_numbers: number;
  flagged_comments: number; lookups_today: number; series: { day: string; n: number }[];
}
export type ActionResult = { ok: true; message?: string } | { ok: false; error: string };
