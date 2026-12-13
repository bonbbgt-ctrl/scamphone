import { PageHeader } from "@/components/layout/page-header";
import { ReportForm } from "@/components/features/report/report-form";
import { getCategories } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Báo cáo số lừa đảo" };

export default async function ReportPage({ searchParams }: { searchParams: Promise<{ phone?: string }> }) {
  const { phone } = await searchParams;
  const sb = await createClient();
  const [categories, { data: { user } }] = await Promise.all([getCategories(), sb.auth.getUser()]);
  return (
    <>
      <PageHeader title="Báo cáo số lừa đảo" desc="Báo cáo của bạn giúp người khác tránh bị lừa. Báo cáo được kiểm duyệt trước khi hiển thị." />
      <ReportForm categories={categories} userId={user?.id ?? null} defaultPhone={phone ?? ""} />
    </>
  );
}
