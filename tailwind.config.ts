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
        navy:              "#0D0B1F",
        "purple-card":     "#1E1535",
        "purple-mid":      "#2D1B4E",
        pink:              "#E91E8C",
        "pink-light":      "#F048A8",
        "pink-muted":      "#F9E6F3",
        "off-white":       "#F8F7FC",
        "gray-custom-50":  "#F3F2F8",
        "gray-custom-200": "#E2E0EC",
        "gray-custom-400": "#9B97B2",
        "gray-custom-800": "#1E1C2E",
        success:           "#22C55E",
        warning:           "#F59E0B",
      },
      fontFamily: {
        display: ["var(--font-jakarta)", "Plus Jakarta Sans", "sans-serif"],
        body:    ["var(--font-dmsans)",  "DM Sans",           "sans-serif"],
      },
      borderRadius: {
        sm: "6px",
        md: "12px",
        lg: "20px",
        xl: "32px",
      },
      boxShadow: {
        card:  "0 4px 24px rgba(0,0,0,0.08)",
        hover: "0 8px 40px rgba(233,30,140,0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
