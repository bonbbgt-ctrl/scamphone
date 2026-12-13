import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const tones = {
  safe: "bg-safe/15 text-safe",
  warn: "bg-warn/15 text-warn",
  danger: "bg-danger/15 text-danger",
  neutral: "bg-muted text-muted-foreground",
  brand: "bg-brand/15 text-brand",
};
export function Badge({ tone = "neutral", className, ...p }: HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof tones }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold", tones[tone], className)} {...p} />;
}
