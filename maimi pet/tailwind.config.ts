import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050608",
        charcoal: "#111419",
        graphite: "#1b2027",
        cream: "#efe6d5",
        ivory: "#f8f4eb",
        blue: {
          luxe: "#123c78",
          glow: "#2f6fca",
          pale: "#b8d1f2"
        },
        sage: "#9ab8a4"
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "Poppins", "sans-serif"],
        body: ["var(--font-lato)", "Lato", "sans-serif"]
      },
      boxShadow: {
        luxe: "0 24px 80px rgba(18, 60, 120, 0.34)",
        soft: "0 16px 45px rgba(0, 0, 0, 0.28)"
      },
      backgroundImage: {
        "radial-luxe": "radial-gradient(circle at 18% 22%, rgba(47,111,202,0.22), transparent 34%), radial-gradient(circle at 80% 8%, rgba(239,230,213,0.08), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
