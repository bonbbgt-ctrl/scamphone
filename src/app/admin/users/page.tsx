import { RoleSelect } from "@/components/features/admin/role-select";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/guard";
import { dateTime } from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import type { AppRole } from "@/types/domain";

export const metadata = { title: "Người dùng & vai trò" };

export default async function UsersPage() {
  const me = await requireRole("super_admin");
  const sb = await createClient();
  const { data } = await sb.from("profiles").select("id, display_name, role, created_at").order("created_at", { ascending: false }).limit(100);
  const rows = (data ?? []) as { id: string; display_name: string | null; role: AppRole; created_at: string }[];
  return (
    <div className="space-y-4">
      <PageHeader title="Người dùng & vai trò" desc="Chỉ quản trị tối cao thấy trang này. Bạn không thể đổi vai trò của chính mình." />
      <Card><ul className="divide-y">{rows.map((u) => (
        <li key={u.id} className="flex flex-wrap items-center gap-3 py-3">
          <div className="min-w-0 flex-1 leading-tight"><b className="block">{u.display_name ?? "(chưa đặt tên)"}{u.id === me.id && " (bạn)"}</b>
            <span className="text-xs text-muted-foreground">{u.id.slice(0, 8)} · tạo {dateTime(u.created_at)}</span></div>
          <RoleSelect userId={u.id} role={u.role} disabled={u.id === me.id} />
        </li>))}</ul></Card>
    </div>
  );
}
