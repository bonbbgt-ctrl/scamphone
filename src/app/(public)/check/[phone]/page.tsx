import { notFound } from "next/navigation";
import Link from "next/link";
import { CategoryBreakdown } from "@/components/features/check/category-breakdown";
import { CommentForm } from "@/components/features/check/comment-form";
import { CommentList } from "@/components/features/check/comment-list";
import { HistoryTracker } from "@/components/features/check/history-tracker";
import { ResultCard } from "@/components/features/check/result-card";
import { NumberEditor } from "@/components/features/admin/number-editor";
import { Card } from "@/components/ui/card";
import { RANK } from "@/lib/auth/roles";
import { getCurrentProfile } from "@/lib/auth/session";
import { getBreakdown, getCategories, getComments, getPhone, getThresholds, trackLookup } from "@/lib/data";
import { formatPhone, normalizePhone } from "@/lib/phone/normalize";

type Props = { params: Promise<{ phone: string }> };

function parse(raw: string) {
  return normalizePhone("+" + decodeURIComponent(raw).replace(/\D/g, ""));
}

export async function generateMetadata({ params }: Props) {
  const p = parse((await params).phone);
  return { title: p ? `Tra cứu ${formatPhone(p)}` : "Tra cứu số" };
}

export default async function CheckPage({ params }: Props) {
  const phone = parse((await params).phone);
  if (!phone) notFound();

  const [record, comments, breakdown, categories, thresholds, profile] = await Promise.all([
    getPhone(phone), getComments(phone), getBreakdown(phone), getCategories(), getThresholds(), getCurrentProfile(), trackLookup(),
  ]);
  const role = profile?.role;
  const canEdit = !!role && RANK[role] >= RANK.editor;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <HistoryTracker phone={phone} />
      <ResultCard phone={phone} record={record} categories={categories} thresholds={thresholds} />
      <div className="flex flex-wrap gap-2">
        <Link href={`/report?phone=${encodeURIComponent(phone)}`} className="inline-flex min-h-11 items-center rounded-xl bg-danger px-5 font-semibold text-white">Báo cáo số này</Link>
        <Link href="/tools/unlist" className="inline-flex min-h-11 items-center rounded-xl border bg-surface px-5 font-semibold">Số của tôi bị báo cáo nhầm</Link>
      </div>
      {canEdit && (
        <Card className="space-y-2 border-dashed border-brand">
          <h2 className="font-bold">Công cụ quản trị cho số này</h2>
          <NumberEditor key={`${record?.updated_at}`} phone={phone} override={record?.score_override ?? null} pinned={record?.pinned ?? false}
            whitelisted={record?.whitelisted ?? false} canEdit canDelete={role === "super_admin"} />
        </Card>
      )}
      <CategoryBreakdown rows={breakdown} categories={categories} />
      <CommentForm phone={phone} categories={categories} loggedIn={!!profile} />
      <CommentList comments={comments} categories={categories} />
    </div>
  );
}
