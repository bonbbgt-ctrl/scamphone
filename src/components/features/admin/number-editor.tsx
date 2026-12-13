"use client";
import { useState } from "react";
import { deleteNumber, saveNumber } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConfirmButton } from "./confirm-button";
import { useAction } from "./use-action";

export function NumberEditor({ phone, override, pinned, whitelisted, canEdit, canDelete }: {
  phone: string; override: number | null; pinned: boolean; whitelisted: boolean; canEdit: boolean; canDelete: boolean;
}) {
  const { pending, run } = useAction();
  const [score, setScore] = useState(override === null ? "" : String(override));
  const [pin, setPin] = useState(pinned);
  const [wl, setWl] = useState(whitelisted);
  if (!canEdit) return <p className="text-sm text-muted-foreground">Bạn chỉ có quyền xem số này.</p>;
  const parsed = score.trim() === "" ? null : Math.max(0, Math.min(100, Math.round(Number(score))));
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input type="number" min={0} max={100} inputMode="numeric" value={score} onChange={(e) => setScore(e.target.value)}
        placeholder="Tự động" className="w-28" aria-label="Điểm rủi ro (để trống = tự động)" />
      <Button variant={pin ? "primary" : "secondary"} aria-pressed={pin} onClick={() => setPin(!pin)}>{pin ? "Đã ghim" : "Ghim"}</Button>
      <Button variant={wl ? "primary" : "secondary"} aria-pressed={wl} onClick={() => setWl(!wl)}>{wl ? "Trong danh sách trắng" : "Danh sách trắng"}</Button>
      <Button disabled={pending || (parsed !== null && Number.isNaN(parsed))} onClick={() => run(() => saveNumber(phone, parsed, pin, wl))}>Lưu</Button>
      {canDelete && <ConfirmButton label="Xoá số" disabled={pending} onConfirm={() => run(() => deleteNumber(phone))} />}
    </div>
  );
}
