import { Card } from "@/components/ui/card";

export function BarChart({ data, title }: { data: { day: string; n: number }[]; title: string }) {
  const max = Math.max(1, ...data.map((d) => d.n));
  const W = 280, H = 90, gap = 4;
  const bw = (W - gap * (data.length - 1)) / Math.max(1, data.length);
  return (
    <Card>
      <h2 className="mb-3 text-lg font-bold">{title}</h2>
      <svg viewBox={`0 0 ${W} ${H + 16}`} className="w-full" role="img" aria-label={title}>
        {data.map((d, i) => {
          const h = Math.max(2, (d.n / max) * H);
          return (
            <g key={d.day}>
              <rect x={i * (bw + gap)} y={H - h} width={bw} height={h} rx={3} fill="hsl(var(--brand))" opacity={i === data.length - 1 ? 1 : 0.55}>
                <title>{`${d.day}: ${d.n}`}</title>
              </rect>
            </g>
          );
        })}
        <text x="0" y={H + 12} fontSize="8" fill="hsl(var(--muted-foreground))">{data[0]?.day.slice(5)}</text>
        <text x={W} y={H + 12} fontSize="8" textAnchor="end" fill="hsl(var(--muted-foreground))">{data[data.length - 1]?.day.slice(5)}</text>
      </svg>
    </Card>
  );
}
