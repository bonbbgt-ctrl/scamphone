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
    <Link href={`/check/${a.phone.slice(1)}`} className="flex items-center gap-3 rounded-[24px] border border-danger/30 bg-white p-3.5 shadow-[0_7px_20px_rgba(95,39,30,.06)] transition active:scale-[.99] sm:p-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-danger/10 text-danger"><BadgeAlert className="size-6" /></span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-xs text-muted-foreground sm:text-sm">Cảnh báo nóng · Cộng đồng</span>
        <b className="mt-1 block truncate text-sm sm:text-base">{label}: {formatPhone(a.phone)}</b>
      </span>
      <span className="shrink-0 text-xs font-bold text-danger sm:text-sm">● {timeAgo(a.last_reported_at ?? a.updated_at)}</span>
    </Link>
  );
}
