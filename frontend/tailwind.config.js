/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Premium Color System - Mobile Verse
        background: "rgb(var(--background) / <alpha-value>)",
        foreground: "rgb(var(--foreground) / <alpha-value>)",
        muted: {
          DEFAULT: "rgb(var(--muted) / <alpha-value>)",
          foreground: "rgb(var(--muted-foreground) / <alpha-value>)",
        },
        border: "rgb(var(--border) / <alpha-value>)",
        input: "rgb(var(--input) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",
        primary: {
          DEFAULT: "#102C57",
          foreground: "#FEFAF6",
        },
        secondary: {
          DEFAULT: "#EADBC8",
          foreground: "#102C57",
        },
        accent: {
          DEFAULT: "#DAC0A3",
          foreground: "#102C57",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#ffffff",
        },
        // Brand Colors
        'bg-main': '#FEFAF6',
        'bg-soft': '#EADBC8',
        'brand-accent': '#DAC0A3',
        'brand-dark': '#102C57',
        
        // Surface Scale
        surface: {
          DEFAULT: '#FEFAF6',
          elevated: '#FCF8F3',
          overlay: 'rgba(254, 250, 246, 0.8)',
        },
      },
      borderRadius: {
        lg: "16px",
        md: "12px",
        sm: "8px",
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(to right, #102C57, #1a3d6d)',
        'global-bg': 'linear-gradient(135deg, #FEFAF6 0%, #EADBC8 35%, #DAC0A3 70%, #FEFAF6 100%)',
        'glass-bg': 'rgba(254, 250, 246, 0.75)',
      },
      boxShadow: {
        'premium': '0 4px 24px rgba(0, 0, 0, 0.06)',
        'premium-elevated': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'accent-glow': '0 0 20px rgba(218, 192, 163, 0.3)',
      },
    },
  },
  plugins: [],
}
