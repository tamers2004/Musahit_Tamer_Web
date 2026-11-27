/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1220",
          soft: "#111827",
          muted: "#64748B",
          faint: "#94A3B8",
        },
        brand: {
          50: "#EEF4FF",
          100: "#DCE8FF",
          200: "#BBD3FF",
          300: "#8FB6FF",
          400: "#5C93FF",
          500: "#2563EB",
          600: "#1D4ED8",
          700: "#1E40AF",
          800: "#173B8F",
          900: "#0F2A66",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          soft: "#F7F9FC",
          blue: "#EEF4FF",
        },
        line: {
          DEFAULT: "#E5EAF2",
          strong: "#D6DEEA",
        },
      },
      fontFamily: {
        sans: ["Assistant Variable", "Assistant", "system-ui", "sans-serif"],
        display: ["Heebo Variable", "Heebo", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.12)",
        card: "0 1px 0 rgba(15, 23, 42, 0.03), 0 18px 50px -28px rgba(23, 59, 143, 0.28)",
        float: "0 30px 80px -40px rgba(23, 59, 143, 0.45)",
        glow: "0 0 0 1px rgba(37, 99, 235, 0.12), 0 24px 60px -30px rgba(37, 99, 235, 0.55)",
      },
    },
  },
  plugins: [],
};
