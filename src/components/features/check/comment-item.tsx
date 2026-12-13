"use client";
import { Flag, ThumbsUp } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { flagComment, toggleLike } from "@/actions/user";
import { Badge } from "@/components/ui/badge";
import { timeAgo } from "@/lib/format";
import type { PublicComment } from "@/types/domain";

export function CommentItem({ comment, categoryLabel }: { comment: PublicComment; categoryLabel: string | null }) {
  const [likes, setLikes] = useState(comment.likes);
  const [pending, start] = useTransition();
  return (
    <li className="space-y-2 py-4">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-brand/15 font-bold text-brand">{comment.author_mask.charAt(0)}</span>
        <div className="min-w-0 flex-1 leading-tight">
          <b>{comment.author_mask}</b>
          <div className="text-xs text-muted-foreground">{timeAgo(comment.created_at)}</div>
        </div>
        <button type="button" aria-label="Báo cáo bình luận này" className="grid size-11 place-items-center rounded-xl text-muted-foreground"
          onClick={() => start(async () => { const r = await flagComment(comment.id); if (r.ok) toast.success(r.message); else toast.error(r.error); })}>
          <Flag className="size-4" />
        </button>
      </div>
      {categoryLabel && <Badge tone="danger">{categoryLabel}</Badge>}
      <p className="whitespace-pre-line break-words">{comment.body}</p>
      <button type="button" disabled={pending}
        onClick={() => start(async () => { const r = await toggleLike(comment.id); if (r.ok && r.likes !== undefined) setLikes(r.likes); else if (!r.ok) toast.error(r.error); })}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition active:scale-95">
        <ThumbsUp className="size-4" />Hữu ích <b>{likes}</b>
      </button>
    </li>
  );
}
