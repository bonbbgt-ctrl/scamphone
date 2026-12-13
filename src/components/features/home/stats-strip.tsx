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
    <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/20 pt-4">
      {items.map((i) => (
        <div key={i.l}>
          <dd className="text-2xl font-extrabold tabular-nums">{num(i.v)}</dd>
          <dt className="text-xs opacity-80">{i.l}</dt>
        </div>
      ))}
    </dl>
  );
}
