"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { formatPhone } from "@/lib/phone/normalize";
import { riskLevel } from "@/lib/risk/score";

interface Row { input: string; phone: string | null; valid: boolean; score: number; reports: number }

export function BulkChecker() {
  const [text, setText] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [pending, start] = useTransition();
  return (
    <div className="max-w-2xl space-y-4">
      <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={"Mỗi dòng một số (tối đa 20)\n0912 345 678\n024 3555 0123"} aria-label="Danh sách số" className="min-h-40" />
      <Button disabled={pending || !text.trim()} onClick={() => start(async () => {
        const phones = text.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean);
        const res = await fetch("/api/check/bulk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phones }) });
        const json = (await res.json()) as { results?: Row[]; error?: string };
        if (!res.ok || !json.results) return void toast.error(json.error ?? "Có lỗi xảy ra");
        setRows(json.results);
      })}>{pending ? "Đang kiểm tra…" : "Kiểm tra tất cả"}</Button>
      {rows.length > 0 && (
        <Card><ul className="divide-y">{rows.map((r, i) => (
          <li key={i} className="flex min-h-14 items-center justify-between gap-3 py-2">
            {r.valid && r.phone ? <Link href={`/check/${r.phone.slice(1)}`} className="font-bold">{formatPhone(r.phone)}</Link> : <span className="text-muted-foreground">{r.input}</span>}
            {r.valid ? <Badge tone={riskLevel(r.score)}>{r.score} · {r.reports} báo cáo</Badge> : <Badge>Không hợp lệ</Badge>}
          </li>))}</ul></Card>
      )}
    </div>
  );
}
