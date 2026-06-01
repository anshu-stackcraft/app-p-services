/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Apple System Colors - Light Mode
        primary:   '#D946EF',  // System Blue
        success:   '#34C759',  // System Green
        danger:    '#FF3B30',  // System Red
        warning:   '#FB923C',  // System Orange
        purple:    '#C026D3',  // System Purple
        pink:      '#EC4899',  // System Pink
        indigo:    '#FF8A5B',  // System Indigo
        teal:      '#30B0C7',  // System Teal
        yellow:    '#FACC15',  // System Yellow
        gray:      '#A19185',  // System Gray
        // Dark Mode variants
        'primary-dark': '#0A84FF',
        'success-dark': '#30D158',
        'danger-dark':  '#FF453A',
        'warning-dark': '#FF9F0A',
        'purple-dark':  '#BF5AF2',
        'pink-dark':    '#FF375F',
        'indigo-dark':  '#5E5CE6',
        'teal-dark':    '#40C8E0',
        'yellow-dark':  '#FFD60A',
        // App Backgrounds
        bg:         '#FFF8F3',
        card:       '#FFFFFF',
        surface:    '#FFF1E8',
        border:     '#F1DDD2',
        'text-primary':   '#241F1B',
        'text-secondary': '#4D433C',
        'text-tertiary':  '#7C6F65',
        'text-placeholder': '#A19185',
      },
      fontFamily: {
        'sf-regular':    ['Inter_400Regular'],
        'sf-medium':     ['Inter_500Medium'],
        'sf-semibold':   ['Inter_600SemiBold'],
        'sf-bold':       ['Inter_700Bold'],
        'sf-extrabold':  ['Inter_800ExtraBold'],
      },
      borderRadius: {
        'apple':   '16px',
        'card':    '24px',
        'button':  '14px',
        'pill':    '999px',
      },
      boxShadow: {
        'apple-sm':  '0 2px 8px rgba(0,0,0,0.06)',
        'apple-md':  '0 4px 20px rgba(0,0,0,0.08)',
        'apple-lg':  '0 8px 40px rgba(0,0,0,0.12)',
        'blue-glow': '0 4px 20px rgba(217,70,239,0.25)',
      },
    },
  },
  plugins: [],
};
