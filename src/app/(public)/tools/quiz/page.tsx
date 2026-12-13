import { Quiz } from "@/components/features/tools/quiz";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Đố vui 3 câu" };

export default function Page() {
  return (
    <>
      <PageHeader title="Đố vui 3 câu" desc="Thử xem bạn có nhận ra chiêu lừa không." />
      <Quiz />
    </>
  );
}
