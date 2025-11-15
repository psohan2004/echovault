// EchoVault Color Palette - New Design System
export const colorPalette = {
  // New Primary Colors - Updated Design
  background: '#080B38',      // Primary background
  backgroundAlt: '#133155',   // Secondary background
  accent: '#522377',          // Accent color for buttons/CTA
  shadows: '#36195B',         // Shadows and borders
  hover: '#254D70',           // Hover and highlight states
  foreground: '#ffffff',      // Text and foreground
  foregroundSoft: '#f8f9fa',  // Soft text
  
  // Legacy support (deprecated but kept for compatibility)
  darkTeal: '#522377',        // Mapped to new accent
  darkerTeal: '#36195B',      // Mapped to new shadows
  mediumGray: '#254D70',      // Mapped to new hover
  lightGray: '#f8f9fa',       // Mapped to new soft foreground
  veryDark: '#080B38',        // Mapped to new background
  almostWhite: '#ffffff',     // Mapped to new foreground
  
  // Semantic color applications
  primary: '#522377',
  secondary: '#36195B',
  lightAccent: '#254D70',
  
  // Gradient combinations
  gradients: {
    primary: 'from-[#080B38] to-[#133155]',
    secondary: 'from-[#522377] to-[#36195B]',
    accent: 'from-[#522377] to-[#254D70]',
    dark: 'from-[#080B38] to-[#36195B]',
    light: 'from-[#254D70] to-[#ffffff]',
    full: 'from-[#080B38] via-[#522377] to-[#254D70]',
    topographic: 'from-[#080B38] to-[#133155]'
  },
  
  // Button specific colors
  buttons: {
    primary: {
      bg: '#522377',
      hover: '#36195B',
      text: '#ffffff',
      border: '#36195B'
    },
    secondary: {
      bg: '#254D70',
      hover: '#522377',
      text: '#ffffff',
      border: '#36195B'
    },
    accent: {
      bg: 'transparent',
      hover: '#522377',
      text: '#ffffff',
      border: '#522377'
    },
    ghost: {
      bg: 'transparent',
      hover: '#36195B',
      text: '#f8f9fa',
      border: '#36195B'
    }
  },
  
  // Animation and glow colors
  effects: {
    glow: '#522377',
    shadow: '#36195B',
    highlight: '#254D70',
    particle: '#522377',
    contour: '#ffffff'
  }
} as const

// CSS custom properties for dynamic usage
export const cssVariables = `
  :root {
    --echo-background: #080B38;
    --echo-background-alt: #133155;
    --echo-accent: #522377;
    --echo-shadows: #36195B;
    --echo-hover: #254D70;
    --echo-foreground: #ffffff;
    --echo-foreground-soft: #f8f9fa;
    
    /* Legacy variables for compatibility */
    --echo-dark-teal: #522377;
    --echo-darker-teal: #36195B;
    --echo-medium-gray: #254D70;
    --echo-light-gray: #f8f9fa;
    --echo-very-dark: #080B38;
    --echo-almost-white: #ffffff;
  }
`

// Tailwind-compatible color object
export const tailwindColors = {
  'echo-background': '#080B38',
  'echo-background-alt': '#133155',
  'echo-accent': '#522377',
  'echo-shadows': '#36195B',
  'echo-hover': '#254D70',
  'echo-foreground': '#ffffff',
  'echo-foreground-soft': '#f8f9fa',
  
  // Legacy colors for compatibility
  'echo-dark-teal': '#522377',
  'echo-darker-teal': '#36195B',
  'echo-medium-gray': '#254D70',
  'echo-light-gray': '#f8f9fa',
  'echo-very-dark': '#080B38',
  'echo-almost-white': '#ffffff'
}
