"use client";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";
import { scanMessage } from "@/lib/risk/message-scan";
import { riskLevel } from "@/lib/risk/score";

export function MessageScanner() {
  const [text, setText] = useState("");
  const res = useMemo(() => (text.trim().length >= 8 ? scanMessage(text) : null), [text]);
  const level = res ? riskLevel(res.score) : null;
  return (
    <div className="max-w-2xl space-y-4">
      <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Dán nội dung tin nhắn đáng ngờ vào đây…" aria-label="Nội dung tin nhắn" className="min-h-40" />
      <p className="text-xs text-muted-foreground">Nội dung được phân tích ngay trên thiết bị của bạn, không gửi đi đâu.</p>
      {res && (
        <Card className={level === "danger" ? "border-danger/50" : level === "warn" ? "border-warn/50" : "border-safe/50"} role="status">
          <div className="mb-2 flex items-center gap-2 text-lg font-bold">
            {level === "safe" ? <CheckCircle2 className="size-6 text-safe" /> : <AlertTriangle className="size-6 text-danger" />}
            {level === "danger" ? "Rất có thể là lừa đảo" : level === "warn" ? "Có dấu hiệu đáng ngờ" : "Chưa thấy dấu hiệu rõ ràng"} ({res.score}/100)
          </div>
          {res.reasons.length > 0 && <ul className="list-disc space-y-1 pl-5 text-sm">{res.reasons.map((r) => <li key={r}>{r}</li>)}</ul>}
          {level === "safe" && <p className="text-sm">Dù vậy, đừng cung cấp OTP hay chuyển tiền khi chưa xác minh qua kênh chính thức.</p>}
        </Card>
      )}
    </div>
  );
}
