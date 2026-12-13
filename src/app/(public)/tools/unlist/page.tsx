import { UnlistForm } from "@/components/features/report/unlist-form";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Yêu cầu gỡ số" };

export default function Page() {
  return (
    <>
      <PageHeader title="Yêu cầu gỡ số" desc="Số của bạn bị báo cáo nhầm? Gửi yêu cầu xem xét." />
      <UnlistForm />
    </>
  );
}
