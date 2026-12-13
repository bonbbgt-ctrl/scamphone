import { Card } from "@/components/ui/card";
import type { Category } from "@/types/domain";

export function CategoryBreakdown({ rows, categories }: { rows: { category: string; n: number }[]; categories: Category[] }) {
  const total = rows.reduce((s, r) => s + r.n, 0);
  if (total === 0) return null;
  return (
    <Card>
      <h2 className="mb-3 text-lg font-bold">Loại lừa đảo được báo cáo</h2>
      <ul className="space-y-3">
        {rows.map((r) => {
          const pct = Math.round((r.n / total) * 100);
          return (
            <li key={r.category}>
              <div className="mb-1 flex justify-between text-sm font-semibold">
                <span>{categories.find((c) => c.key === r.category)?.label ?? r.category}</span><span>{pct}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted" role="presentation">
                <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
