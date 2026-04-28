import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  "#E8EEF7",
          100: "#C9D8EC",
          500: "#1B2D5B",
          700: "#0D1B3E",
          900: "#070E20",
        },
      },
    },
  },
  plugins: [],
};

export default config;
