import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        junk: {
          black: "#050505",
          charcoal: "#151515",
          green: "#00ed00",
          light: "#f4f4f4"
        }
      },
      boxShadow: {
        panel: "0 1px 2px rgba(5, 5, 5, 0.08)",
        lift: "0 18px 45px rgba(5, 5, 5, 0.18)"
      },
      animation: {
        rise: "rise 500ms ease-out both"
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
