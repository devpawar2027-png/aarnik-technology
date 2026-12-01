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
        brand: {
          blue: {
            DEFAULT: "#0B3D91", // Royal Blue
            light: "#EFF6FF",   // Light Blue section bg
            medium: "#2563EB",  // Medium Blue links & hover
            dark: "#082965",    // Deeper shade
            navy: "#0F172A",    // Dark Navy for footer & dark sections
          },
          red: {
            DEFAULT: "#EF4444", // Accent Red CTA buttons & highlights
            light: "#FEE2E2",   // Light Red highlight bg
            bright: "#DC2626",  // Bright Red important actions
            dark: "#B91C1C",    // Deep Red
          },
          gray: {
            light: "#F1F5F9",  // Cards & borders
            text: "#64748B",   // Secondary text
            dark: "#334155",   // Dark text
          }
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"],
      },
      boxShadow: {
        'brand': '0 10px 30px -10px rgba(11, 61, 145, 0.15)',
        'brand-hover': '0 20px 35px -10px rgba(11, 61, 145, 0.25)',
        'brand-red': '0 10px 25px -5px rgba(239, 68, 68, 0.3)',
      }
    },
  },
  plugins: [],
};
export default config;

