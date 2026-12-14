import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...p }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[18px] border border-border bg-surface p-4 shadow-[0_2px_8px_rgba(15,31,28,.035)] transition-shadow sm:p-5",
        className,
      )}
      {...p}
    />
  );
}
