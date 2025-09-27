import type { Config } from 'tailwindcss';

/**
 * Tailwind configuration tailored for a dark‑first news/data application.  
 * Uses CSS variables defined in tokens.css for theming.  
 * Dark mode is controlled by a `class` on the html element (`dark`), which
 * allows automatic switching at runtime without recompiling styles.
 */
const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // semantic aliases mapping to CSS variables declared in tokens.css
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        overlay: 'var(--overlay)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        brand: 'var(--brand)',
        'brand-strong': 'var(--brand-strong)',
        'brand-on-dark': 'var(--brand-on-dark)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
        positive: 'var(--positive)',
        negative: 'var(--negative)',
        'negative-on-dark': 'var(--negative-on-dark)',
        accent: {
          ink: 'var(--accent-ink)',
          1: 'var(--accent-1)',
          2: 'var(--accent-2)',
          3: 'var(--accent-3)',
          tile: 'var(--tile-rest)',
          lime: 'var(--lime)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Menlo', 'monospace']
      }
    }
  },
  plugins: []
};

export default config;