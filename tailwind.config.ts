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
        ink: {
          950: "#0F2A4A",
          900: "#17395F",
          800: "#24476E",
          700: "#3C5A78",
          600: "#5A7189",
          500: "#5C7086",
        },
        paper: {
          50: "#F9FBFD",
          100: "#F1F5FA",
          200: "#E4EAF2",
          300: "#D3DCE8",
        },
        accent: {
          50: "#FFF4EC",
          100: "#FFE9D6",
          200: "#FFDCC2",
          300: "#FFC9A6",
          400: "#FFA870",
          500: "#FF8F3D",
          600: "#FF7A1A",
          700: "#D45C08",
          800: "#B34A05",
          900: "#8A3904",
        },
        brand: {
          50: "#EAF2FE",
          100: "#D6E6FD",
          200: "#AECFFB",
          300: "#7FB2F9",
          400: "#5499F9",
          500: "#2D7FF9",
          600: "#1A66D6",
          700: "#1551A8",
          800: "#123F82",
          900: "#0F2A4A",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: [
          "var(--font-display)",
          "ui-serif",
          "Georgia",
          "Cambria",
          "serif",
        ],
      },
      boxShadow: {
        soft: "0 18px 60px -30px rgba(15, 42, 74, 0.3)",
        card: "0 2px 0 rgba(15, 42, 74, 0.04), 0 20px 50px -36px rgba(15, 42, 74, 0.38)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.04)" },
        },
      },
      animation: {
        "fade-up": "fade-up 650ms cubic-bezier(0.22, 1, 0.36, 1) both",
        "soft-pulse": "soft-pulse 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
