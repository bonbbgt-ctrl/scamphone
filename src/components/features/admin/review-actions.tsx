"use client";
import { useState } from "react";
import { deleteReport, reviewReport } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ReportStatus } from "@/types/domain";
import { ConfirmButton } from "./confirm-button";
import { useAction } from "./use-action";

export function ReviewActions({ id, status, canDelete }: { id: string; status: ReportStatus; canDelete: boolean }) {
  const { pending, run } = useAction();
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-2">
      {status !== "approved" && <Button disabled={pending} onClick={() => run(() => reviewReport(id, true))}>Duyệt</Button>}
      {status !== "rejected" && !rejecting && <Button variant="secondary" disabled={pending} onClick={() => setRejecting(true)}>Từ chối</Button>}
      {rejecting && (
        <>
          <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Lý do từ chối" className="w-56" aria-label="Lý do từ chối" />
          <Button variant="danger" disabled={pending || reason.trim().length < 3} onClick={() => run(() => reviewReport(id, false, reason.trim()), () => setRejecting(false))}>Xác nhận từ chối</Button>
          <Button variant="ghost" onClick={() => setRejecting(false)}>Huỷ</Button>
        </>
      )}
      {canDelete && <ConfirmButton label="Xoá" disabled={pending} onConfirm={() => run(() => deleteReport(id))} />}
    </div>
  );
}
