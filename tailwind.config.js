/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
<<<<<<< HEAD
    extend: {},
=======
    extend: {
      colors: {
        coral: "#FF6F61",
        "navy-blue": "#2A3B56",
        "soft-cream": "#FFF7E6",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        rotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        shimmer: "shimmer 2s infinite linear",
        rotate: "rotate 10s infinite linear",
      },
    },
>>>>>>> 2d9c0af6467a7369a773f37de98c028a1c5c137d
  },
  plugins: [],
};
