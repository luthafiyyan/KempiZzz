import tailwind from "tailwindcss";
import forms from "@tailwindcss/forms";
import typography from "@tailwindcss/typography";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base palette - updated for Agile Dashboard inspiration
        "warm-white": "#FAFAF9",
        "deep-charcoal": "#18181B",
        "gray-50": "#F9FAFB",
        "gray-100": "#F3F4F6",
        "gray-200": "#E5E7EB",
        "gray-300": "#D1D5DB",
        "gray-500": "#6B7280",
        "gray-600": "#4B5563",
        "gray-700": "#374151",
        "gray-800": "#1F2937",
        "gray-900": "#111827",
        
        // Primary brand colors - updated blue accent
        "blue-600": "#3B82F6",
        "blue-500": "#60A5FA",
        "blue-100": "#E0F2FE",
        "blue-50": "#EFF8FF",
        
        // Action colors - from Agile dashboard patterns
        "green-400": "#86EF7D",
        "green-500": "#10B981",
        "green-100": "#DCFCE7",
        "orange-500": "#F97316",
        "orange-100": "#FFEDD3",
        "red-500": "#EF4444",
        "red-100": "#FEE2E2",
        
        // Background variants
        "warm-paper": "#F9F9F8", // Original, kept for reference
        "carbon-dark": "#101113", // Original, kept for reference
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [typography, forms],
} satisfies Config;