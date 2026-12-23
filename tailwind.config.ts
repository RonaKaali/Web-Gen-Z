import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: { primary: "#0e3d43", "primary-dark": "#0a2a2e", accent: "#F59E0B", muda: "#ffd98a" },
      fontFamily: { heading: ["var(--font-judul)", "Georgia", "sans-serif"], body: ["var(--font-isi)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
