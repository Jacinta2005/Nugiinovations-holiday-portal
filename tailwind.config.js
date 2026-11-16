/** Portal style guide. Loaded from app/globals.css with @config. */
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: "#f4f8fc",
        ink: "#101d49",
        muted: "#5c6a86",
        subtle: "#8b97ad",
        line: "#e4e8f0",
        primary: {
          DEFAULT: "#101d49",
          hover: "#1a2d66",
          deep: "#0a1434",
          soft: "#e7ecf6",
          wash: "#eef3fa",
        },
        hero: "#101d49",
        gold: {
          DEFAULT: "#f5c542",
          hover: "#e3b42b",
        },
        cream: "#fff6d6",
        "cream-ink": "#101d49",
        success: {
          DEFAULT: "#178a56",
          soft: "#e7f7ef",
        },
        warning: {
          DEFAULT: "#9a6b12",
          soft: "#fff6dc",
        },
        danger: {
          DEFAULT: "#d14343",
          soft: "#fdecec",
        },
      },
      fontFamily: {
        sans: ["var(--font-quicksand)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-quicksand)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(16, 29, 73, 0.06)",
      },
      borderRadius: {
        card: "20px",
        control: "12px",
      },
    },
  },
};
