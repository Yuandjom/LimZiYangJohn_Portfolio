import type { Config } from "tailwindcss";

// Colours come from CSS variables in app/globals.css so light and dark share one set of names.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config = {
  darkMode: ["class"],
  content: [
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        paper: token("paper"),
        panel: token("panel"),
        card: token("card"),
        line: token("line"),
        ink: token("ink"),
        muted: token("muted"),
        accent: token("accent"),
        "accent-soft": token("accent-soft"),
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
