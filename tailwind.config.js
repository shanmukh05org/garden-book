/** @type {import('tailwindcss').Config} */

const cubicInOut = "cubic-bezier(0.66, 0.00, 0.34, 1.00)";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    fontFamily: {
      haffer: ["Haffer", "sans-serif"],
    },
    fontWeight: {
      thin: 100,
      light: 300,
      regular: 430,
      medium: 570,
      semibold: 670,
      bold: 790,
      heavy: 900,
      black: 1000,
    },
    extend: {
      keyframes: {
        "scale-in": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "scale-out": {
          "0%": { transform: "scale(1)", opacity: "1" },
          "100%": { transform: "scale(0.9)", opacity: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-out": {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        shine: {
          "0%": { transform: "translateX(-100%) skewX(30deg)", opacity: 1 },
          "100%": { left: "100%", transform: "skewX(30deg)", opacity: 1 },
        },
      },
      colors: {
        button: {
          primary: "#FC79C1",
          secondary: "#473C75",
          ternary: "#FFC4E4",
          disabled: {
            bg: "#EFECFD",
            text: "#908AAD",
          },
        },
        "dark-grey": "#473C75",
        rose: "#FC79C1",
      },
      screens: {
        xs: "360px",
        sm: "600px",
        md: "900px",
        lg: "1200px",
        xl: "1440px",
      },
      animation: {
        "scale-in": "scale-in 0.2s ease-out",
        "scale-out": "scale-out 0.2s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
        "fade-out": "overlay-out 0.2s ease-out",
        shine: `shine 1s ${cubicInOut}`,
      },
    },
  },
  plugins: [],
  prefix: "gf-",
};
