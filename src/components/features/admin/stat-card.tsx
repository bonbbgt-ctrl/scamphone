import Link from "next/link";
import { Card } from "@/components/ui/card";
import { num } from "@/lib/format";
import { cn } from "@/lib/utils";

export function StatCard({ label, value, href, alert }: { label: string; value: number; href?: string; alert?: boolean }) {
  const body = (
    <Card className={cn("h-full", alert && value > 0 && "border-danger/50")}>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={cn("text-3xl font-extrabold tabular-nums", alert && value > 0 && "text-danger")}>{num(value)}</p>
    </Card>
  );
  return href ? <Link href={href} className="block transition active:scale-[.98]">{body}</Link> : body;
}
