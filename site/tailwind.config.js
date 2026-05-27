/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        kanit: ["Kanit", "sans-serif"],
        sans: [
          "Kanit",
          "Inter",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "DM Mono", "monospace"],
      },
      colors: {
        ink: "#0C0C0C",
        mist: "#D7E2EA",
      },
    },
  },
  plugins: [],
};
