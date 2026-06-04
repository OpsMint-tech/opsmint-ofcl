import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0F172A',
          green: '#10B981',
          light: '#F8FAFC',
          'green-light': '#D1FAE5',
        },
        gray: {
          200: 'rgba(238, 238, 238, 0.65)',
          300: '#D1D5DC',
          700: '#364153',
          500: '#6A7282',
          900: '#101828',
        },
        error: {
          600: '#DC2626',
        },
        slate: {
          800: '#1D293D'
        },
        amber: {
          500: '#FE9A00',
        },
        neutral: {
          400: '#94A3B8',
          500: '#64748B',
          800: '#1E293B',
          900: '#0F172A'
        },
        primary: 'var(--primary-text)',
        secondary: 'var(--secondary-background)',
        accent: 'var(--accent-background)',
      },
      backgroundImage: {
        'linear-color': 'var(--linear-color)',
        'custom-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.00) 0%, rgba(255, 255, 255, 0.50) 25%, rgba(255, 255, 255, 0.50) 75%, rgba(255, 255, 255, 0.00) 100%)',
      },
      text: {
        'linear-color': 'var(--linear-color)',
      },
      fontFamily: {
        satoshi: ['Satoshi', 'sans-serif'],
      },
      fontWeight: {
        'black': '900',
      },
      screens: {
        'custom': '1025px',
      },
      keyframes: {
        "move-line": {
          "0%": { transform: "translateY(-1cm)", opacity: '1' }, // Start at -1cm, visible
          "23%": { transform: "translateY(var(--line-move-height))", opacity: '0.3' },  // Reach 8cm at 23% (3s / 13s)
          "23.01%": { opacity: '0' }, // Disappear immediately after reaching 8cm
          "100%": { opacity: '0' } // Stay hidden until the end      
        },
        "move-matrix": {
          "0%": { transform: "translateY(-1cm)", opacity: '1' },
          "23%": { transform: "translateY(12cm)", opacity: '0.3' },
          "23.01%": { opacity: '0' },
          "100%": { opacity: '0' }
        }
      },
      animation: {
        "move-line": "move-line 8s ease-in-out 1s infinite",
        "move-matrix": "move-matrix 10s ease-in-out 1s infinite",
      },
      transformOrigin: {
        "center-y": "center center"
      },
      rotate: {
        'y-90': '90deg',
        'y-0': '0deg'
      }
    },
  },
  plugins: [],
} satisfies Config;
