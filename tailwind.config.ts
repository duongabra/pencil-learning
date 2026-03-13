import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8B4513',
          light: '#A0522D',
          dark: '#654321',
        },
        secondary: '#D4A574',
        accent: '#CD853F',
        background: '#F5E6D3',
        card: '#FAF0E6',
        paper: '#FFF8DC',
        text: {
          primary: '#3E2723',
          secondary: '#5D4037',
          muted: '#8D6E63',
        },
        border: '#D7CCC8',
        sepia: '#704214',
        vintage: {
          brown: '#8B4513',
          tan: '#D2B48C',
          cream: '#FFF8DC',
          gold: '#DAA520',
        },
        success: '#6B8E23',
        warning: '#B8860B',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cormorant Garamond', 'serif'],
        display: ['Playfair Display', 'serif'],
        body: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      boxShadow: {
        vintage: '0 4px 6px -1px rgba(139, 69, 19, 0.3), 0 2px 4px -1px rgba(139, 69, 19, 0.2)',
        'vintage-lg': '0 10px 15px -3px rgba(139, 69, 19, 0.4), 0 4px 6px -2px rgba(139, 69, 19, 0.3)',
      },
    },
  },
  plugins: [],
}
export default config
