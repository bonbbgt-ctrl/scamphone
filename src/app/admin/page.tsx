import Link from "next/link";
import { Activity, ArrowRight, ClipboardCheck, Flag, Phone, ShieldCheck, Users } from "lucide-react";
import { BarChart } from "@/components/features/admin/bar-chart";
import { StatCard } from "@/components/features/admin/stat-card";
import { PageHeader } from "@/components/layout/page-header";
import { createClient } from "@/lib/supabase/server";
import type { Dashboard } from "@/types/domain";

export const metadata = { title: "Tổng quan" };

const tasks = [
  { href: "/admin/reports", label: "Duyệt báo cáo mới", desc: "Kiểm tra thông tin số điện thoại do cộng đồng gửi", icon: ClipboardCheck },
  { href: "/admin/unlist", label: "Yêu cầu gỡ số", desc: "Xem xét yêu cầu khiếu nại và xác minh", icon: Flag },
  { href: "/admin/comments", label: "Bình luận cần xem", desc: "Xử lý nội dung bị người dùng gắn cờ", icon: Users },
];

export default async function AdminHome() {
  const sb = await createClient();
  const { data } = await sb.rpc("admin_dashboard");
  const d = data as Dashboard | null;
  if (!d) return <p className="rounded-2xl border bg-surface p-5 text-muted-foreground">Không tải được số liệu quản trị. Vui lòng thử tải lại trang.</p>;
  const pending = d.pending_reports + d.pending_unlist + d.flagged_comments;
  return (
    <div className="mx-auto w-full max-w-[1120px] space-y-5">
      <section className="relative isolate overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0b6e5f] via-[#0b7566] to-[#0f8f7b] p-5 text-white shadow-[0_14px_36px_rgba(11,110,95,.18)] sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 -z-10 size-64 rounded-full bg-white/10 blur-3xl" />
        <div className="flex items-start gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15"><ShieldCheck className="size-7" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-white/70">Trung tâm điều hành</p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Xin chào, Admin</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/85">Theo dõi hoạt động cộng đồng và xử lý các cảnh báo để giữ dữ liệu CheckSố chính xác, an toàn.</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold"><Activity className="size-4" /> {d.lookups_today.toLocaleString("vi-VN")} lượt tra hôm nay</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-xs font-semibold"><ClipboardCheck className="size-4" /> {pending.toLocaleString("vi-VN")} việc cần xử lý</span>
        </div>
      </section>

      <div className="flex items-end justify-between gap-3 px-1">
        <div><p className="text-xs font-bold uppercase tracking-wider text-brand">Tổng quan hệ thống</p><h2 className="text-lg font-extrabold">Chỉ số hoạt động</h2></div>
        <span className="text-xs font-medium text-muted-foreground">Dữ liệu trực tiếp</span>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatCard label="Báo cáo chờ duyệt" value={d.pending_reports} href="/admin/reports" alert />
        <StatCard label="Yêu cầu gỡ số đang mở" value={d.pending_unlist} href="/admin/unlist" alert />
        <StatCard label="Bình luận bị gắn cờ" value={d.flagged_comments} href="/admin/comments" alert />
        <StatCard label="Lượt tra hôm nay" value={d.lookups_today} />
        <StatCard label="Tổng số điện thoại" value={d.total_numbers} href="/admin/numbers" />
      </div>

      <section className="space-y-3">
        <div className="px-1"><p className="text-xs font-bold uppercase tracking-wider text-brand">Ưu tiên</p><h2 className="text-lg font-extrabold">Việc cần làm ngay</h2></div>
        <div className="grid gap-3 md:grid-cols-3">
          {tasks.map(({ href, label, desc, icon: Icon }, i) => {
            const count = [d.pending_reports, d.pending_unlist, d.flagged_comments][i];
            return <Link key={href} href={href} className="group flex min-h-32 items-start gap-3 rounded-2xl border bg-surface p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><Icon className="size-5" /></span>
              <span className="min-w-0 flex-1"><span className="flex items-center justify-between gap-2"><b className="text-sm">{label}</b><span className="rounded-full bg-danger/10 px-2 py-1 text-xs font-bold text-danger">{count}</span></span><span className="mt-1 block text-xs leading-5 text-muted-foreground">{desc}</span><span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand">Mở danh sách <ArrowRight className="size-3.5 transition group-hover:translate-x-1" /></span></span>
            </Link>;
          })}
        </div>
      </section>

      <BarChart data={d.series} title="Lượt tra cứu 14 ngày qua" />
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-surface p-4">
        <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-brand/10 text-brand"><Phone className="size-5" /></span><span><b className="block text-sm">Quản lý dữ liệu số điện thoại</b><span className="text-xs text-muted-foreground">Tra cứu, cập nhật và kiểm duyệt hồ sơ số</span></span></div>
        <Link href="/admin/numbers" className="inline-flex min-h-10 items-center gap-1 rounded-xl bg-brand px-4 text-sm font-bold text-white">Mở quản lý <ArrowRight className="size-4" /></Link>
      </div>
    </div>
  );
}
