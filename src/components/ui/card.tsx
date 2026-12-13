import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...p }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-[20px] border border-border/80 bg-surface p-4 shadow-[0_1px_2px_rgba(10,40,35,.04),0_8px_22px_rgba(10,40,35,.045)] sm:p-5", className)} {...p} />;
}
