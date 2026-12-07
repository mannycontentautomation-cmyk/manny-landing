import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        raised: 'var(--raised)',
        sunken: 'var(--sunken)',
        ink: { DEFAULT: 'var(--ink)', muted: 'var(--ink-muted)' },
        line: { DEFAULT: 'var(--line)', strong: 'var(--line-strong)' },
        brand: { DEFAULT: 'var(--brand)', hover: 'var(--brand-hover)', tint: 'var(--brand-tint)' },
        sun: 'var(--sun)',
        blush: 'var(--blush)',
        sage: 'var(--sage)',
      },
      fontFamily: {
        sans: ['var(--f-body)', 'sans-serif'],
        display: ['var(--f-display)', 'serif'],
      },
    },
  },
} satisfies Config;
