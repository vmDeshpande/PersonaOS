import type { Config } from "tailwindcss";

export const sharedTailwindConfig = {
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
        muted: "hsl(var(--muted))"
      }
    }
  },
  plugins: []
} satisfies Partial<Config>;
