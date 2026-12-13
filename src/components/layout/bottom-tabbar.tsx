"use client";
import { Megaphone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { publicNav } from "@/config/nav";
import { iconFor } from "@/lib/icon-map";
import { cn } from "@/lib/utils";

export function BottomTabbar({ className }: { className?: string }) {
  const path = usePathname();
  const [a, b, c, d] = publicNav;
  const left = [a, b];
  const right = [c, d];
  const tab = (t: (typeof publicNav)[number]) => {
    const Icon = iconFor(t.icon);
    const on = t.href === "/" ? path === "/" || path.startsWith("/check") : path.startsWith(t.href);
    return (
      <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined}
        className={cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold", on ? "text-brand" : "text-muted-foreground")}>
        <Icon className="size-6" />
        {t.label}
      </Link>
    );
  };
  return (
    <nav aria-label="Điều hướng chính" className={cn("pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[calc(9px+env(safe-area-inset-bottom,0px))]", className)}>
      <div className="pointer-events-auto mx-auto grid h-[68px] max-w-[456px] grid-cols-5 items-center rounded-[24px] border border-border/80 bg-surface/90 px-2 shadow-[0_10px_30px_rgba(10,40,35,.14)] backdrop-blur-xl">
        {left.map(tab)}
        <Link href="/report" aria-label="Báo cáo số lừa đảo"
          className="mx-auto -mt-7 grid size-16 place-items-center rounded-full bg-danger text-white shadow-luxe ring-4 ring-background transition active:scale-95">
          <Megaphone className="size-7" />
        </Link>
        {right.map(tab)}
      </div>
    </nav>
  );
}
