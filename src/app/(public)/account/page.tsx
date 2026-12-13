import Link from "next/link";
import { signOut } from "@/actions/user";
import { Preferences } from "@/components/features/account/preferences";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { isStaff } from "@/lib/auth/roles";
import { getCurrentProfile } from "@/lib/auth/session";

export const metadata = { title: "Tài khoản" };

export default async function AccountPage() {
  const profile = await getCurrentProfile();
  return (
    <div className="max-w-xl space-y-4">
      <PageHeader title="Tài khoản" />
      <Card className="space-y-3">
        {profile ? (
          <>
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-brand text-lg font-bold text-brand-foreground">{(profile.display_name ?? "?").charAt(0).toUpperCase()}</span>
              <div><b className="block">{profile.display_name ?? "Người dùng"}</b><span className="text-sm text-muted-foreground">Vai trò: {profile.role}</span></div>
            </div>
            {isStaff(profile.role) && <Link href="/admin" className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 font-semibold text-brand-foreground">Vào trang quản trị</Link>}
            <form action={signOut}><Button variant="secondary" type="submit">Đăng xuất</Button></form>
          </>
        ) : (
          <>
            <p>Đăng nhập để bình luận, gửi yêu cầu gỡ số và đính kèm minh chứng.</p>
            <div className="flex gap-2">
              <Link href="/login" className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 font-semibold text-brand-foreground">Đăng nhập</Link>
              <Link href="/register" className="inline-flex min-h-11 items-center rounded-xl border px-5 font-semibold">Đăng ký</Link>
            </div>
          </>
        )}
      </Card>
      <Preferences />
    </div>
  );
}
