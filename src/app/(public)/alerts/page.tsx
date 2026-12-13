import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getAlertList, getCategories, getThresholds } from "@/lib/data";
import { timeAgo } from "@/lib/format";
import { formatPhone } from "@/lib/phone/normalize";
import { effectiveScore, riskLevel } from "@/lib/risk/score";

export const metadata = { title: "Cảnh báo nóng" };

export default async function AlertsPage() {
  const [rows, cats, t] = await Promise.all([getAlertList(), getCategories(), getThresholds()]);
  return (
    <>
      <PageHeader title="Cảnh báo nóng" desc="Các số bị báo cáo nhiều, sắp xếp theo mức rủi ro." />
      <Card>
        {rows.length === 0 ? <p className="text-muted-foreground">Chưa có cảnh báo.</p> : (
          <ul className="divide-y">{rows.map((r) => (
            <li key={r.phone}>
              <Link href={`/check/${r.phone.slice(1)}`} className="flex min-h-14 items-center gap-3 py-2">
                <span className="min-w-0 flex-1 leading-tight">
                  <b className="block">{formatPhone(r.phone)} {r.pinned && <Badge tone="danger">Ghim</Badge>}</b>
                  <span className="text-xs text-muted-foreground">{cats.find((c) => c.key === r.category)?.label ?? "Khác"} · {r.report_count} báo cáo · {timeAgo(r.last_reported_at)}</span>
                </span>
                <Badge tone={riskLevel(effectiveScore(r), t)}>{r.risk_score}</Badge>
              </Link>
            </li>))}</ul>
        )}
      </Card>
    </>
  );
}
