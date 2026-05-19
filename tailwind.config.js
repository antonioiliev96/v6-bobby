import { theme } from './tokens/partake-tokens.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: theme.extend,
  },
  plugins: [],
};
