"use client";
import { setRole } from "@/actions/admin";
import { Select } from "@/components/ui/input";
import type { AppRole } from "@/types/domain";
import { useAction } from "./use-action";

const OPTIONS: [AppRole, string][] = [["user", "Người dùng"], ["moderator", "Kiểm duyệt"], ["editor", "Biên tập"], ["super_admin", "Quản trị tối cao"]];

export function RoleSelect({ userId, role, disabled }: { userId: string; role: AppRole; disabled: boolean }) {
  const { pending, run } = useAction();
  return (
    <Select defaultValue={role} disabled={disabled || pending} aria-label="Vai trò" className="w-48"
      onChange={(e) => run(() => setRole(userId, e.target.value as AppRole))}>
      {OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </Select>
  );
}
