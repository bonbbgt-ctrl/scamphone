"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNav } from "@/config/nav";
import { iconFor } from "@/lib/icon-map";
import { cn } from "@/lib/utils";
import type { AppRole } from "@/types/domain";

const SUPER_ONLY = new Set(["/admin/users", "/admin/settings"]);

export function AdminNav({ role }: { role: AppRole }) {
  const path = usePathname();
  const items = adminNav.filter((n) => !SUPER_ONLY.has(n.href) || role === "super_admin");
  return (
    <nav aria-label="Quản trị" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible lg:px-3 lg:pb-3">
      {items.map((n) => {
        const Icon = iconFor(n.icon);
        const on = n.href === "/admin" ? path === "/admin" : path.startsWith(n.href);
        return (
          <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined}
            className={cn("flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", on && "bg-brand/10 text-brand hover:bg-brand/10 hover:text-brand")}>
            <Icon className="size-5" />{n.label}
          </Link>
        );
      })}
    </nav>
  );
}
