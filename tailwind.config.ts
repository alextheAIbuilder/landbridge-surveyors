import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f4f8",
          100: "#d0dce8",
          200: "#a0b9d1",
          300: "#6f96ba",
          400: "#3e73a3",
          500: "#1E293B",
          600: "#1a2535",
          700: "#15202e",
          800: "#111a26",
          900: "#0c141e",
        },
        orange: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#F97316",
          600: "#ea6b08",
          700: "#c2570a",
          800: "#9a4410",
          900: "#7c3610",
        },
      },
      fontFamily: {
        plex: ["IBM Plex Sans", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
