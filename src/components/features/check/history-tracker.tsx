"use client";
import { useEffect } from "react";
import { useHistory } from "@/store/history";

export function HistoryTracker({ phone }: { phone: string }) {
  const add = useHistory((s) => s.add);
  useEffect(() => add(phone), [add, phone]);
  return null;
}
