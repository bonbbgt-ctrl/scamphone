"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { addComment } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, Textarea } from "@/components/ui/input";
import type { Category } from "@/types/domain";

export function CommentForm({ phone, categories, loggedIn }: { phone: string; categories: Category[]; loggedIn: boolean }) {
  const [body, setBody] = useState("");
  const [category, setCategory] = useState(categories[0]?.key ?? "other");
  const [pending, start] = useTransition();
  const router = useRouter();

  if (!loggedIn)
    return (
      <Card className="text-center">
        <p className="mb-3">Đăng nhập để chia sẻ trải nghiệm của bạn về số này.</p>
        <Link href={`/login?next=/check/${phone.slice(1)}`} className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 font-semibold text-brand-foreground">Đăng nhập</Link>
      </Card>
    );
  return (
    <Card>
      <form className="space-y-3" onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const r = await addComment({ phone, body, category });
          if (r.ok) { toast.success(r.message); setBody(""); router.refresh(); } else toast.error(r.error);
        });
      }}>
        <h2 className="text-lg font-bold">Chia sẻ trải nghiệm</h2>
        <Select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Loại lừa đảo">
          {categories.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
        </Select>
        <Textarea value={body} maxLength={500} onChange={(e) => setBody(e.target.value)} placeholder="Họ đã nói gì, yêu cầu gì? (không đăng số tài khoản, CCCD, OTP)" aria-label="Nội dung bình luận" />
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{body.length}/500</span>
          <Button type="submit" disabled={pending || body.trim().length < 3}>{pending ? "Đang gửi…" : "Đăng bình luận"}</Button>
        </div>
      </form>
    </Card>
  );
}
