import Link from "next/link";
import { BarChart } from "@/components/features/admin/bar-chart";
import { StatCard } from "@/components/features/admin/stat-card";
import { PageHeader } from "@/components/layout/page-header";
import { createClient } from "@/lib/supabase/server";
import type { Dashboard } from "@/types/domain";

export const metadata = { title: "Tổng quan" };

export default async function AdminHome() {
  const sb = await createClient();
  const { data } = await sb.rpc("admin_dashboard");
  const d = data as Dashboard | null;
  if (!d) return <p>Không tải được số liệu.</p>;
  return (
    <div className="space-y-4">
      <PageHeader title="Tổng quan" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Báo cáo chờ duyệt" value={d.pending_reports} href="/admin/reports" alert />
        <StatCard label="Yêu cầu gỡ số đang mở" value={d.pending_unlist} href="/admin/unlist" alert />
        <StatCard label="Bình luận bị gắn cờ" value={d.flagged_comments} href="/admin/comments" alert />
        <StatCard label="Lượt tra hôm nay" value={d.lookups_today} />
        <StatCard label="Tổng số điện thoại" value={d.total_numbers} href="/admin/numbers" />
      </div>
      <BarChart data={d.series} title="Lượt tra cứu 14 ngày qua" />
      <p className="text-sm text-muted-foreground">Mẹo: báo cáo mới từ người dùng sẽ hiện ngay tại <Link className="font-semibold text-brand" href="/admin/reports">Duyệt báo cáo</Link> mà không cần tải lại trang.</p>
    </div>
  );
}
