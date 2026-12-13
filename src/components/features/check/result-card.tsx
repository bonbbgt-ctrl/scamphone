import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatPhone } from "@/lib/phone/normalize";
import { timeAgo } from "@/lib/format";
import { effectiveScore, LEVEL_LABEL, riskLevel } from "@/lib/risk/score";
import { iconFor } from "@/lib/icon-map";
import type { Category, PhoneRecord, Thresholds } from "@/types/domain";
import { RiskGauge } from "./risk-gauge";

const ADVICE = {
  danger: "Không chuyển tiền, không đọc mã OTP, không bấm link. Cúp máy và chặn số.",
  warn: "Hãy thận trọng. Xác minh qua kênh chính thức trước khi làm theo yêu cầu.",
  safe: "Chưa có báo cáo, nhưng điều đó không đảm bảo an toàn tuyệt đối. Không cung cấp OTP hay chuyển tiền cho người lạ.",
} as const;

export function ResultCard({ phone, record, categories, thresholds }: {
  phone: string; record: PhoneRecord | null; categories: Category[]; thresholds: Thresholds;
}) {
  const score = effectiveScore(record);
  const level = riskLevel(score, thresholds);
  const cat = categories.find((c) => c.key === record?.category);
  const Icon = iconFor(cat?.icon);
  return (
    <Card className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
      <RiskGauge score={score} level={level} />
      <div className="min-w-0 flex-1 space-y-2">
        <p className="text-sm text-muted-foreground">Kết quả tra cứu</p>
        <h1 className="text-3xl font-extrabold tracking-tight">{formatPhone(phone)}</h1>
        <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
          <Badge tone={level}>{LEVEL_LABEL[level]}</Badge>
          {record?.whitelisted && <Badge tone="safe">Đã xác minh an toàn</Badge>}
          {cat && !record?.whitelisted && <Badge tone="neutral"><Icon className="size-3.5" />{cat.label}</Badge>}
        </div>
        <p className="text-sm">
          {record && record.report_count > 0 && !record.whitelisted
            ? `${record.report_count} báo cáo đã duyệt · gần nhất ${timeAgo(record.last_reported_at)}`
            : "Chưa có báo cáo nào được duyệt cho số này."}
        </p>
        <p className="rounded-xl bg-muted p-3 text-sm">{ADVICE[level]}</p>
      </div>
    </Card>
  );
}
