/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Colors
      colors: {
        // Primary Colors - Dark Theme
        softBlack: '#1a1a1a',
        charcoal: {
          DEFAULT: '#262626',
          light: '#404040',
        },
        
        // Accent Colors - Teal
        teal: {
          DEFAULT: '#2dd4bf',
          light: '#5eead4',
          dark: '#0d9488',
          muted: '#115e59',
        },
        
        // Text Colors
        text: {
          primary: '#f5f5f5',
          secondary: '#a3a3a3',
          muted: '#737373',
        },
        
        // Border
        border: {
          DEFAULT: '#404040',
        },
      },
      
      // Font Family
      fontFamily: {
        primary: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      
      // Font Size
      fontSize: {
        xs: ['12px', { lineHeight: '1.4', letterSpacing: '0.05em' }],
        sm: ['14px', { lineHeight: '1.5' }],
        base: ['16px', { lineHeight: '1.6' }],
        lg: ['18px', { lineHeight: '1.6' }],
        xl: ['22px', { lineHeight: '1.4' }],
        '2xl': ['28px', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        '3xl': ['36px', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        '4xl': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        '5xl': ['64px', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
      },
      
      // Font Weight
      fontWeight: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },
      
      // Line Height
      lineHeight: {
        tight: '1.1',
        snug: '1.3',
        normal: '1.5',
        relaxed: '1.6',
        loose: '1.75',
      },
      
      // Letter Spacing
      letterSpacing: {
        tighter: '-0.03em',
        tight: '-0.02em',
        normal: '0',
        wide: '0.05em',
      },
      
      // Spacing
      spacing: {
        0: '0',
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
        16: '64px',
        20: '80px',
        24: '96px',
      },
      
      // Border Radius - Square only
      borderRadius: {
        none: '0px',
        sm: '2px',
        md: '4px',
        lg: '8px',
        full: '9999px',
      },
      
      // Border Width
      borderWidth: {
        1: '1px',
        2: '2px',
      },
      
      // Box Shadow - Flat design (no shadows)
      boxShadow: {
        none: 'none',
        sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px rgba(0, 0, 0, 0.1)',
        lg: '0 10px 15px rgba(0, 0, 0, 0.1)',
      },
      
      // Container
      container: {
        center: true,
        padding: {
          DEFAULT: '24px',
          sm: '24px',
          md: '32px',
          lg: '48px',
          xl: '64px',
        },
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1536px',
        },
      },
      
      // Transitions
      transitionDuration: {
        fast: '150ms',
        normal: '200ms',
        slow: '300ms',
      },
      
      transitionTimingFunction: {
        in: 'cubic-bezier(0.4, 0, 1, 1)',
        out: 'cubic-bezier(0, 0, 0.2, 1)',
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      // Z-Index
      zIndex: {
        dropdown: '100',
        sticky: '200',
        fixed: '300',
        modalBackdrop: '400',
        modal: '500',
        popover: '600',
        tooltip: '700',
      },
      
      // Max Width
      maxWidth: {
        narrow: '640px',
        content: '768px',
        wide: '1024px',
        full: '100%',
      },
      
      // Background Image (Gradients)
      backgroundImage: {
        'teal-fade': 'linear-gradient(to bottom, #2dd4bf, transparent)',
        'obsidian-fade': 'linear-gradient(to bottom, #1a1a1a, #262626)',
        'teal-glow': 'radial-gradient(circle, #2dd4bf, #5eead4)',
      },
      
      // Keyframes
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
      
      // Animation
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out',
        fadeInUp: 'fadeInUp 0.3s ease-out',
        slideInLeft: 'slideInLeft 0.2s ease-out',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
