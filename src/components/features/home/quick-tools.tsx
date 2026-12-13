import Link from "next/link";
import { tools } from "@/config/tools";
import { iconFor } from "@/lib/icon-map";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function QuickTools() {
  return (
    <Card className="rounded-[28px] border-white bg-white px-3 py-7 shadow-[0_8px_24px_rgba(16,54,47,.07)] sm:px-5 sm:py-8">
      <ul className="grid grid-cols-3 gap-x-1 gap-y-8 lg:grid-cols-3">
        {tools.map((t) => {
          const Icon = iconFor(t.icon);
          return (
            <li key={t.href}>
              <Link href={t.href} className="flex min-h-28 flex-col items-center justify-start gap-3 text-center text-[13px] font-bold leading-snug text-foreground transition active:scale-95 sm:text-base">
                <span className={cn("grid size-[68px] place-items-center rounded-[22px] border border-current/15", t.tone)}><Icon className="size-7" /></span>
                <span className="max-w-36">{t.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
