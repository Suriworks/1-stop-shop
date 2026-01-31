import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Smoke shop theme
        shop: {
          dark: '#0d0d0d',
          charcoal: '#1a1a1a',
          card: '#252525',
          border: '#333',
          muted: '#737373',
          amber: '#f59e0b',
          'amber-light': '#fbbf24',
          'amber-dark': '#d97706',
        },
        tropical: {
          coral: '#FF6B6B',
          peach: '#FFB88C',
          teal: '#4ECDC4',
          green: '#95E1D3',
          orange: '#F38181',
          cream: '#FFF8F0',
          beige: '#F5E6D3',
          charcoal: '#2C3E50',
        },
      },
      fontFamily: {
        heading: ['Oswald', 'Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Oswald', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-tropical': 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #d97706 100%)',
        'gradient-sunset': 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)',
        'gradient-ocean': 'linear-gradient(135deg, #4ECDC4 0%, #95E1D3 100%)',
        'gradient-shop': 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
        'gradient-shop-hero': 'linear-gradient(180deg, #0d0d0d 0%, #1a1a1a 50%, #252525 100%)',
      },
      boxShadow: {
        'cozy': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'cozy-lg': '0 10px 40px rgba(0, 0, 0, 0.12)',
        'shop': '0 4px 24px rgba(0, 0, 0, 0.4)',
        'shop-glow': '0 0 20px rgba(245, 158, 11, 0.3)',
      },
      borderRadius: {
        'cozy': '16px',
        'cozy-lg': '24px',
      },
    },
  },
  plugins: [],
}
export default config
