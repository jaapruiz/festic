import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        festic: {
          50: "#fff7ed",
          100: "#ffedd5",
          500: "#ff7a3d",
          600: "#f05f22",
          700: "#c94712",
          900: "#7c2d12"
        },
        ink: "#191827",
        mist: "#f6f4fb"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(35, 30, 60, 0.10)"
      }
    }
  },
  plugins: []
};
export default config;
