import { redirect } from "next/navigation";
import { AdminShell } from "@/components/layout/admin-shell";
import { getCurrentProfile } from "@/lib/auth/session";
import { isStaff } from "@/lib/auth/roles";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login?next=/admin");
  if (!isStaff(profile.role)) redirect("/");
  return <AdminShell role={profile.role}>{children}</AdminShell>;
}
