import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { PhoneSearch } from "@/components/features/check/phone-search";
import { HotAlert } from "@/components/features/home/hot-alert";
import { QuickTools } from "@/components/features/home/quick-tools";
import { RecentReports } from "@/components/features/home/recent-reports";
import { StatsStrip } from "@/components/features/home/stats-strip";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-5 pb-4">
      <section className="relative isolate overflow-hidden rounded-[30px] bg-[linear-gradient(115deg,#063f38_0%,#08685b_52%,#168b78_100%)] text-white shadow-[0_22px_48px_rgba(5,76,65,.2)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 -z-10 size-80 rounded-full bg-white/10 blur-3xl" />
        <div className="p-5 sm:p-7 lg:p-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-sm font-semibold">
            <ShieldCheck className="size-4" /> Cộng đồng cảnh giác lừa đảo
          </div>
          <h1 className="max-w-2xl text-[clamp(1.85rem,4.2vw,2.7rem)] font-extrabold leading-[1.16] tracking-tight">
            Số lạ vừa gọi? Kiểm tra trước khi nghe máy.
          </h1>
          <div className="mt-6 max-w-3xl"><PhoneSearch /></div>
        </div>
        <div className="border-t border-white/10 bg-black/10 px-5 py-5 sm:px-7 lg:px-8">
          <StatsStrip />
        </div>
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
