import type { PhoneRecord, Thresholds } from "@/types/domain";

export type RiskLevel = "safe" | "warn" | "danger";
export const DEFAULT_THRESHOLDS: Thresholds = { danger: 70, warn: 30 };

export function riskLevel(score: number, t: Thresholds = DEFAULT_THRESHOLDS): RiskLevel {
  return score >= t.danger ? "danger" : score >= t.warn ? "warn" : "safe";
}

/** Số trong danh sách trắng luôn hiển thị an toàn. */
export function effectiveScore(r: Pick<PhoneRecord, "risk_score" | "whitelisted"> | null): number {
  if (!r || r.whitelisted) return 0;
  return r.risk_score;
}

export const LEVEL_LABEL: Record<RiskLevel, string> = {
  safe: "Chưa ghi nhận lừa đảo",
  warn: "Đáng ngờ",
  danger: "Nguy hiểm",
};
