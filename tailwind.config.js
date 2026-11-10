/** Portal style guide. Loaded from app/globals.css with @config. */
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: "#f5f6fb",
        ink: "#101928",
        muted: "#667085",
        subtle: "#98a2b3",
        line: "#e6e8f0",
        primary: {
          DEFAULT: "#5754f7",
          hover: "#4642e6",
          deep: "#0f017a",
          soft: "#eeedfe",
          wash: "#f4f3ff",
        },
        hero: "#5346ea",
        gold: "#ffd200",
        cream: "#fbf6e4",
        "cream-ink": "#8a6414",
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
        sans: ["var(--font-lato)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-euclid-circular-a)", "var(--font-lato)", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(16, 25, 40, 0.05)",
      },
      borderRadius: {
        card: "20px",
        control: "12px",
      },
    },
  },
};
