import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      fontFamily: {
        sans: ["Aeonik", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          glow: 'hsl(var(--primary-glow))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
          glow: 'hsl(var(--accent-glow))'
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsl(var(--success-foreground))',
          glow: 'hsl(var(--success-glow))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))'
        },
        // Custom colors for AIAT
        'aiat-blue': '#0058A3',
        'aiat-orange': '#F9AD4B',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        // Custom border radius
        'xs': '0.125rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      backgroundImage: {
        'gradient-primary': 'var(--gradient-primary)',
        'gradient-accent': 'var(--gradient-accent)',
        'gradient-success': 'var(--gradient-success)',
        'gradient-hero': 'var(--gradient-hero)',
        'gradient-card': 'var(--gradient-card)'
      },
      boxShadow: {
        'tech': 'var(--shadow-tech)',
        'glow': 'var(--shadow-glow)',
        'card': 'var(--shadow-card)',
        // Custom shadows for hero section
        'hero': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'button': '0 4px 14px 0 rgba(0, 88, 163, 0.15)',
        'button-hover': '0 6px 20px 0 rgba(0, 88, 163, 0.25)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0'
          },
          to: {
            height: 'var(--radix-accordion-content-height)'
          }
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)'
          },
          to: {
            height: '0'
          }
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px hsl(var(--primary) / 0.3)' },
          '50%': { boxShadow: '0 0 40px hsl(var(--primary) / 0.6)' }
        },
        'marquee': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' }
        },
        'infinite-scroll': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'marquee': 'marquee 100s linear infinite',
        'infinite-scroll': 'infinite-scroll 100s linear infinite'
      },
      screens: {
        // Default Tailwind breakpoints (keeping these)
        'sm': '640px',   // Small devices (landscape phones)
        'md': '768px',   // Medium devices (tablets)
        'lg': '1024px',  // Large devices (laptops)
        'xl': '1280px',  // Extra large devices (large laptops/desktops)
        '2xl': '1536px', // 2X Extra large devices (larger desktops)
        
        // Custom breakpoints for precise control
        'xs': '475px',    // Extra small devices
        'sm-md': '704px', // Between small and medium
        'md-lg': '896px', // Between medium and large (13-inch laptops)
        'lg-xl': '1152px', // Between large and extra large
        'xl-2xl': '1408px', // Between xl and 2xl
        '3xl': '1728px',   // Very large screens
        '4xl': '1920px',   // Full HD screens
        '5xl': '2560px',   // 2K/4K screens
        
        // Device-specific breakpoints
        'tablet-portrait': '768px',
        'tablet-landscape': '1024px',
        'laptop-13': '1280px',    // 13-inch laptops
        'laptop-15': '1440px',    // 15-inch laptops
        'desktop': '1680px',      // Desktop monitors
        'ultrawide': '2560px',    // Ultrawide monitors
        
        // Height-based breakpoints
        'h-sm': {'raw': '(min-height: 640px)'},
        'h-md': {'raw': '(min-height: 768px)'},
        'h-lg': {'raw': '(min-height: 1024px)'},
        'h-xl': {'raw': '(min-height: 1280px)'},
        
        // Aspect ratio based breakpoints
        'aspect-wide': {'raw': '(min-aspect-ratio: 16/9)'},
        'aspect-standard': {'raw': '(min-aspect-ratio: 4/3)'},
        'aspect-square': {'raw': '(min-aspect-ratio: 1/1)'},
        
        // Specific device targeting
        'ipad': {'raw': '(min-width: 768px) and (max-width: 1024px)'},
        'macbook-13': {'raw': '(min-width: 1280px) and (max-width: 1440px)'},
        'macbook-15': {'raw': '(min-width: 1440px) and (max-width: 1680px)'},
        
        // Max-width breakpoints for specific targeting
        'max-xs': {'max': '474px'},
        'max-sm': {'max': '639px'},
        'max-md': {'max': '767px'},
        'max-lg': {'max': '1023px'},
        'max-xl': {'max': '1279px'},
        'max-2xl': {'max': '1535px'},
      },
      
      // Extended font sizes for more granular control
      fontSize: {
        'xxs': ['0.625rem', { lineHeight: '0.75rem' }],    // 10px
        'xs': ['0.75rem', { lineHeight: '1rem' }],         // 12px
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],     // 14px
        'base': ['1rem', { lineHeight: '1.5rem' }],        // 16px
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],     // 18px
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],      // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],         // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],    // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],      // 36px
        '5xl': ['3rem', { lineHeight: '1' }],              // 48px
        '6xl': ['3.75rem', { lineHeight: '1' }],           // 60px
        '7xl': ['4.5rem', { lineHeight: '1' }],            // 72px
        '8xl': ['6rem', { lineHeight: '1' }],              // 96px
        '9xl': ['8rem', { lineHeight: '1' }],              // 128px
        // Custom sizes for hero sections
        'hero-xs': ['1.5rem', { lineHeight: '1.3' }],      // 24px for small screens
        'hero-sm': ['2rem', { lineHeight: '1.3' }],        // 32px
        'hero-md': ['2.5rem', { lineHeight: '1.2' }],      // 40px for 13-inch
        'hero-lg': ['3.5rem', { lineHeight: '1.2' }],      // 56px
        'hero-xl': ['4rem', { lineHeight: '1.1' }],        // 64px
        'hero-2xl': ['5rem', { lineHeight: '1.1' }],       // 80px
      },
      
      // Custom max-widths for containers
      maxWidth: {
        'xxs': '16rem',    // 256px
        'xs': '20rem',     // 320px
        'sm': '24rem',     // 384px
        'md': '28rem',     // 448px
        'lg': '32rem',     // 512px
        'xl': '36rem',     // 576px
        '2xl': '42rem',    // 672px
        '3xl': '48rem',    // 768px
        '4xl': '56rem',    // 896px
        '5xl': '64rem',    // 1024px
        '6xl': '72rem',    // 1152px
        '7xl': '80rem',    // 1280px
        '8xl': '88rem',    // 1408px
        '9xl': '96rem',    // 1536px
        'container-xs': '20rem',
        'container-sm': '32rem',
        'container-md': '48rem',
        'container-lg': '64rem',
        'container-xl': '80rem',
        'container-2xl': '96rem',
      },
      
      // Extended spacing scale for precise control
      spacing: {
        '18': '4.5rem',   // 72px
        '22': '5.5rem',   // 88px
        '26': '6.5rem',   // 104px
        '30': '7.5rem',   // 120px
        '34': '8.5rem',   // 136px
        '38': '9.5rem',   // 152px
        '42': '10.5rem',  // 168px
        '46': '11.5rem',  // 184px
        '50': '12.5rem',  // 200px
        '54': '13.5rem',  // 216px
        '58': '14.5rem',  // 232px
        '62': '15.5rem',  // 248px
        '66': '16.5rem',  // 264px
        '70': '17.5rem',  // 280px
        '74': '18.5rem',  // 296px
        '78': '19.5rem',  // 312px
        '82': '20.5rem',  // 328px
        '86': '21.5rem',  // 344px
        '90': '22.5rem',  // 360px
        '94': '23.5rem',  // 376px
        '98': '24.5rem',  // 392px
      },
      
      // Extended height scale
      height: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '46': '11.5rem',
        '50': '12.5rem',
        '54': '13.5rem',
        '58': '14.5rem',
        '62': '15.5rem',
        '66': '16.5rem',
        '70': '17.5rem',
        '74': '18.5rem',
        '78': '19.5rem',
        '82': '20.5rem',
        '86': '21.5rem',
        '90': '22.5rem',
        '94': '23.5rem',
        '98': '24.5rem',
        // Viewport height percentages
        '10vh': '10vh',
        '15vh': '15vh',
        '25vh': '25vh',
        '35vh': '35vh',
        '45vh': '45vh',
        '55vh': '55vh',
        '65vh': '65vh',
        '75vh': '75vh',
        '85vh': '85vh',
        '95vh': '95vh',
      },
      
      // Animation and transition extensions
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '900': '900ms',
        '1200': '1200ms',
        '1500': '1500ms',
      },
    }
  },
  plugins: [
    require("tailwindcss-animate"),
    // Plugin for custom utilities
    function({ addUtilities }) {
      const newUtilities = {
        '.text-shadow': {
          textShadow: '0 2px 4px rgba(0,0,0,0.10)',
        },
        '.text-shadow-md': {
          textShadow: '0 4px 8px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)',
        },
        '.text-shadow-lg': {
          textShadow: '0 15px 35px rgba(0,0,0,0.1), 0 5px 15px rgba(0,0,0,0.07)',
        },
        '.backdrop-blur-xs': {
          backdropFilter: 'blur(2px)',
        },
        '.aspect-hero': {
          aspectRatio: '16 / 9',
        },
        '.gradient-text': {
          background: 'linear-gradient(45deg, #F9AD4B, #FFD700)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        }
      }
      addUtilities(newUtilities)
    }
  ],
} satisfies Config;