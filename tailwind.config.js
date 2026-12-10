/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Design tokens from DESIGN.md §2 (M3 design-done).
      colors: {
        brand: {
          primary: '#111111', // primary buttons, active pill, "Me" badge, focus rings
          accent: '#FF4F00',  // ONLY where a human is needed
        },
        surface: {
          page: '#F4F4F3',
          card: '#FFFFFF',
        },
        'text-primary': '#111111',
        'text-muted': '#6F6F6C',
        type: {
          feature: '#4A4A48', // outlined chip + SquareCode icon
          bug: '#111111',     // filled chip + white Bug icon
        },
        due: {
          safe: '#6F6F6C',         // 2+ days out
          warning: '#C23C00',      // due today / tomorrow (text)
          'warning-bg': '#FFE6D9', // due today / tomorrow (badge background)
          overdue: '#FF4F00',      // past due (badge fill; text/icon #111111)
          neutral: '#9A9A98',      // done, overrides date
        },
        // Short aliases kept from the starter.
        feature: '#4A4A48',
        bug: '#111111',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
