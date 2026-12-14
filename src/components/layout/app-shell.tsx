import { SiteBanner } from "@/components/features/home/site-banner";
import { BottomTabbar } from "./bottom-tabbar";
import { SideNav } from "./side-nav";
import { SiteHeader } from "./site-header";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-[1440px]">
        <SideNav className="sticky top-[72px] hidden h-[calc(100dvh-72px)] w-[248px] shrink-0 flex-col border-r-0 border-border/70 px-4 py-5 lg:flex" />
        <div className="min-w-0 flex-1">
          <SiteBanner />
          <main className="mx-auto w-full max-w-[1120px] px-4 pb-32 pt-5 sm:px-6 lg:px-8 lg:pb-12">{children}</main>
        </div>
      </div>
      <BottomTabbar className="lg:hidden" />
    </div>
  );
}
