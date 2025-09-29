/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F14",
        surface: "#0F141B",
        surface2: "#111827",
        accent: "#00FFD8",
        accent2: "#4CC3FF",
        highlight: "#FF3CA6",
        text: "#E5E7EB",
        secondary: "#94A3B8"
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        grotesk: ['Space Grotesk', 'sans-serif'],
        mono: ['Fira Mono', 'monospace']
      },
      borderRadius: {
        xl: "1.25rem",
        '2xl': "1.5rem",
        '3xl': "2rem"
      },
      boxShadow: {
        neon: "0 0 8px 2px #00FFD8, 0 0 32px 10px #4CC3FF40",
        'neon-magenta': "0 0 8px 2px #FF3CA6, 0 0 32px 10px #FF3CA660",
        'glass': "0 4px 30px rgba(0,0,0,0.40)"
      },
      backgroundImage: {
        'neon-gradient': "linear-gradient(90deg, #00FFD8 0%, #4CC3FF 100%)",
        'cta-gradient': "linear-gradient(90deg, #00FFD8 0%, #4CC3FF 80%, #FF3CA6 100%)"
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};