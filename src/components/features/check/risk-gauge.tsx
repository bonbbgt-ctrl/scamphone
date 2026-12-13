"use client";
import { animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { RiskLevel } from "@/lib/risk/score";

const COLOR: Record<RiskLevel, string> = { danger: "hsl(var(--danger))", warn: "hsl(var(--warn))", safe: "hsl(var(--safe))" };
const R = 52;
const C = 2 * Math.PI * R;

export function RiskGauge({ score, level }: { score: number; level: RiskLevel }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const ctl = animate(0, score, { duration: 0.9, ease: "easeOut", onUpdate: (v) => setShown(Math.round(v)) });
    return () => ctl.stop();
  }, [score]);
  return (
    <div className="relative size-40 shrink-0" role="img" aria-label={`Điểm rủi ro ${score} trên 100`}>
      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" stroke="hsl(var(--border))" strokeWidth="10" />
        <motion.circle cx="60" cy="60" r={R} fill="none" stroke={COLOR[level]} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - score / 100) }}
          transition={{ duration: 0.9, ease: "easeOut" }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div><div className="text-4xl font-extrabold tabular-nums">{shown}</div><div className="text-xs text-muted-foreground">/ 100</div></div>
      </div>
    </div>
  );
}
