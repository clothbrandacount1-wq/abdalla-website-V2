import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#e8eaf2",
          100: "#c5cad9",
          200: "#9ea7bf",
          300: "#7784a5",
          400: "#5a6891",
          500: "#3d4d7d",
          600: "#374675",
          700: "#2f3d6a",
          800: "#273460",
          900: "#1a254d",
          950: "#0f172a",
        },
        gold: {
          50: "#fefce8",
          100: "#fef9c3",
          200: "#fef08a",
          300: "#fde047",
          400: "#facc15",
          500: "#eab308",
          600: "#ca8a04",
          700: "#a16207",
          800: "#854d0e",
          900: "#713f12",
        },
      },
      fontFamily: {
        sans: ["var(--font-tajawal)", "system-ui", "sans-serif"],
        serif: ["var(--font-amiri)", "Georgia", "serif"],
        en: ["var(--font-inter)", "system-ui", "sans-serif"],
        "en-serif": ["var(--font-playfair)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
