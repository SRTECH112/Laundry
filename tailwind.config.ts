import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        skyfoam: {
          50: "#f4fbff",
          100: "#e7f4ff",
          200: "#cfe8ff",
          300: "#a9d6ff",
          400: "#7abfff",
          500: "#4ca7ff",
          600: "#1f87f5",
          700: "#1665c4",
          800: "#114b92",
          900: "#0b3466",
        },
        mist: "#f2f6fa",
        slatewash: "#6b7a96",
        midnight: "#0f1d2f",
      },
      boxShadow: {
        floating: "0 20px 50px rgba(15, 29, 47, 0.08)",
      },
    },
  },
  plugins: [animate],
};

export default config;
