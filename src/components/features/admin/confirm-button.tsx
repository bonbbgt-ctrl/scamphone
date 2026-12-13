"use client";
import { useEffect, useState } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";

/** Nút nguy hiểm cần bấm 2 lần (không dùng confirm() của trình duyệt). */
export function ConfirmButton({ label, onConfirm, ...rest }: Omit<ButtonProps, "onClick"> & { label: string; onConfirm: () => void }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = setTimeout(() => setArmed(false), 3000);
    return () => clearTimeout(t);
  }, [armed]);
  return (
    <Button variant={armed ? "danger" : "secondary"} {...rest}
      className={armed ? rest.className : `text-danger ${rest.className ?? ""}`}
      onClick={() => { if (armed) { setArmed(false); onConfirm(); } else setArmed(true); }}>
      {armed ? "Bấm lại để xác nhận" : label}
    </Button>
  );
}
