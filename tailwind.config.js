/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0F2D5A',
          navylight: '#1A4080',
          navymid: '#1E3A6E',
          blue: '#2563EB',
          bluelight: '#3B82F6',
          accent: '#2563EB',
          bg: '#F8FAFC',
          surface: '#FFFFFF',
          card: '#FFFFFF',
          border: '#E2E8F0',
          borderlight: '#F1F5F9',
          text: '#0F172A',
          textmid: '#334155',
          muted: '#64748B',
          light: '#94A3B8',
          success: '#059669',
          warning: '#D97706',
          error: '#DC2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
