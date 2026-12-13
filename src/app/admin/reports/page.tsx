import Link from "next/link";
import { ReviewActions } from "@/components/features/admin/review-actions";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/guard";
import { getCategories } from "@/lib/data";
import { timeAgo } from "@/lib/format";
import { formatPhone } from "@/lib/phone/normalize";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";
import type { ReportRow, ReportStatus } from "@/types/domain";

export const metadata = { title: "Duyệt báo cáo" };
const TABS: [ReportStatus, string][] = [["pending", "Chờ duyệt"], ["approved", "Đã duyệt"], ["rejected", "Đã từ chối"]];

export default async function ReportsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const profile = await requireRole("moderator");
  const q = (await searchParams).status;
  const status = (TABS.find(([s]) => s === q)?.[0] ?? "pending") as ReportStatus;
  const sb = await createClient();
  const [{ data }, cats] = await Promise.all([
    sb.from("reports").select("id, phone, category, description, lost_money, status, reject_reason, created_at").eq("status", status).order("created_at", { ascending: false }).limit(50),
    getCategories(),
  ]);
  const rows = (data ?? []) as ReportRow[];
  return (
    <div className="space-y-4">
      <PageHeader title="Duyệt báo cáo" />
      <div className="flex gap-2 overflow-x-auto">{TABS.map(([s, l]) => (
        <Link key={s} href={`/admin/reports?status=${s}`} className={cn("inline-flex min-h-11 items-center rounded-full border px-4 font-semibold", s === status && "bg-brand text-brand-foreground")}>{l}</Link>))}
      </div>
      {rows.length === 0 && <Card className="text-muted-foreground">Không có báo cáo nào.</Card>}
      {rows.map((r) => (
        <Card key={r.id} className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/check/${r.phone.slice(1)}`} className="text-lg font-bold">{formatPhone(r.phone)}</Link>
            <Badge tone="neutral">{cats.find((c) => c.key === r.category)?.label ?? "Khác"}</Badge>
            {r.lost_money && <Badge tone="danger">Đã mất tiền</Badge>}
            <span className="ml-auto text-xs text-muted-foreground">{timeAgo(r.created_at)}</span>
          </div>
          <p className="whitespace-pre-line break-words">{r.description}</p>
          {r.reject_reason && <p className="text-sm text-danger">Lý do từ chối: {r.reject_reason}</p>}
          <ReviewActions id={r.id} status={r.status} canDelete={profile.role === "super_admin"} />
        </Card>
      ))}
    </div>
  );
}
