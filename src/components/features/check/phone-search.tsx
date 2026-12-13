"use client";
import { ClipboardPaste, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { normalizePhone } from "@/lib/phone/normalize";
import { useHistory } from "@/store/history";

const SAMPLES = ["0912 345 678", "024 3555 0123"];

export function PhoneSearch({ defaultValue = "" }: { defaultValue?: string }) {
  const [value, setValue] = useState(defaultValue);
  const router = useRouter();
  const add = useHistory((s) => s.add);

  function go(raw: string) {
    const phone = normalizePhone(raw);
    if (!phone) return toast.error("Số điện thoại không hợp lệ");
    add(phone);
    router.push(`/check/${phone.slice(1)}`);
  }
  async function paste() {
    try {
      const t = await navigator.clipboard.readText();
      setValue(t);
      go(t);
    } catch {
      toast.error("Không đọc được bộ nhớ tạm. Hãy dán thủ công.");
    }
  }
  const chip = "inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-bold text-white transition active:scale-95 sm:text-base";
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); go(value); }} role="search"
        className="flex min-h-[68px] items-center gap-1.5 rounded-[25px] border-[5px] border-white/15 bg-white p-1.5 text-neutral-900 shadow-sm sm:min-h-[78px]">
        <span className="border-r border-neutral-200 px-2 text-base text-neutral-500 sm:px-3 sm:text-lg">+84</span>
        <input value={value} onChange={(e) => setValue(e.target.value)} inputMode="tel" autoComplete="off"
          placeholder="Nhập số cần tra" aria-label="Số điện thoại cần tra"
          className="min-h-12 min-w-0 flex-1 bg-transparent px-1 text-base outline-none placeholder:text-neutral-500 sm:text-lg" />
        <button className="flex min-h-12 shrink-0 items-center gap-2 rounded-[19px] bg-[#071f1b] px-4 font-bold text-white transition active:scale-95 sm:min-h-14 sm:px-7">
          <Search className="size-5" /><span>Kiểm tra</span>
        </button>
      </form>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        <button type="button" onClick={paste} className={chip}><ClipboardPaste className="size-4" />Dán số</button>
        {SAMPLES.map((s) => (
          <button key={s} type="button" onClick={() => go(s)} className={chip}><Sparkles className="size-4" />{s}</button>
        ))}
      </div>
    </div>
  );
}
