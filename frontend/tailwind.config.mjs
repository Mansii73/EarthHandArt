import { join } from "path";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    join(__dirname, "src/**/*.{js,jsx,ts,tsx}"),
    join(__dirname, "app/**/*.{js,jsx,ts,tsx}"),
    join(__dirname, "components/**/*.{js,jsx,ts,tsx}"),
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}; 