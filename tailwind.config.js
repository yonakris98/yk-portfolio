/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F7F5',
        surface: '#FFFFFF',
        ink: '#0B1324',
        body: '#3B4556',
        muted: '#6B7280',
        line: '#E4E6EA',
        navy: {
          50: '#EEF2F9',
          100: '#DCE4F2',
          600: '#2B4C8C',
          700: '#1F3864',
          900: '#0F1D36'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      maxWidth: {
        page: '72rem'
      }
    }
  },
  plugins: []
}
