"use client";
import { useState } from "react";
import { saveSetting } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import type { Banner, Thresholds } from "@/types/domain";
import { useAction } from "./use-action";

export function SettingsForm({ thresholds, banner }: { thresholds: Thresholds; banner: Banner }) {
  const { pending, run } = useAction();
  const [danger, setDanger] = useState(String(thresholds.danger));
  const [warn, setWarn] = useState(String(thresholds.warn));
  const [on, setOn] = useState(banner.on);
  const [msg, setMsg] = useState(banner.message);
  const d = Number(danger);
  const wv = Number(warn);
  const valid = Number.isFinite(d) && Number.isFinite(wv) && wv >= 0 && d <= 100 && wv < d;
  return (
    <div className="grid max-w-3xl gap-4">
      <Card className="space-y-3">
        <h2 className="text-lg font-bold">Ngưỡng điểm rủi ro</h2>
        <div className="flex flex-wrap gap-3">
          <label className="space-y-1"><span className="text-sm font-semibold">Nguy hiểm từ</span><Input type="number" className="w-32" value={danger} onChange={(e) => setDanger(e.target.value)} /></label>
          <label className="space-y-1"><span className="text-sm font-semibold">Đáng ngờ từ</span><Input type="number" className="w-32" value={warn} onChange={(e) => setWarn(e.target.value)} /></label>
        </div>
        {!valid && <p className="text-sm text-danger">Ngưỡng “đáng ngờ” phải nhỏ hơn ngưỡng “nguy hiểm” và nằm trong 0–100.</p>}
        <Button disabled={pending || !valid} onClick={() => run(() => saveSetting("risk_thresholds", { danger: d, warn: wv }))}>Lưu ngưỡng</Button>
      </Card>
      <Card className="space-y-3">
        <h2 className="text-lg font-bold">Banner thông báo toàn hệ thống</h2>
        <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5 accent-[hsl(var(--brand))]" checked={on} onChange={(e) => setOn(e.target.checked)} />Hiển thị banner</label>
        <Textarea value={msg} maxLength={300} onChange={(e) => setMsg(e.target.value)} placeholder="Nội dung banner" aria-label="Nội dung banner" />
        <Button disabled={pending} onClick={() => run(() => saveSetting("banner", { on, message: msg.trim() }))}>Lưu banner</Button>
      </Card>
    </div>
  );
}
