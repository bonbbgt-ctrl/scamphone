import { BadgeAlert } from "lucide-react";
import Link from "next/link";
import { getCategories, getHotAlerts } from "@/lib/data";
import { formatPhone } from "@/lib/phone/normalize";
import { timeAgo } from "@/lib/format";

export async function HotAlert() {
  const [alerts, cats] = await Promise.all([getHotAlerts(1), getCategories()]);
  const a = alerts[0];
  if (!a) return null;
  const label = cats.find((c) => c.key === a.category)?.label ?? "Lừa đảo";
  return (
    <Link href={`/check/${a.phone.slice(1)}`} className="flex items-center gap-3 rounded-2xl border border-danger/30 bg-danger/5 p-3 transition active:scale-[.99]">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-danger/15 text-danger"><BadgeAlert className="size-6" /></span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="text-xs text-muted-foreground">Cảnh báo nóng</span>
        <b className="block truncate">{label}: {formatPhone(a.phone)}</b>
      </span>
      <span className="shrink-0 text-xs font-bold text-danger">● {timeAgo(a.last_reported_at ?? a.updated_at)}</span>
    </Link>
  );
}
