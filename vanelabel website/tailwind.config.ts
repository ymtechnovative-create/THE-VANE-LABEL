import type { Config } from 'tailwindcss'
 
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Vane Label Brand Palette
        vane: {
          cream:    '#fdf8f0',
          sand:     '#f5e6cc',
          champagne:'#e8d5a3',
          gold:     '#c9a84c',
          'gold-dark': '#a07830',
          kraft:    '#c8a87a',
          brown:    '#4a2209',
          'brown-mid': '#6b3310',
          'brown-light': '#8b4513',
          'brown-pale': '#b5723a',
          linen:    '#f0e4d0',
          warm:     '#faf3e8',
        },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body:    ['var(--font-jost)', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'fade-in':    'fadeIn 0.5s ease forwards',
        'slide-in-left': 'slideInLeft 0.5s ease forwards',
        'marquee':    'marquee 25s linear infinite',
      },
      keyframes: {
        fadeUp:       { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        fadeIn:       { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideInLeft:  { '0%': { opacity: '0', transform: 'translateX(-24px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        marquee:      { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
    },
  },
  plugins: [],
}
export default config