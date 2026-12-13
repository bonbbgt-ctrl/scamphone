import { Bell, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-background/85 px-4 pb-2 pt-[calc(0.5rem+env(safe-area-inset-top,0px))] backdrop-blur lg:px-8">
      <Link href="/" className="flex items-center gap-3 lg:invisible">
        <span className="grid size-10 place-items-center rounded-xl bg-brand text-brand-foreground"><ShieldCheck className="size-6" /></span>
        <span className="leading-tight">
          <b className="block text-lg">CheckSố</b>
          <span className="text-xs text-muted-foreground">Tra cứu số lừa đảo</span>
        </span>
      </Link>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link href="/alerts" aria-label="Cảnh báo" className="grid size-11 place-items-center rounded-xl border bg-surface">
          <Bell className="size-5" />
        </Link>
      </div>
    </header>
  );
}
