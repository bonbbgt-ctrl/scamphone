"use client";
import { Megaphone, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { publicNav } from "@/config/nav";
import { tools } from "@/config/tools";
import { iconFor } from "@/lib/icon-map";
import { cn } from "@/lib/utils";

export function SideNav({ className }: { className?: string }) {
  const path = usePathname();
  const link = (href: string, label: string, icon: string) => {
    const Icon = iconFor(icon);
    const on = href === "/" ? path === "/" || path.startsWith("/check") : path.startsWith(href);
    return (
      <Link key={href} href={href} aria-current={on ? "page" : undefined}
        className={cn("flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold hov:bg-muted", on && "bg-brand/10 text-brand")}>
        <Icon className="size-5" />{label}
      </Link>
    );
  };
  return (
    <aside className={cn("sticky top-0 h-dvh w-64 shrink-0 flex-col gap-1 border-r p-4", className)}>
      <Link href="/" className="mb-4 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-brand text-brand-foreground"><ShieldCheck className="size-6" /></span>
        <b className="text-xl">CheckSố</b>
      </Link>
      {publicNav.map((n) => link(n.href, n.label, n.icon))}
      <p className="mt-4 px-3 text-xs font-bold uppercase tracking-wide text-muted-foreground">Công cụ</p>
      {tools.map((t) => link(t.href, t.label, t.icon))}
      <Link href="/report" className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-xl bg-danger font-bold text-white">
        <Megaphone className="size-5" />Báo cáo số lừa đảo
      </Link>
    </aside>
  );
}
