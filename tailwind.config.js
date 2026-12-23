/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Playful Pastel Primary Palette
        softPink: '#F5C6D6',
        babyBlue: '#BFDDF2',
        butterYellow: '#F8E5A5',
        sageGreen: '#C6D8BB',
        cream: '#FFF7EB',
        lavender: '#DCD1F1',
        softPeach: '#F5D0B5',
        warmWhite: '#FFFCF7',
        // Soft Section Tints
        blushBg: '#FCE8EF',
        skyBg: '#E1F0FA',
        butterBg: '#FDF2CC',
        sageBg: '#E4EFE0',
        lavenderBg: '#EDE7F8',
        peachBg: '#FCE8D9',
        // Cozy Ink Colors (high readability, softer than pure black)
        inkDark: '#3A2E39',
        inkBody: '#544653',
        inkMuted: '#756474',
        // Cozy Twilight Dark Mode Palette
        twilightDeep: '#241F33',
        twilightCard: '#302944',
        twilightSoft: '#3B3252',
        twilightText: '#F5EEF8',
        twilightMuted: '#CFC2DC',
      },
      fontFamily: {
        display: ['DynaPuff', 'Fredoka', 'system-ui', 'sans-serif'],
        playful: ['Fredoka', 'Nunito', 'system-ui', 'sans-serif'],
        editorial: ['DynaPuff', 'Fredoka', 'system-ui', 'sans-serif'],
        note: ['Caveat', 'Fredoka', 'cursive'],
        sans: ['Nunito', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2.25rem',
        '5xl': '3rem',
      },
      transitionDuration: {
        400: '400ms',
      },
    },
  },
  plugins: [],
};
