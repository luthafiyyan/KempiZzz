import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EFEBE2',
        surface: '#F8F6F0',
        ink: '#17150F',
        muted: '#5E5A4F',
        'line-soft': '#D5CFC0',
        'head-bg': '#E9E4D8',
        'bar-neutral': '#BDB6A5',
        accent: '#FF5A2B',
        'accent-text': '#C2310D',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
