import { Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";

export const metadata = { title: "Số khẩn cấp" };

const NUMBERS = [
  { n: "113", l: "Công an (cảnh sát)", d: "Khi bị đe doạ, bị lừa đảo đang diễn ra hoặc cần trình báo." },
  { n: "114", l: "Cứu hoả, cứu nạn", d: "Cháy, nổ, tai nạn cần cứu hộ." },
  { n: "115", l: "Cấp cứu y tế", d: "Tình huống nguy hiểm đến tính mạng." },
  { n: "111", l: "Bảo vệ trẻ em", d: "Trẻ em bị xâm hại, bị lừa gạt." },
];

export default function EmergencyPage() {
  return (
    <>
      <PageHeader title="Số khẩn cấp" desc="Nếu đã lỡ chuyển tiền, hãy gọi ngay ngân hàng qua số in trên thẻ để yêu cầu phong toả, rồi trình báo công an." />
      <div className="grid max-w-2xl gap-3">
        {NUMBERS.map((x) => (
          <Card key={x.n} className="flex items-center gap-4">
            <a href={`tel:${x.n}`} aria-label={`Gọi ${x.n}`} className="grid size-14 shrink-0 place-items-center rounded-2xl bg-danger text-white"><Phone className="size-6" /></a>
            <div><b className="block text-2xl">{x.n}</b><span className="font-semibold">{x.l}</span><p className="text-sm text-muted-foreground">{x.d}</p></div>
          </Card>
        ))}
      </div>
    </>
  );
}
