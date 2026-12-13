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
  const chip = "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 text-sm font-semibold transition active:scale-95";
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); go(value); }} role="search"
        className="flex items-center gap-2 rounded-2xl bg-white p-1.5 text-neutral-900">
        <span className="pl-3 text-neutral-500">+84</span>
        <input value={value} onChange={(e) => setValue(e.target.value)} inputMode="tel" autoComplete="off"
          placeholder="Nhập số cần tra" aria-label="Số điện thoại cần tra"
          className="min-h-12 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-neutral-400" />
        <button className="flex min-h-12 items-center gap-2 rounded-xl bg-neutral-950 px-5 font-bold text-white transition active:scale-95">
          <Search className="size-5" /><span className="hidden sm:inline">Kiểm tra</span><span className="sm:hidden">Tra</span>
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
