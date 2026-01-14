import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0A2540",
          dark: "#051629",
          midnight: "#030F1F",
        },
        cream: {
          DEFAULT: "#F5F5F0",
          light: "#FAFAF8",
          dark: "#2A2A28",
        },
        accent: {
          DEFAULT: '#C9856B',  // Warm terracotta
          light: '#E0A896',
          dark: '#A86B52'
        },
        taupe: {
          DEFAULT: "#8B7355",
          light: "#A89176",
        },
      },
      fontFamily: {
        playfair: ['"Playfair Display"', "serif"],
        inter: ["Inter", "sans-serif"],
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-in',
        slideUp: 'slideUp 0.5s ease-out',
        accentGlow: 'accentGlow 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        "slide-down": "slideDown 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        goldGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(212, 175, 55, 0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        slideDown: {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #0A2540 0%, #051629 100%)",
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
