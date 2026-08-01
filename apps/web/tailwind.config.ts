import type { Config } from "tailwindcss";
import { sharedTailwindConfig } from "@personaos/config/tailwind";

const config = {
  content: ["./src/**/*.{ts,tsx}", "../../packages/ui/src/**/*.{ts,tsx}"],
  presets: [sharedTailwindConfig],
  theme: {
    extend: {
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem"
      }
    }
  }
} satisfies Config;

export default config;
