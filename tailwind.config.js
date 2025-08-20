module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./*.html"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Warm Coral
        primary: {
          DEFAULT: "#FF6B6B", // warm-coral
          50: "#FFF5F5", // warm-coral-50
          100: "#FFE5E5", // warm-coral-100
          200: "#FFB3B3", // warm-coral-200
          300: "#FF8080", // warm-coral-300
          400: "#FF6B6B", // warm-coral-400
          500: "#FF4D4D", // warm-coral-500
          600: "#E63946", // warm-coral-600
          700: "#CC2936", // warm-coral-700
          800: "#B31B26", // warm-coral-800
          900: "#990D16", // warm-coral-900
        },
        // Secondary Colors - Sage Green
        secondary: {
          DEFAULT: "#4ECDC4", // sage-green
          50: "#F0FDFC", // sage-green-50
          100: "#CCFBF1", // sage-green-100
          200: "#99F6E4", // sage-green-200
          300: "#5EEAD4", // sage-green-300
          400: "#4ECDC4", // sage-green-400
          500: "#2DD4BF", // sage-green-500
          600: "#14B8A6", // sage-green-600
          700: "#0F766E", // sage-green-700
          800: "#115E59", // sage-green-800
          900: "#134E4A", // sage-green-900
        },
        // Accent Colors - Golden Yellow
        accent: {
          DEFAULT: "#FFD93D", // golden-yellow
          50: "#FFFBEB", // golden-yellow-50
          100: "#FEF3C7", // golden-yellow-100
          200: "#FDE68A", // golden-yellow-200
          300: "#FCD34D", // golden-yellow-300
          400: "#FFD93D", // golden-yellow-400
          500: "#F59E0B", // golden-yellow-500
          600: "#D97706", // golden-yellow-600
          700: "#B45309", // golden-yellow-700
          800: "#92400E", // golden-yellow-800
          900: "#78350F", // golden-yellow-900
        },
        // Background Colors
        background: "#FFF8E7", // cream-warmth
        surface: "#FFFFFF", // pure-white
        // Text Colors
        text: {
          primary: "#2C3E50", // charcoal
          secondary: "#7F8C8D", // soft-gray
        },
        // Status Colors
        success: {
          DEFAULT: "#27AE60", // natural-green
          50: "#F0FDF4", // natural-green-50
          100: "#DCFCE7", // natural-green-100
          200: "#BBF7D0", // natural-green-200
          300: "#86EFAC", // natural-green-300
          400: "#4ADE80", // natural-green-400
          500: "#27AE60", // natural-green-500
          600: "#16A34A", // natural-green-600
          700: "#15803D", // natural-green-700
          800: "#166534", // natural-green-800
          900: "#14532D", // natural-green-900
        },
        warning: {
          DEFAULT: "#F39C12", // friendly-orange
          50: "#FFFBEB", // friendly-orange-50
          100: "#FEF3C7", // friendly-orange-100
          200: "#FDE68A", // friendly-orange-200
          300: "#FCD34D", // friendly-orange-300
          400: "#F39C12", // friendly-orange-400
          500: "#F59E0B", // friendly-orange-500
          600: "#D97706", // friendly-orange-600
          700: "#B45309", // friendly-orange-700
          800: "#92400E", // friendly-orange-800
          900: "#78350F", // friendly-orange-900
        },
        error: {
          DEFAULT: "#E74C3C", // clear-red
          50: "#FEF2F2", // clear-red-50
          100: "#FEE2E2", // clear-red-100
          200: "#FECACA", // clear-red-200
          300: "#FCA5A5", // clear-red-300
          400: "#F87171", // clear-red-400
          500: "#E74C3C", // clear-red-500
          600: "#DC2626", // clear-red-600
          700: "#B91C1C", // clear-red-700
          800: "#991B1B", // clear-red-800
          900: "#7F1D1D", // clear-red-900
        },
        // Border Colors
        border: {
          DEFAULT: "#E8E8E8", // light-border
          light: "#F3F4F6", // lighter-border
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        caveat: ['Caveat', 'cursive'],
      },
      boxShadow: {
        'card': '0 4px 6px rgba(0, 0, 0, 0.07)',
        'button': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'modal': '0 10px 25px rgba(0, 0, 0, 0.15)',
      },
      transitionDuration: {
        '250': '250ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'out': 'ease-out',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-out',
        'slide-up': 'slideUp 400ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}