import Link from "next/link";
import { NumberEditor } from "@/components/features/admin/number-editor";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { requireRole } from "@/lib/auth/guard";
import { RANK } from "@/lib/auth/roles";
import { formatPhone } from "@/lib/phone/normalize";
import { effectiveScore, riskLevel } from "@/lib/risk/score";
import { createClient } from "@/lib/supabase/server";
import type { PhoneRecord } from "@/types/domain";

export const metadata = { title: "Số điện thoại" };

export default async function NumbersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const profile = await requireRole("moderator");
  const q = ((await searchParams).q ?? "").replace(/\D/g, "").replace(/^0/, "");
  const sb = await createClient();
  let query = sb.from("phone_numbers").select("*").order("updated_at", { ascending: false }).limit(50);
  if (q) query = query.ilike("phone", `%${q}%`);
  const { data } = await query;
  const rows = (data ?? []) as PhoneRecord[];
  const canEdit = RANK[profile.role] >= RANK.editor;
  return (
    <div className="space-y-4">
      <PageHeader title="Số điện thoại" desc={canEdit ? "Sửa điểm, ghim, danh sách trắng" + (profile.role === "super_admin" ? ", xoá số." : ".") : "Bạn chỉ có quyền xem."} />
      <form className="flex max-w-md gap-2" role="search">
        <Input name="q" defaultValue={q} inputMode="numeric" placeholder="Tìm theo số" aria-label="Tìm số" />
        <Button type="submit">Tìm</Button>
      </form>
      {rows.length === 0 && <Card className="text-muted-foreground">Không tìm thấy số nào.</Card>}
      {rows.map((r) => (
        <Card key={r.phone} className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/check/${r.phone.slice(1)}`} className="text-lg font-bold">{formatPhone(r.phone)}</Link>
            <Badge tone={riskLevel(effectiveScore(r))}>Điểm {effectiveScore(r)}</Badge>
            <Badge>{r.report_count} báo cáo</Badge>
            {r.pinned && <Badge tone="danger">Ghim</Badge>}
            {r.whitelisted && <Badge tone="safe">Danh sách trắng</Badge>}
          </div>
          <NumberEditor key={r.updated_at} phone={r.phone} override={r.score_override} pinned={r.pinned} whitelisted={r.whitelisted}
            canEdit={canEdit} canDelete={profile.role === "super_admin"} />
        </Card>
      ))}
    </div>
  );
}
