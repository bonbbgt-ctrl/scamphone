import { BulkChecker } from "@/components/features/tools/bulk-checker";
import { PageHeader } from "@/components/layout/page-header";

export const metadata = { title: "Kiểm tra nhiều số" };

export default function Page() {
  return (
    <>
      <PageHeader title="Kiểm tra nhiều số" desc="Dán tối đa 20 số, mỗi dòng một số." />
      <BulkChecker />
    </>
  );
}
