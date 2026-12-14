import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { RealtimeListener } from "@/components/features/admin/realtime-listener";
import { ThemeToggle } from "./theme-toggle";
import { AdminNav } from "./admin-nav";
import type { AppRole } from "@/types/domain";

const ROLE_LABEL: Record<AppRole, string> = { user: "Người dùng", moderator: "Kiểm duyệt", editor: "Biên tập", super_admin: "Quản trị tối cao" };

export function AdminShell({ role, children }: { role: AppRole; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <RealtimeListener />
      <header className="sticky top-0 z-30 border-b border-border/80 bg-surface/95 px-4 pt-[calc(.5rem+env(safe-area-inset-top,0px))] backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex h-14 max-w-[1500px] items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-[14px] bg-brand text-brand-foreground"><ShieldCheck className="size-6" /></span>
            <span className="leading-tight"><b className="block text-[16px] font-extrabold">CheckSố Admin</b><span className="text-[11px] font-semibold text-brand">{ROLE_LABEL[role]}</span></span>
          </Link>
          <div className="flex items-center gap-2"><Link href="/" className="hidden rounded-full border px-4 py-2 text-xs font-bold sm:block">Mở ứng dụng</Link><ThemeToggle /></div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-[1500px]">
        <aside className="sticky top-[72px] hidden h-[calc(100dvh-72px)] w-[250px] shrink-0 flex-col border-r border-border/70 bg-surface/50 py-5 lg:flex">
          <p className="px-5 pb-3 text-[10px] font-extrabold uppercase tracking-[.16em] text-muted-foreground">Quản trị hệ thống</p>
          <AdminNav role={role} />
          <Link href="/" className="mx-4 mt-auto rounded-xl bg-brand/8 px-4 py-3 text-sm font-bold text-brand">← Quay lại ứng dụng</Link>
        </aside>
        <main className="min-w-0 flex-1 px-4 pb-10 pt-5 sm:px-6 lg:px-8 lg:pt-7">
          <div className="mx-auto w-full max-w-[1120px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
