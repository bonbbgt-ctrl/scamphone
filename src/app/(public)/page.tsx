import { PhoneSearch } from "@/components/features/check/phone-search";
import { HotAlert } from "@/components/features/home/hot-alert";
import { QuickTools } from "@/components/features/home/quick-tools";
import { RecentReports } from "@/components/features/home/recent-reports";
import { StatsStrip } from "@/components/features/home/stats-strip";

export default function HomePage() {
  return (
    <div className="space-y-5">
      <section className="rounded-3xl bg-gradient-to-br from-[hsl(168_88%_17%)] to-brand p-5 text-brand-foreground shadow-luxe lg:p-8">
        <h1 className="mb-5 max-w-xl text-3xl font-extrabold leading-tight lg:text-4xl">Số lạ vừa gọi? Kiểm tra trước khi nghe máy.</h1>
        <div className="max-w-2xl"><PhoneSearch /></div>
        <StatsStrip />
      </section>
      <HotAlert />
      <QuickTools />
      <RecentReports />
    </div>
  );
}
