"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { timeAgo } from "@/lib/format";
import { formatPhone } from "@/lib/phone/normalize";
import { useHistory } from "@/store/history";

export function HistoryList() {
  const { items, clear } = useHistory();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  if (items.length === 0) return <Card className="text-muted-foreground">Bạn chưa tra số nào. Lịch sử chỉ lưu trên thiết bị này.</Card>;
  return (
    <div className="space-y-3">
      <Card><ul className="divide-y">{items.map((i) => (
        <li key={i.phone}><Link href={`/check/${i.phone.slice(1)}`} className="flex min-h-14 items-center justify-between gap-3">
          <b>{formatPhone(i.phone)}</b><span className="text-xs text-muted-foreground">{timeAgo(new Date(i.at).toISOString())}</span></Link></li>))}</ul></Card>
      <Button variant="secondary" onClick={clear}>Xoá lịch sử</Button>
    </div>
  );
}
