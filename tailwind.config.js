/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'studio-bg': 'var(--studio-bg)',
        'studio-surface': 'var(--studio-surface)',
        'studio-elev': 'var(--studio-surface-elev)',
        'studio-ink': 'var(--studio-ink)',
        'studio-muted': 'var(--studio-ink-muted)',
        'studio-soft': 'var(--studio-ink-soft)',
        'brag-hero': 'var(--hero-bg)',
        'brag-orange': 'var(--hero-bg)',
        'brag-ink': 'var(--hero-ink)',
        'brag-ink-soft': 'var(--hero-ink-soft)',
        'brag-tint': 'var(--hero-tint)',
        'brag-dark': 'var(--dark-bg)',
        'brag-dark-elev': 'var(--dark-bg-elev)',
        'brag-dark-ink': 'var(--dark-ink)',
        'brag-dark-soft': 'var(--dark-ink-soft)',
        'brag-dark-rule': 'var(--dark-rule)',
        'brag-accent': 'var(--dark-accent)',
        'hero-accent': 'var(--hero-accent)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Geist', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        'tighter-brag': '-0.04em',
        'tight-brag': '-0.025em',
      },
      borderRadius: {
        'brag-sm': '8px',
        'brag-md': '16px',
        'brag-lg': '26px',
      }
    },
  },
  plugins: [],
}
