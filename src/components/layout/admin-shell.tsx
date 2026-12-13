import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { RealtimeListener } from "@/components/features/admin/realtime-listener";
import { ThemeToggle } from "./theme-toggle";
import { AdminNav } from "./admin-nav";
import type { AppRole } from "@/types/domain";

const ROLE_LABEL: Record<AppRole, string> = { user: "Người dùng", moderator: "Kiểm duyệt", editor: "Biên tập", super_admin: "Quản trị tối cao" };

export function AdminShell({ role, children }: { role: AppRole; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background lg:flex">
      <RealtimeListener />
      <aside className="z-20 border-b bg-surface shadow-sm lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-60 lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r lg:shadow-none">
        <div className="flex items-center justify-between gap-3 px-4 py-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] lg:items-start lg:px-5 lg:pb-5">
          <Link href="/admin" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-[13px] bg-brand text-brand-foreground shadow-[0_4px_12px_hsl(var(--brand)/.2)]"><ShieldCheck className="size-6" /></span>
            <span className="leading-tight"><b className="block text-[17px]">CheckSố Admin</b><span className="text-xs font-semibold text-brand">{ROLE_LABEL[role]}</span></span>
          </Link>
          <div className="lg:hidden"><ThemeToggle /></div>
        </div>
        <AdminNav role={role} />
        <div className="hidden gap-3 border-t p-4 lg:mt-auto lg:flex lg:flex-col">
          <ThemeToggle />
          <Link href="/" className="text-sm font-semibold text-brand hover:underline">← Về trang người dùng</Link>
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 pb-12 pt-4 sm:px-6 lg:px-8 lg:pt-7">
        <Link href="/" className="mb-3 inline-block text-sm font-semibold text-brand lg:hidden">← Về trang người dùng</Link>
        <div className="mx-auto w-full max-w-[1120px]">{children}</div>
      </main>
    </div>
  );
}
