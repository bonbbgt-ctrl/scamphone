"use client";
import { deleteComment, hideComment } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "./confirm-button";
import { useAction } from "./use-action";

export function CommentActions({ id, hidden, canDelete }: { id: string; hidden: boolean; canDelete: boolean }) {
  const { pending, run } = useAction();
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="secondary" disabled={pending} onClick={() => run(() => hideComment(id, !hidden))}>{hidden ? "Hiện lại" : "Ẩn"}</Button>
      {canDelete && <ConfirmButton label="Xoá" disabled={pending} onConfirm={() => run(() => deleteComment(id))} />}
    </div>
  );
}
