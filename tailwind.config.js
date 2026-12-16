/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 全部走 CSS 变量（RGB 通道），暗色模式只需替换变量值
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
          soft: 'rgb(var(--c-ink-soft) / <alpha-value>)',
        },
        'mist-blue': 'rgb(var(--c-mist-blue) / <alpha-value>)',
        mint: 'rgb(var(--c-mint) / <alpha-value>)',
        apricot: 'rgb(var(--c-apricot) / <alpha-value>)',
        lotus: 'rgb(var(--c-lotus) / <alpha-value>)',
        'warm-gray': 'rgb(var(--c-warm-gray) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"PingFang SC"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        hand: ['"LXGW WenKai"', '"Kaiti SC"', 'STKaiti', 'KaiTi', '"楷体"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sketch: '12px 14px 11px 13px / 13px 11px 14px 12px',
      },
    },
  },
  plugins: [],
};