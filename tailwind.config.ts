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
        // Futuristic dark theme
        page: '#0a0e1a',
        card: '#111627',
        'card-hover': '#171d30',
        'navy': {
          DEFAULT: '#00d4ff',
          light: 'rgba(0, 212, 255, 0.1)',
          dark: '#00a3c4',
        },
        'charcoal': '#e2e8f0',
        'muted': '#94a3b8',
        'border-custom': '#1e293b',
        'status-urgent': '#f43f5e',
        'status-pending': '#f59e0b',
        'status-complete': '#10b981',
        'status-inactive': '#475569',
        // Accent colors
        'cyan': {
          DEFAULT: '#00d4ff',
          dim: '#006b80',
          glow: 'rgba(0, 212, 255, 0.15)',
        },
        'violet': {
          DEFAULT: '#a855f7',
          dim: '#581c87',
          glow: 'rgba(168, 85, 247, 0.15)',
        },
        'surface': {
          DEFAULT: '#111627',
          low: '#0c1020',
          high: '#171d30',
          highest: '#1e2540',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        headline: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      borderRadius: {
        'card': '12px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(30, 41, 59, 0.5)',
        'card-hover': '0 4px 20px rgba(0, 0, 0, 0.4), 0 0 30px rgba(0, 212, 255, 0.08)',
        'glow-cyan': '0 0 20px rgba(0, 212, 255, 0.15), 0 0 40px rgba(0, 212, 255, 0.05)',
        'glow-violet': '0 0 20px rgba(168, 85, 247, 0.15), 0 0 40px rgba(168, 85, 247, 0.05)',
        'glow-urgent': '0 0 15px rgba(244, 63, 94, 0.2)',
        'neon': '0 0 5px rgba(0, 212, 255, 0.4), 0 0 20px rgba(0, 212, 255, 0.1)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 20% 80%, rgba(0, 212, 255, 0.06) 0%, transparent 50%), radial-gradient(at 80% 20%, rgba(168, 85, 247, 0.06) 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
};
export default config;
