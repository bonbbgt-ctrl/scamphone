import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/guard";
import { dateTime } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import type { AuditRow } from "@/types/domain";

export const metadata = { title: "Nhật ký" };

export default async function AuditPage() {
  await requireRole("moderator");
  const sb = await createClient();
  const { data } = await sb.from("audit_log").select("*").order("created_at", { ascending: false }).limit(100);
  const rows = (data ?? []) as AuditRow[];
  const ids = [...new Set(rows.flatMap((r) => (r.actor_id ? [r.actor_id] : [])))];
  const { data: ps } = ids.length ? await sb.from("profiles").select("id, display_name").in("id", ids) : { data: [] };
  const names = new Map(((ps ?? []) as { id: string; display_name: string | null }[]).map((p) => [p.id, p.display_name ?? p.id.slice(0, 8)]));
  return (
    <div className="space-y-4">
      <PageHeader title="Nhật ký" desc="Mọi thao tác quản trị đều được ghi lại tự động ở cơ sở dữ liệu." />
      <Card><ul className="divide-y">{rows.length === 0 && <li className="py-3 text-muted-foreground">Chưa có thao tác nào.</li>}
        {rows.map((r) => (
          <li key={r.id} className="py-3 text-sm">
            <b>{r.actor_id ? names.get(r.actor_id) : "Hệ thống"}</b> · <code>{r.action}</code>
            {r.target && <> · <span className="break-all">{r.target}</span></>}
            <span className="block text-xs text-muted-foreground">{dateTime(r.created_at)}</span>
          </li>))}</ul></Card>
    </div>
  );
}
