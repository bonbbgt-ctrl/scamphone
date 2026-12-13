import { ShareButton } from "@/components/features/tools/share-button";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";

export const metadata = { title: "Bảo vệ người thân" };

const TIPS = [
  "Dặn ông bà, cha mẹ: cơ quan công an, toà án, ngân hàng không yêu cầu chuyển tiền hay đọc OTP qua điện thoại.",
  "Thống nhất một \"mật khẩu gia đình\" để xác minh khi có người nhờ chuyển tiền gấp.",
  "Nếu nhận cuộc gọi doạ bắt giữ: cúp máy, tự gọi lại số chính thức để xác minh.",
  "Không bấm link lạ trong tin nhắn; mở ứng dụng chính thức của ngân hàng.",
  "Cài ứng dụng CheckSố trên máy người thân và dạy họ tra số trước khi nghe máy.",
];

export default function ProtectPage() {
  return (
    <>
      <PageHeader title="Bảo vệ người thân" desc="Những điều nên nói với người lớn tuổi trong gia đình." />
      <Card className="max-w-2xl space-y-4">
        <ol className="list-decimal space-y-3 pl-5">{TIPS.map((t) => <li key={t}>{t}</li>)}</ol>
        <ShareButton title="CheckSố" text="Tra cứu số điện thoại lừa đảo trước khi nghe máy:" />
      </Card>
    </>
  );
}
