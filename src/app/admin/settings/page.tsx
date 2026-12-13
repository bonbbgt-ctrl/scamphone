import { SettingsForm } from "@/components/features/admin/settings-form";
import { PageHeader } from "@/components/layout/page-header";
import { requireRole } from "@/lib/auth/guard";
import { getBanner, getThresholds } from "@/lib/data";

export const metadata = { title: "Cấu hình" };

export default async function SettingsPage() {
  await requireRole("super_admin");
  const [thresholds, banner] = await Promise.all([getThresholds(), getBanner()]);
  return (
    <div className="space-y-4">
      <PageHeader title="Cấu hình" desc="Thay đổi áp dụng ngay cho toàn bộ người dùng." />
      <SettingsForm thresholds={thresholds} banner={banner} />
    </div>
  );
}
