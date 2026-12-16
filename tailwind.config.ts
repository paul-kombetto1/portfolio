import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Dark scale: ink-900 = headings (near white), ink-600 = body, ink-200 = hairlines.
        ink: {
          DEFAULT: "#EEF1F4",
          50: "#0B0D12",
          100: "#12151C",
          200: "#232833",
          300: "#363D4A",
          400: "#7D8696",
          500: "#9AA3B2",
          600: "#B9C0CB",
          700: "#D5DAE1",
          800: "#E6E9EE",
          900: "#F4F6F8",
        },
        paper: "#06070A",
        // Signal palette: cyan (IoT signal) → electric blue, one warm accent for leadership.
        signal: { DEFAULT: "#3DD9C5", soft: "#9BEDE2" },
        blue: {
          DEFAULT: "#4C7DFF",
          50: "#EEF3FF",
          100: "#DCE6FF",
          400: "#7A9EFF",
          500: "#4C7DFF",
          600: "#3563E0",
          700: "#2747A8",
          800: "#1A2F70",
        },
        green: {
          DEFAULT: "#3DD9C5",
          50: "#E9FBF8",
          100: "#C9F4EE",
          400: "#64E2D2",
          500: "#3DD9C5",
          600: "#27B3A2",
        },
        gold: {
          DEFAULT: "#F2B544",
          50: "#FEF7E8",
          100: "#FCE9C1",
          400: "#F5C66C",
          500: "#F2B544",
          600: "#D29522",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        eng: ["var(--font-eng-display)", "var(--font-display)", "sans-serif"],
        serif: ["var(--font-eng-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: { content: "76rem", prose: "42rem" },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        marquee: "marquee 40s linear infinite",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        pulseDot: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(61,217,197,0.55)" },
          "50%": { boxShadow: "0 0 0 6px rgba(61,217,197,0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
