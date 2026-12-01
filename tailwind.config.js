/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palet netral + satu warna aksen. Ubah di sini untuk mengganti tema.
        paper: '#FAFAF9',
        ink: '#18181B',
        muted: '#71717A',
        accent: '#E25D3B',
        'accent-dark': '#C94B2C',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans JP', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Noto Sans JP', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px -20px rgba(24, 24, 27, 0.18)',
      },
    },
  },
  plugins: [],
}
