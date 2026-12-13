"use client";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { submitUnlist } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";

export function UnlistForm() {
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [pending, start] = useTransition();
  return (
    <Card className="max-w-2xl">
      <form className="space-y-4" onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const r = await submitUnlist({ phone, reason });
          if (r.ok) { toast.success(r.message); setPhone(""); setReason(""); } else toast.error(r.error);
        });
      }}>
        <p className="text-sm text-muted-foreground">Số của bạn bị báo cáo nhầm? Gửi yêu cầu, chúng tôi xem xét và phản hồi trong 72 giờ.</p>
        <Input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="Số điện thoại cần gỡ" aria-label="Số điện thoại" required />
        <Textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Lý do (ví dụ: số công ty tôi, dùng để chăm sóc khách hàng)" aria-label="Lý do" required />
        <Button type="submit" className="w-full" disabled={pending}>{pending ? "Đang gửi…" : "Gửi yêu cầu"}</Button>
      </form>
    </Card>
  );
}
