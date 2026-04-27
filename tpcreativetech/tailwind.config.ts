import defaultTheme from 'tailwindcss/defaultTheme';
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Use the CSS variable provided by next/font/google (set in app/layout.tsx)
        sans: ['var(--font-montserrat)', ...defaultTheme.fontFamily.sans as string[]],
      },
    },
  },
  plugins: [],
};

export default config;
