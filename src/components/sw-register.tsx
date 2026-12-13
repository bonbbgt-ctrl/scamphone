"use client";
import { useEffect } from "react";
import { usePrefs } from "@/store/preferences";

/** Đăng ký service worker (chỉ bản production) và áp cỡ chữ đã lưu. */
export function SwRegister() {
  const fontScale = usePrefs((s) => s.fontScale);
  useEffect(() => {
    document.documentElement.style.setProperty("--fs", String(fontScale));
  }, [fontScale]);
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);
  return null;
}
