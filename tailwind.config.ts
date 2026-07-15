import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4338CA",
        "primary-light": "#818CF8",
        accent: "#FBBF24",
        "bg-main": "#FEFCE8",
        "text-primary": "#1E1B4B",
      },
    },
  },
  plugins: [],
};
export default config;
