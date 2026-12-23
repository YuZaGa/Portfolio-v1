import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.mdx",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        "background-light": "var(--background-light)",
        "background-dark": "var(--background-dark)",
        "surface-light": "var(--surface-light)",
        "surface-dark": "var(--surface-dark)",
        "border-light": "var(--border-light)",
        "border-dark": "var(--border-dark)",
        "accent-dark": "var(--accent-dark)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        "border-subtle": "var(--border-subtle)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        grotesk: ["var(--font-sans-alt)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "cursive"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px rgba(251, 191, 36, 0.5)', /* Amber-400 */
        'pixel-light': '4px 4px 0px 0px rgba(0, 0, 0, 0.2)',
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "fade-in-up": "fadeInUp 0.5s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        }
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
  ],
};

export default config;
