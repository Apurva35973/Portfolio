/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: 'var(--bg)',
        surface: 'var(--surface-solid)',
        violet: {
          glow: 'var(--accent)',
          bright: 'var(--accent-bright)',
        },
        cyan: {
          glow: 'var(--cyan)',
        },
      },
      borderRadius: {
        glass: '1.125rem',
        pill: '9999px',
      },
      boxShadow: {
        glass: '0 20px 50px rgba(0, 0, 0, 0.45)',
        violet: '0 0 36px rgba(139, 92, 246, 0.28)',
      },
    },
  },
  plugins: [],
};
