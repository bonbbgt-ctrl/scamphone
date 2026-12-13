import Link from "next/link";
import { UnlistActions } from "@/components/features/admin/unlist-actions";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/guard";
import { dateTime, timeAgo } from "@/lib/format";
import { formatPhone } from "@/lib/phone/normalize";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";
import type { UnlistRow } from "@/types/domain";

export const metadata = { title: "Yêu cầu gỡ số" };
const LABEL = { received: "Mới nhận", reviewing: "Đang xem xét", resolved: "Đã gỡ", denied: "Từ chối" } as const;

export default async function UnlistPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireRole("moderator");
  const closed = (await searchParams).tab === "closed";
  const sb = await createClient();
  const q = sb.from("unlist_requests").select("*").order("due_at", { ascending: true }).limit(50);
  const { data } = closed ? await q.in("status", ["resolved", "denied"]) : await q.in("status", ["received", "reviewing"]);
  const rows = (data ?? []) as UnlistRow[];
  const now = Date.now();
  return (
    <div className="space-y-4">
      <PageHeader title="Yêu cầu gỡ số" desc="Hạn xử lý mặc định 72 giờ." />
      <div className="flex gap-2">{[["open", "Đang mở"], ["closed", "Đã xử lý"]].map(([k, l]) => (
        <Link key={k} href={`/admin/unlist?tab=${k}`} className={cn("inline-flex min-h-11 items-center rounded-full border px-4 font-semibold", (k === "closed") === closed && "bg-brand text-brand-foreground")}>{l}</Link>))}</div>
      {rows.length === 0 && <Card className="text-muted-foreground">Không có yêu cầu nào.</Card>}
      {rows.map((r) => {
        const overdue = !closed && new Date(r.due_at).getTime() < now;
        return (
          <Card key={r.id} className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Link href={`/check/${r.phone.slice(1)}`} className="text-lg font-bold">{formatPhone(r.phone)}</Link>
              <Badge tone={r.status === "resolved" ? "safe" : r.status === "denied" ? "neutral" : "warn"}>{LABEL[r.status]}</Badge>
              {overdue && <Badge tone="danger">Quá hạn</Badge>}
              <span className="ml-auto text-xs text-muted-foreground">{timeAgo(r.created_at)} · hạn {dateTime(r.due_at)}</span>
            </div>
            <p className="whitespace-pre-line break-words">{r.reason}</p>
            {r.response && <p className="rounded-xl bg-muted p-3 text-sm">Phản hồi: {r.response}</p>}
            <UnlistActions id={r.id} open={!closed} />
          </Card>
        );
      })}
    </div>
  );
}
