import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'surface-dark': 'var(--bg)',
        'cream': 'var(--ink)',
        'gold': 'var(--accent)',
        'error': '#ffb4ab',
        'secondary-fixed': '#62fae3',
        'surface-container-low': 'var(--panel)',
        'on-error': '#690005',
        'error-container': '#93000a',
        'on-secondary-container': '#004d44',
        'on-surface-variant': 'rgba(var(--ink-rgb), 0.62)',
        'on-primary': 'var(--accent-ink)',
        'surface-container-highest': 'rgba(var(--ink-rgb), 0.08)',
        'outline-variant': 'rgba(var(--ink-rgb), 0.16)',
        'secondary-fixed-dim': '#3cddc7',
        'surface-container-lowest': 'var(--panel-solid)',
        'on-primary-fixed': '#001e2c',
        'inverse-on-surface': 'var(--bg)',
        'secondary-container': '#03c6b2',
        'on-secondary': '#003731',
        'tertiary': 'var(--sk-data)',
        'surface': 'var(--bg)',
        'outline': 'rgba(var(--ink-rgb), 0.38)',
        'primary-fixed-dim': '#7bd0ff',
        'on-primary-container': 'var(--accent-ink)',
        'inverse-primary': '#00668a',
        'secondary': 'var(--viz-intern)',
        'surface-container-high': 'rgba(var(--ink-rgb), 0.05)',
        'inverse-surface': 'var(--ink)',
        'primary-container': 'var(--accent)',
        'on-surface': 'var(--ink)',
        'on-primary-fixed-variant': '#004c69',
        'on-secondary-fixed': '#00201c',
        'tertiary-fixed': '#ffddb8',
        'surface-container': 'var(--panel-2)',
        'surface-tint': '#7bd0ff',
        'tertiary-container': '#f1a02b',
        'surface-bright': '#38393b',
        'on-tertiary-container': '#613b00',
        'on-tertiary': '#472a00',
        'on-tertiary-fixed-variant': '#653e00',
        'on-tertiary-fixed': '#2a1700',
        'primary': 'var(--accent)',
        'background': 'var(--bg)',
        'on-secondary-fixed-variant': '#005047',
        'tertiary-fixed-dim': '#ffb960',
        'surface-dim': 'var(--bg)',
        'on-error-container': '#ffdad6',
        'primary-fixed': '#c4e7ff',
        'on-background': 'var(--ink)',
        'surface-variant': 'rgba(var(--ink-rgb), 0.06)',
      },
      // Warm Paper type: General Sans for display/UI/body, Geist Mono for
      // metadata. The stacks live in globals.css (--font-sans / --font-mono);
      // headline/body/label are kept as aliases so existing classes resolve.
      fontFamily: {
        sans: ['var(--font-sans)'],
        headline: ['var(--font-sans)'],
        body: ['var(--font-sans)'],
        label: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      borderRadius: {
        DEFAULT: '0.125rem',
        lg: '0.5rem',
        xl: '0.75rem',
        full: '9999px',
      },
      keyframes: {
        blink: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        typingBounce: {
          '0%,60%,100%': { transform: 'translateY(0)', opacity: '0.4' },
          '30%': { transform: 'translateY(-4px)', opacity: '1' },
        },
      },
      animation: {
        blink: 'blink 0.7s infinite',
        typingBounce: 'typingBounce 1.2s infinite ease-in-out',
      },
    },
  },
  plugins: [],
}

export default config
