import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        subtle: 'rgb(var(--subtle) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        'accent-hover': 'rgb(var(--accent-hover) / <alpha-value>)',
        'accent-soft': 'rgb(var(--accent-soft) / <alpha-value>)',
        steel: 'rgb(var(--steel) / <alpha-value>)',
        'steel-deep': 'rgb(var(--steel-deep) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-hindi)', 'sans-serif'],
        sans: ['var(--font-sans)', 'var(--font-hindi)', 'sans-serif'],
        hindi: ['var(--font-hindi)', 'sans-serif'],
      },
      boxShadow: {
        industrial: '0 20px 50px -20px rgba(10, 14, 20, 0.25)',
        glow: '0 10px 30px -10px rgba(232, 97, 26, 0.45)',
      },
      backgroundImage: {
        'blueprint-light':
          'linear-gradient(to right, rgba(24,38,58,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,38,58,0.05) 1px, transparent 1px)',
        'blueprint-dark':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;

