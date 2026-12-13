import { Info } from "lucide-react";
import { getBanner } from "@/lib/data";

export async function SiteBanner() {
  const b = await getBanner();
  if (!b.on || !b.message.trim()) return null;
  return (
    <div role="status" className="mx-4 mb-2 flex items-start gap-2 rounded-xl bg-warn/15 p-3 text-sm font-semibold text-warn lg:mx-8">
      <Info className="mt-0.5 size-5 shrink-0" />{b.message}
    </div>
  );
}
