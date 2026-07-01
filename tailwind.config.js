/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Soft sky — the "weather" of every screen
        sky: { DEFAULT: '#BFE3F5', deep: '#7FB8DD' },
        // Cloud / paper — section backgrounds, card faces
        cloud: { DEFAULT: '#FBF4E4', deep: '#EFE2C4' },
        // Grass — ground strips, success states
        leaf: { DEFAULT: '#9FCB94', deep: '#5E9A5C' },
        // Blossom pink — primary action color
        blossom: { DEFAULT: '#F3C4D9', deep: '#D88FB3' },
        // Lavender — the TV screen glow, secondary accent
        lavender: { DEFAULT: '#C9C1E8', deep: '#8E81C4' },
        // Marigold gold — truck-art trim, rewards, rank #1
        marigold: { DEFAULT: '#EFC15B', deep: '#CE9A2E' },
        // Ink — all text, replaces harsh black
        ink: { DEFAULT: '#454672', soft: '#6E6E96' },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        body: ['"Nunito"', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'serif'],
      },
      boxShadow: {
        pixel: '4px 4px 0 0 rgba(69,70,114,0.25)',
        'pixel-sm': '2px 2px 0 0 rgba(69,70,114,0.25)',
      },
      borderRadius: {
        none: '0px',
        pixel: '2px',
      },
    },
  },
  plugins: [],
};
