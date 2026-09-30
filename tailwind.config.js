/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  theme: {
    extend: {
      colors: {
        /* Core */
        ink: '#111111',
        black: '#111111',
        white: '#FFFFFF',
        snow: '#FAFAFA',
        'warm-white': '#F7F6F3',

        /* Body / text */
        body: '#2C2C2C',
        'near-black': '#212121',
        muted: '#93939F',

        /* SimranShri pink palette */
        teal: '#C84E85',
        'teal-dark': '#8A2F5B',
        'teal-muted': '#FDE4EE',
        'teal-band': '#4A1C33',
        'teal-sage': '#FE8FBA',
        'teal-ring': '#E06AA0',
        emergency: '#A01F4D',

        /* Borders */
        'border-light': '#F2F2F2',
        'border-cool': '#D9D9DD',
        'border-standard': '#E5E7EB',
      },

      fontFamily: {
        display: [
          'var(--font-display)',
          'Georgia',
          'Times New Roman',
          'serif',
        ],

        body: [
          'var(--font-body)',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],

        mono: [
          'var(--font-mono)',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },

      maxWidth: {
        container: '1280px',
      },

      borderRadius: {
        sharp: '4px',
        comfortable: '8px',
        generous: '16px',
        large: '20px',
        card: '22px',
        pill: '9999px',
      },

      boxShadow: {
        soft: '0 10px 40px rgba(0, 0, 0, 0.08)',
        card: '0 4px 24px rgba(0, 0, 0, 0.08)',
      },
    },
  },

  plugins: [],
};