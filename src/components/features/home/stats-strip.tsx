import { getPublicStats } from "@/lib/data";
import { num } from "@/lib/format";

export async function StatsStrip() {
  const s = await getPublicStats();
  const items = [
    { v: s.reported_numbers, l: "Số bị báo cáo" },
    { v: s.lookups_today, l: "Tra hôm nay" },
    { v: s.total_reports, l: "Báo cáo cộng đồng" },
  ];
  return (
    <dl className="grid grid-cols-3 divide-x divide-white/20">
      {items.map((i) => (
        <div key={i.l} className="min-w-0 px-2 first:pl-0 last:pr-0 sm:px-4">
          <dd className="text-[clamp(1.45rem,3.8vw,2.25rem)] font-extrabold leading-tight tabular-nums">{num(i.v)}</dd>
          <dt className="mt-1 text-xs leading-snug text-white/75 sm:text-sm">{i.l}</dt>
        </div>
      ))}
    </dl>
  );
}
