import { SiteBanner } from "@/components/features/home/site-banner";
import { BottomTabbar } from "./bottom-tabbar";
import { SideNav } from "./side-nav";
import { SiteHeader } from "./site-header";

/** Desktop: fixed-width navigation rail; mobile: compact app navigation. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[1280px] bg-background">
      <SideNav className="hidden lg:flex" />
      <div className="min-w-0 flex-1">
        <SiteHeader />
        <SiteBanner />
        <main className="mx-auto w-full max-w-[1120px] px-4 pb-32 pt-3 sm:px-6 lg:px-8 lg:pb-12">{children}</main>
      </div>
      <BottomTabbar className="lg:hidden" />
    </div>
  );
}
