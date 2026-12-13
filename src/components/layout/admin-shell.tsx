import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { RealtimeListener } from "@/components/features/admin/realtime-listener";
import { ThemeToggle } from "./theme-toggle";
import { AdminNav } from "./admin-nav";
import type { AppRole } from "@/types/domain";

const ROLE_LABEL: Record<AppRole, string> = { user: "Người dùng", moderator: "Kiểm duyệt", editor: "Biên tập", super_admin: "Quản trị tối cao" };

export function AdminShell({ role, children }: { role: AppRole; children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <RealtimeListener />
      <aside className="border-b bg-surface lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3 p-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] lg:flex-col lg:items-start">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-brand text-brand-foreground"><ShieldCheck className="size-6" /></span>
            <div className="leading-tight"><b className="block">CheckSố Admin</b><span className="text-xs text-brand">{ROLE_LABEL[role]}</span></div>
          </div>
          <div className="flex items-center gap-2 lg:hidden"><ThemeToggle /></div>
        </div>
        <AdminNav role={role} />
        <div className="hidden gap-2 p-4 lg:absolute lg:bottom-0 lg:flex lg:flex-col">
          <ThemeToggle />
          <Link href="/" className="text-sm font-semibold text-brand">← Về trang người dùng</Link>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 pb-16 lg:p-8">
        <Link href="/" className="mb-3 inline-block text-sm font-semibold text-brand lg:hidden">← Về trang người dùng</Link>
        {children}
      </main>
    </div>
  );
}
