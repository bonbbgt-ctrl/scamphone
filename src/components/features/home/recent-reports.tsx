import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getCategories, getRecentReported, getThresholds } from "@/lib/data";
import { timeAgo } from "@/lib/format";
import { formatPhone } from "@/lib/phone/normalize";
import { effectiveScore, riskLevel } from "@/lib/risk/score";

export async function RecentReports() {
  const [rows, cats, t] = await Promise.all([getRecentReported(6), getCategories(), getThresholds()]);
  return (
    <Card>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-xl font-bold">Mới bị báo cáo</h2>
        <Link href="/alerts" className="min-h-11 content-center text-sm font-bold text-brand">Xem tất cả</Link>
      </div>
      {rows.length === 0 ? (
        <p className="py-4 text-muted-foreground">Chưa có số nào.</p>
      ) : (
        <ul className="divide-y">
          {rows.map((r) => {
            const lv = riskLevel(effectiveScore(r), t);
            return (
              <li key={r.phone}>
                <Link href={`/check/${r.phone.slice(1)}`} className="flex min-h-14 items-center gap-3 py-2">
                  <span className="min-w-0 flex-1 leading-tight">
                    <b className="block">{formatPhone(r.phone)}</b>
                    <span className="text-xs text-muted-foreground">{cats.find((c) => c.key === r.category)?.label ?? "Khác"} · {r.report_count} báo cáo · {timeAgo(r.last_reported_at)}</span>
                  </span>
                  <Badge tone={lv}>{r.risk_score}</Badge>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
