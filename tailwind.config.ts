import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        jax: {
          red: '#E63946',
          dark: '#B02A37',
        },
        nino: {
          blue: '#457B9D',
          light: '#A8DADC',
        },
      },
      fontFamily: {
        pixar: ['Fredoka', 'Nunito', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
