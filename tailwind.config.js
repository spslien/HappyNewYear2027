/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        burgundy: "#681F3D",
        rose: "#D99AA9",
        blush: "#F4DCE3",
        champagne: "#D8B77A",
        cream: "#FFF8F0",
        midnight: "#241522",
        lavender: "#C9B9D9",
        botanical: "#64785B",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        story: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["DM Sans", "Arial", "sans-serif"],
        signature: ["Allura", "cursive"],
      },
      maxWidth: {
        reading: "68ch",
      },
    },
  },
  plugins: [],
};
