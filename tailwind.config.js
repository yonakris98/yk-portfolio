/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#020617',
        primary: '#3B82F6',
        secondary: '#38BDF8',
        accent: '#60A5FA',
        text: '#F8FAFC',
        muted: '#94A3B8'
      },
      boxShadow: {
        'soft-glow': '0 10px 30px rgba(59,130,246,0.12), 0 2px 6px rgba(56,189,248,0.06)'
      },
      blur: {
        xs: '4px'
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
          '100%': { transform: 'translateY(0px)' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
