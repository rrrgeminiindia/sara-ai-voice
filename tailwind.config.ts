import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        page: '#FAFAF8',
        card: '#FFFFFF',
        'navy': {
          DEFAULT: '#1E3A5F',
          light: '#EEF2F7',
          dark: '#152A45',
        },
        'charcoal': '#1A1A2E',
        'muted': '#6B7280',
        'border-custom': '#E5E7EB',
        'status-urgent': '#DC2626',
        'status-pending': '#D97706',
        'status-complete': '#059669',
        'status-inactive': '#9CA3AF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'card': '10px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
};
export default config;
