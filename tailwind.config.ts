import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        paper: '#F4F1EC',
        surface: '#FFFCF8',
        ink: '#241F1C',
        mute: '#6F6860',
        faint: '#8A837C',
        line: '#E3E0DB',
        accent: {
          DEFAULT: '#1B6B3A',
          soft: '#E7F3EC',
        },
        danger: {
          DEFAULT: '#8E3B2A',
          soft: '#F6E8E3',
        },
      },
      fontFamily: {
        display: ['Nunito', 'Segoe UI', 'sans-serif'],
        body: ['Nunito', 'Segoe UI', 'sans-serif'],
        georgian: ['Noto Sans Georgian', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        lift: '0 1px 2px rgba(36, 31, 28, 0.06)',
      },
    },
  },
} satisfies Config
