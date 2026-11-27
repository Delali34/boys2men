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
          "blue-soft": "#EAF1FA",
          navy: "#061E3B",
          orange: "#F7941D",
          "orange-dark": "#E07F0A",
          "orange-soft": "#FEF3E6",
        },
        ink: "#0B1B33",
        muted: "#5B6B82",
        surface: "#F4F7FB",
        line: "#E3E9F2",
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
