// novussuite-design — shared Tailwind preset for the NovusSuite design system.
// Consume in each product's tailwind.config.js:
//
//   module.exports = {
//     presets: [require('novussuite-design/tailwind-preset')],
//     content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
//   };
//
// Accent colors read CSS variables (see tokens.css) so per-workspace / white-label
// theming works at runtime. Steel + status are static here. Tune values deliberately —
// this file and design-thesis.md must agree.

/** Accent reads runtime CSS vars; <alpha-value> keeps Tailwind opacity utilities working. */
const accent = {
  DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
  hover: 'rgb(var(--accent-hover) / <alpha-value>)',
  muted: 'rgb(var(--accent) / 0.14)',
  contrast: 'rgb(var(--accent-contrast) / <alpha-value>)',
};

/** Cool gunmetal — the constant structural ramp. */
const steel = {
  50: '#F1F4F7',
  100: '#DDE3E9',
  200: '#C0C8D1',
  300: '#9AA5B1',
  400: '#76828F',
  500: '#55626F',
  600: '#3B4756',
  700: '#2A3441',
  750: '#202935',
  800: '#1A212B',
  850: '#141A22',
  900: '#0F141B',
  950: '#0A0E13',
};

/** Work-order semantics — a considered set, never a rainbow. */
const status = {
  open: '#E0922A',
  progress: '#3E8FD6',
  done: '#1D9E75',
};

module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent,
        steel,
        status,
        danger: '#E24B4A',
        warning: '#EF9F27',
        success: '#1D9E75',
        info: '#3E8FD6',
      },
      fontFamily: {
        // Load these via @fontsource or a <link>; see README / app entry.
        display: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      // Tighter, machined corners.
      borderRadius: {
        sm: '3px',
        DEFAULT: '5px',
        md: '5px',
        lg: '7px',
        xl: '10px',
      },
      // Mechanical: fast settle, no overshoot.
      transitionTimingFunction: {
        mechanical: 'cubic-bezier(0.2, 0, 0, 1)',
        'mechanical-in': 'cubic-bezier(0.4, 0, 1, 1)',
      },
      transitionDuration: {
        instant: '90ms',
        fast: '150ms',
        base: '200ms',
      },
      ringColor: {
        DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
      },
    },
  },
  plugins: [],
};