import { MessageScanner } from "@/components/features/tools/message-scanner";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Kiểm tra tin nhắn" };

export default function Page() {
  return (
    <>
      <PageHeader title="Kiểm tra tin nhắn" desc="Dán tin nhắn lạ để xem có dấu hiệu lừa đảo không." />
      <MessageScanner />
    </>
  );
}
