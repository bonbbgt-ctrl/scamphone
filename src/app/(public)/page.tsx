"use client";

import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { PhoneSearch } from "@/components/features/check/phone-search";
import { HotAlert } from "@/components/features/home/hot-alert";
import { QuickTools } from "@/components/features/home/quick-tools";
import { RecentReports } from "@/components/features/home/recent-reports";
import { StatsStrip } from "@/components/features/home/stats-strip";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 pb-4">
      <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0b6e5f] via-[#0b7566] to-[#0f8f7b] p-5 text-white shadow-[0_16px_40px_rgba(11,110,95,.2)] sm:p-7 lg:p-9">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 -z-10 size-72 rounded-full bg-white/10 blur-3xl" />
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
          <ShieldCheck className="size-4" /> Cộng đồng cảnh giác lừa đảo
        </div>
        <h1 className="max-w-2xl text-[clamp(1.75rem,4vw,2.65rem)] font-extrabold leading-[1.15] tracking-tight">
          Số lạ vừa gọi? Kiểm tra trước khi nghe máy.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/85 sm:text-base">
          Tra cứu cảnh báo từ cộng đồng, nhận diện rủi ro và chủ động bảo vệ thông tin cá nhân.
        </p>
        <div className="mt-6 max-w-2xl"><PhoneSearch /></div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-white/90">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-2"><Sparkles className="size-3.5" /> Tra cứu miễn phí</span>
          <span className="rounded-full bg-white/10 px-3 py-2">Dữ liệu cộng đồng</span>
          <span className="rounded-full bg-white/10 px-3 py-2">Cập nhật liên tục</span>
        </div>
        <div className="mt-6 border-t border-white/20 pt-4"><StatsStrip /></div>
      </section>

      <HotAlert />

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-3 px-1">
          <div><p className="text-xs font-bold uppercase tracking-wider text-brand">Tiện ích</p><h2 className="text-lg font-extrabold">Công cụ bảo vệ bạn</h2></div>
          <Link href="/tools/protect" className="inline-flex min-h-10 items-center gap-1 text-sm font-bold text-brand">Khám phá <ArrowRight className="size-4" /></Link>
        </div>
        <QuickTools />
      </section>

      <RecentReports />
    </div>
  );
}
