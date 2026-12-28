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
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Intly Lagoon tokens (CSS variables switch between day and bedtime).
        lg: {
          bg: "var(--l-bg)",
          surface: "var(--l-surface)",
          raised: "var(--l-raised)",
          ink: "var(--l-ink)",
          muted: "var(--l-muted)",
          line: "var(--l-line)",
          primary: "var(--l-primary)",
          "on-primary": "var(--l-on-primary)",
          link: "var(--l-link)",
          star: "var(--l-star)",
        },
        // Illustration tints, the same in both modes.
        tint: {
          butter: "#F2C94C",
          sky: "#8DB8D9",
          sage: "#8FB39A",
          coral: "#F08A6C",
          lilac: "#E8C7E0",
          sea: "#A7D3D6",
          jungle: "#B9D48C",
        },
        bedtime: {
          DEFAULT: "#0E1424",
          surface: "#162038",
          raised: "#1E2A47",
          ink: "#EEF2FA",
          muted: "#9AA6C0",
          primary: "#7D9BFF",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
