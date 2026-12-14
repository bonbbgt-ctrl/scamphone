import { Bell, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 px-4 pt-[calc(.55rem+env(safe-area-inset-top,0px))] backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-[14px] bg-brand text-brand-foreground shadow-sm"><ShieldCheck className="size-[22px]" /></span>
          <span className="leading-tight"><b className="block text-[17px] font-extrabold tracking-tight">CheckSố</b><span className="text-[11px] font-medium text-muted-foreground">Cộng đồng nhận diện số lừa đảo</span></span>
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/alerts" aria-label="Cảnh báo mới" className="relative grid size-10 place-items-center rounded-full border border-border bg-surface text-foreground transition hover:bg-surface-2"><Bell className="size-[19px]" /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-danger" /></Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
