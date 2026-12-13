"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PrefState { fontScale: number; setFontScale: (v: number) => void }

export const usePrefs = create<PrefState>()(
  persist((set) => ({ fontScale: 1, setFontScale: (v) => set({ fontScale: Math.min(1.5, Math.max(0.9, v)) }) }), {
    name: "checkso-prefs",
  }),
);
