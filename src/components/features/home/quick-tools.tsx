import Link from "next/link";
import { tools } from "@/config/tools";
import { iconFor } from "@/lib/icon-map";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function QuickTools() {
  return (
    <Card>
      <ul className="grid grid-cols-3 gap-x-2 gap-y-5 lg:grid-cols-6">
        {tools.map((t) => {
          const Icon = iconFor(t.icon);
          return (
            <li key={t.href}>
              <Link href={t.href} className="flex flex-col items-center gap-2 text-center text-sm font-semibold transition active:scale-95">
                <span className={cn("grid size-14 place-items-center rounded-2xl border", t.tone)}><Icon className="size-6" /></span>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
