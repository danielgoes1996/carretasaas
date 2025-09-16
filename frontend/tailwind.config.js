/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Brand colors
        brand: {
          primary: '#16a34a',    // green-600
          secondary: '#2563eb',  // blue-600
          accent: '#7c3aed',     // purple-600
        },
        // Semantic colors
        semantic: {
          success: '#16a34a',
          warning: '#d97706',
          error: '#dc2626',
          info: '#2563eb'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': 'var(--radius-sm)',    /* 6px */
        'md': 'var(--radius-md)',    /* 8px */
        'lg': 'var(--radius-lg)',    /* 12px */
        'xl': 'var(--radius-xl)',    /* 16px */
        '2xl': 'var(--radius-2xl)',  /* 24px */
      },
      fontSize: {
        // Typography scale with line heights
        'body-sm': ['0.75rem', { lineHeight: '1rem' }],      // 12px
        'body-md': ['0.875rem', { lineHeight: '1.25rem' }],  // 14px
        'body-lg': ['1rem', { lineHeight: '1.5rem' }],       // 16px
        'heading-sm': ['1.125rem', { lineHeight: '1.75rem', fontWeight: '600' }], // 18px
        'heading-md': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],  // 20px
        'heading-lg': ['1.5rem', { lineHeight: '2rem', fontWeight: '700' }],      // 24px
        'heading-xl': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '700' }], // 30px
        'display-sm': ['2.25rem', { lineHeight: '2.5rem', fontWeight: '800' }],   // 36px
        'display-md': ['3rem', { lineHeight: '1', fontWeight: '800' }],           // 48px
      },
      spacing: {
        // 8px grid system
        'xs': 'var(--spacing-xs)',    // 4px
        'sm': 'var(--spacing-sm)',    // 8px
        'md': 'var(--spacing-md)',    // 16px
        'lg': 'var(--spacing-lg)',    // 24px
        'xl': 'var(--spacing-xl)',    // 32px
        '2xl': 'var(--spacing-2xl)',  // 48px
        '3xl': 'var(--spacing-3xl)',  // 64px
        '4xl': 'var(--spacing-4xl)',  // 80px
        '5xl': 'var(--spacing-5xl)',  // 96px
      },
      boxShadow: {
        'xs': 'var(--shadow-xs)',
        'sm': 'var(--shadow-sm)',
        'md': 'var(--shadow-md)',
        'lg': 'var(--shadow-lg)',
        'xl': 'var(--shadow-xl)',
        // Legacy shadows (to be phased out)
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'large': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      transitionDuration: {
        'fast': 'var(--duration-fast)',
        'normal': 'var(--duration-normal)',
        'slow': 'var(--duration-slow)',
        'slower': 'var(--duration-slower)',
      },
      transitionTimingFunction: {
        'ease-in': 'var(--ease-in)',
        'ease-out': 'var(--ease-out)',
        'ease-in-out': 'var(--ease-in-out)',
        'ease-bounce': 'var(--ease-bounce)',
      }
    },
  },
  plugins: [],
}