import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
import plugin from "tailwindcss/plugin";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1400px" } },
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        surface: "hsl(var(--surface) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        muted: { DEFAULT: "hsl(var(--surface-2) / <alpha-value>)", foreground: "hsl(var(--muted-foreground) / <alpha-value>)" },
        brand: { DEFAULT: "hsl(var(--brand) / <alpha-value>)", foreground: "hsl(var(--brand-foreground) / <alpha-value>)" },
        danger: "hsl(var(--danger) / <alpha-value>)",
        warn: "hsl(var(--warn) / <alpha-value>)",
        safe: "hsl(var(--safe) / <alpha-value>)",
      },
      borderRadius: { xl: "1rem", "2xl": "1.5rem" },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      boxShadow: { luxe: "0 20px 50px -20px hsl(168 80% 10% / .35)" },
    },
  },
  plugins: [animate, plugin(({ addVariant }) => addVariant("hov", "@media (hover: hover) { &:hover }"))],
};
export default config;
