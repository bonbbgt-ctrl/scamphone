import { SiteBanner } from "@/components/features/home/site-banner";
import { BottomTabbar } from "./bottom-tabbar";
import { SideNav } from "./side-nav";
import { SiteHeader } from "./site-header";

/** Máy tính: thanh bên trái + nội dung rộng. Điện thoại: tab dưới đáy kiểu app. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[1200px]">
      <SideNav className="hidden lg:flex" />
      <div className="min-w-0 flex-1">
        <SiteHeader />
        <SiteBanner />
        <main className="px-4 pb-32 pt-2 lg:px-8 lg:pb-12">{children}</main>
      </div>
      <BottomTabbar className="lg:hidden" />
    </div>
  );
}
