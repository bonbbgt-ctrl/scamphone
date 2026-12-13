import { HistoryList } from "@/components/features/account/history-list";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Lịch sử tra cứu" };

export default function HistoryPage() {
  return (
    <>
      <PageHeader title="Lịch sử tra cứu" desc="Chỉ lưu trên thiết bị của bạn, không gửi lên máy chủ." />
      <HistoryList />
    </>
  );
}
