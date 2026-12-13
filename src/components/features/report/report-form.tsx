"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { submitReport } from "@/actions/user";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import type { Category } from "@/types/domain";

const safeName = (n: string) => n.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-60);

export function ReportForm({ categories, userId, defaultPhone = "" }: { categories: Category[]; userId: string | null; defaultPhone?: string }) {
  const [phone, setPhone] = useState(defaultPhone);
  const [category, setCategory] = useState(categories[0]?.key ?? "other");
  const [description, setDescription] = useState("");
  const [lost, setLost] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <Card className="max-w-2xl">
      <form className="space-y-4" onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const paths: string[] = [];
          if (userId && files.length) {
            const sb = createClient();
            for (const f of files.slice(0, 3)) {
              if (f.size > 5 * 1024 * 1024) return void toast.error("Mỗi ảnh tối đa 5MB.");
              const path = `${userId}/${crypto.randomUUID()}-${safeName(f.name)}`;
              const { error } = await sb.storage.from("evidence").upload(path, f);
              if (error) return void toast.error("Không tải được ảnh minh chứng.");
              paths.push(path);
            }
          }
          const r = await submitReport({ phone, category, description, lost_money: lost }, paths);
          if (r.ok) { toast.success(r.message); router.push("/"); } else toast.error(r.error);
        });
      }}>
        <label className="block space-y-1.5"><span className="text-sm font-semibold">Số điện thoại</span>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="0912 345 678" required /></label>
        <label className="block space-y-1.5"><span className="text-sm font-semibold">Loại lừa đảo</span>
          <Select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}</Select></label>
        <label className="block space-y-1.5"><span className="text-sm font-semibold">Mô tả (ít nhất 10 ký tự)</span>
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={1000} required /></label>
        <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-5 accent-[hsl(var(--brand))]" checked={lost} onChange={(e) => setLost(e.target.checked)} /><span>Tôi đã bị mất tiền</span></label>
        {userId ? (
          <label className="block space-y-1.5"><span className="text-sm font-semibold">Ảnh minh chứng (tối đa 3, mỗi ảnh ≤ 5MB)</span>
            <Input type="file" accept="image/*" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, 3))} /></label>
        ) : <p className="text-sm text-muted-foreground">Đăng nhập để đính kèm ảnh minh chứng.</p>}
        <Button type="submit" className="w-full" disabled={pending}>{pending ? "Đang gửi…" : "Gửi báo cáo"}</Button>
      </form>
    </Card>
  );
}
