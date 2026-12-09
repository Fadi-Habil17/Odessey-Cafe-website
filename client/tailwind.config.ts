import type { Config } from "tailwindcss";

const palette = {
  aegean: {
    50: "#f4f0eb",
    100: "#e8ddcc",
    200: "#d5c2a8",
    300: "#c2a785",
    400: "#ab8965",
    500: "#916d4c",
    600: "#754e2e",
    700: "#60402a",
    800: "#4c3526",
    900: "#3e2a1d",
  },
  marble: {
    50: "#faf7f1",
    100: "#f5f0e8",
    200: "#eee5d8",
    300: "#e8ddcc",
  },
  gold: {
    50: "#fbf6ed",
    100: "#f2e4ce",
    200: "#e7cfaa",
    300: "#dab383",
    400: "#c99a61",
    500: "#b78048",
  },
  wine: {
    50: "#f8efed",
    100: "#f0ded9",
    200: "#e2bdb3",
    300: "#cf9788",
    400: "#b87565",
    500: "#a45e51",
    600: "#8f4b43",
    700: "#753e39",
    800: "#603531",
    900: "#4d2c29",
  },
  olive: {
    50: "#f2f5ee",
    100: "#e4eadc",
    200: "#cbd8be",
    300: "#adbf9a",
    400: "#8ca273",
    500: "#728957",
    600: "#5b7045",
    700: "#48593a",
    800: "#3b4931",
    900: "#303c29",
  },
};

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: palette,
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope"', '"Cairo"', "sans-serif"],
        cairo: ['"Cairo"', '"Tajawal"', "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 40px -24px rgba(62, 42, 29, 0.28)",
        elevated: "0 24px 60px -28px rgba(62, 42, 29, 0.42)",
      },
      backgroundImage: {
        "greek-key":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='10' viewBox='0 0 48 10'%3E%3Cpath d='M0 0h10v10H0V0zm10 0h10v10H10V0zm10 0h10v10h-10V0zm10 0h10v10h-10V0' fill='none' stroke='%23DAB383' stroke-width='1.1'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
} satisfies Config;
