"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { usePrefs } from "@/store/preferences";

export function Preferences() {
  const { theme, setTheme } = useTheme();
  const { fontScale, setFontScale } = usePrefs();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const opts = [["light", "Sáng"], ["dark", "Tối"], ["system", "Theo máy"]] as const;
  return (
    <Card className="space-y-5">
      <div>
        <h2 className="mb-2 font-bold">Giao diện</h2>
        <div className="grid grid-cols-3 gap-2" role="group">
          {opts.map(([v, l]) => (
            <button key={v} type="button" aria-pressed={mounted && theme === v} onClick={() => setTheme(v)}
              className={cn("min-h-11 rounded-xl border font-semibold", mounted && theme === v && "border-brand bg-brand text-brand-foreground")}>{l}</button>
          ))}
        </div>
      </div>
      <div>
        <h2 className="mb-2 font-bold">Cỡ chữ ({Math.round(fontScale * 100)}%)</h2>
        <input type="range" min={0.9} max={1.5} step={0.05} value={fontScale} aria-label="Cỡ chữ"
          onChange={(e) => setFontScale(parseFloat(e.target.value))} className="h-11 w-full accent-[hsl(var(--brand))]" />
      </div>
    </Card>
  );
}
