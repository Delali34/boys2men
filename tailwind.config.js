/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Men Evolving Network brand palette (sampled from the logo artwork)
        brand: {
          blue: "#0054A6",
          "blue-dark": "#00468B",
          navy: "#061E3B",
          orange: "#F7941D",
        },
        ink: "#0B1B33",
        muted: "#55657B",
        surface: "#F5F6F8",
        line: "#E2E6EC",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1240px",
      },
    },
  },
  plugins: [],
};
