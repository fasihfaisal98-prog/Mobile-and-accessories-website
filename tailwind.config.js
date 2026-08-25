/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1220",
        ink2: "#111A2E",
        paper: "#FFFFFF",
        mist: "#F4F6FB",
        slate: {
          450: "#6B7690",
        },
        glow: {
          DEFAULT: "#FFC93C",
          soft: "#FFE29A",
          deep: "#E8A400",
        },
        spark: {
          DEFAULT: "#7CFF6B",
          deep: "#3DDB4B",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 24px 2px rgba(255,201,60,0.35)",
        card: "0 2px 10px rgba(11,18,32,0.06)",
        cardHover: "0 14px 30px rgba(11,18,32,0.12)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "33%": { transform: "translate(12px,-18px)" },
          "66%": { transform: "translate(-10px,10px)" },
        },
        blink: {
          "0%, 100%": { opacity: 0.25, transform: "scale(0.9)" },
          "50%": { opacity: 1, transform: "scale(1.15)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        drift: "drift 9s ease-in-out infinite",
        blink: "blink 2.4s ease-in-out infinite",
        marquee: "marquee 22s linear infinite",
      },
    },
  },
  plugins: [],
};
