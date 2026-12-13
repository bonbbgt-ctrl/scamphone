import "server-only";
import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth/session";
import { RANK } from "@/lib/auth/roles";
import type { AppRole, Profile } from "@/types/domain";

/** Dùng trong Server Component/trang admin. Quyền thật vẫn do CSDL ép. */
export async function requireRole(min: AppRole): Promise<Profile> {
  const p = await getCurrentProfile();
  if (!p) redirect("/login?next=/admin");
  if (RANK[p.role] < RANK[min]) redirect("/admin");
  return p;
}
