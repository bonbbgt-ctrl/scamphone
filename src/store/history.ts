"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface HistoryItem { phone: string; at: number }
interface HistoryState {
  items: HistoryItem[];
  add: (phone: string) => void;
  clear: () => void;
}

export const useHistory = create<HistoryState>()(
  persist(
    (set) => ({
      items: [],
      add: (phone) =>
        set((s) => ({ items: [{ phone, at: Date.now() }, ...s.items.filter((i) => i.phone !== phone)].slice(0, 50) })),
      clear: () => set({ items: [] }),
    }),
    { name: "checkso-history" },
  ),
);
