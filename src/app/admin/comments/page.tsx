import Link from "next/link";
import { CommentActions } from "@/components/features/admin/comment-actions";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireRole } from "@/lib/auth/guard";
import { timeAgo } from "@/lib/format";
import { formatPhone } from "@/lib/phone/normalize";
import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";
import type { CommentRow } from "@/types/domain";

export const metadata = { title: "Bình luận" };
const FILTERS = [["flagged", "Bị gắn cờ"], ["hidden", "Đã ẩn"], ["all", "Tất cả"]] as const;

export default async function CommentsPage({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  const profile = await requireRole("moderator");
  const sp = await searchParams;
  const f = FILTERS.find(([k]) => k === sp.f)?.[0] ?? "flagged";
  const sb = await createClient();
  let query = sb.from("comments").select("*").order("created_at", { ascending: false }).limit(50);
  if (f === "flagged") query = query.eq("flagged", true).eq("hidden", false);
  if (f === "hidden") query = query.eq("hidden", true);
  const { data } = await query;
  const rows = (data ?? []) as CommentRow[];
  return (
    <div className="space-y-4">
      <PageHeader title="Bình luận" />
      <div className="flex gap-2 overflow-x-auto">{FILTERS.map(([k, l]) => (
        <Link key={k} href={`/admin/comments?f=${k}`} className={cn("inline-flex min-h-11 items-center rounded-full border px-4 font-semibold", k === f && "bg-brand text-brand-foreground")}>{l}</Link>))}</div>
      {rows.length === 0 && <Card className="text-muted-foreground">Không có bình luận nào.</Card>}
      {rows.map((c) => (
        <Card key={c.id} className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/check/${c.phone.slice(1)}`} className="font-bold">{formatPhone(c.phone)}</Link>
            {c.flagged && <Badge tone="warn">Bị gắn cờ</Badge>}
            {c.hidden && <Badge>Đã ẩn</Badge>}
            <span className="ml-auto text-xs text-muted-foreground">{timeAgo(c.created_at)} · {c.likes} hữu ích</span>
          </div>
          <p className="whitespace-pre-line break-words">{c.body}</p>
          <CommentActions id={c.id} hidden={c.hidden} canDelete={profile.role === "super_admin"} />
        </Card>
      ))}
    </div>
  );
}
