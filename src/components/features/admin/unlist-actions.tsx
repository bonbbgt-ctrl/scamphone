"use client";
import { useState } from "react";
import { resolveUnlist } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAction } from "./use-action";

export function UnlistActions({ id, open }: { id: string; open: boolean }) {
  const { pending, run } = useAction();
  const [text, setText] = useState("");
  if (!open) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Phản hồi gửi người yêu cầu" className="min-w-0 flex-1 basis-60" aria-label="Phản hồi" />
      <Button disabled={pending || text.trim().length < 3} onClick={() => run(() => resolveUnlist(id, "resolved", text.trim()))}>Chấp nhận gỡ</Button>
      <Button variant="secondary" disabled={pending || text.trim().length < 3} onClick={() => run(() => resolveUnlist(id, "denied", text.trim()))}>Từ chối</Button>
    </div>
  );
}
