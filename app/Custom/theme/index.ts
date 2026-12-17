const breakpoints = {
  xs: 560,
  sm: 800,
  md: 1050,
  lg: 1200,
  xl: 1440,
} as const

const colors = {
  // Бренд (design/prime-guest-design/tokens.css)
  primary: '#4338CA',
  primaryHover: '#3730A3',
  primaryActive: '#312E81',
  primarySoft: '#EDEFFD',
  secondary: '#5A5E78',
  foreground: '#181A38',
  background: '#FFFFFF',
  muted: '#5A5E78',
  link: '#4338CA',
  accent: '#7C3AED',
  accentSoft: '#F4EFFE',
  surfaceDark: '#1E1B4B',
  onPrimary: '#FFFFFF',

  // States
  success: '#0E9F6E',
  successBg: '#E5F6EF',
  successSoft: '#E5F6EF',
  error: '#DC2626',
  errorBg: '#FDECEC',
  danger: '#DC2626',
  dangerSoft: '#FDECEC',
  warning: '#D97706',
  warningBg: '#FCF1E2',
  warningSoft: '#FCF1E2',
  info: '#4338CA',
  infoBg: '#EDEFFD',

  // Text
  text: {
    primary: '#181A38',
    secondary: '#5A5E78',
    disabled: '#9CA3AF',
    light: '#FFFFFF',
  },
  textMuted: '#5A5E78',

  // Borders and dividers
  divider: '#E3E5F0',
  border: '#E3E5F0',
  borderHover: '#C9CDE2',
  borderStrong: '#C9CDE2',

  // Special
  star: '#D97706',
  starEmpty: '#E3E5F0',

  // Gray scale (Tailwind)
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
} as const

const backgrounds = {
  page: '#F6F7FB',
  paper: '#FFFFFF',
  elevated: '#FFFFFF',
  overlay: 'rgba(30, 27, 75, 0.48)',
  glass: 'rgba(255, 255, 255, 0.72)',
  dark: '#1E1B4B',
  gradient: 'linear-gradient(135deg, #4338CA 0%, #7C3AED 100%)',
} as const

export const theme = {
  outline: 'none',
  font: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
  fontDisplay: "'Space Grotesk', 'Inter', system-ui, sans-serif",
  colors,
  backgrounds,
  breakpoints,

  fontSizes: {
    xs: '12px',
    sm: '13px',
    md: '15px',
    lg: '17px',
    xl: '20px',
    '2xl': '28px',
    '3xl': 'clamp(34px, 5vw, 48px)',
  },

  spacing: {
    xxs: '4px',
    xs: '8px',
    sm: '12px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
    '4xl': '96px',
  },

  radii: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    xxl: '24px',
    full: '9999px',
  },

  shadows: {
    xs: '0 1px 2px rgba(24, 26, 56, 0.06)',
    sm: '0 2px 8px rgba(24, 26, 56, 0.07)',
    md: '0 10px 30px rgba(24, 26, 56, 0.10)',
    lg: '0 24px 60px rgba(24, 26, 56, 0.14)',
    primary: '0 8px 24px rgba(67, 56, 202, 0.28)',
    accent: '0 8px 24px rgba(124, 58, 237, 0.28)',
    focus: '0 0 0 3px rgba(67, 56, 202, 0.18)',
  },

  transitions: {
    fast: '0.18s ease',
    normal: '0.2s ease',
    slow: '0.3s ease',
  },

  tapTarget: '44px',
  container: '1200px',

  zIndex: {
    dropdown: 100,
    sticky: 200,
    header: 300,
    overlay: 400,
    modal: 1000,
    popover: 1100,
    tooltip: 1200,
  },
}

export type Theme = typeof theme

export type ThemeProps = { theme?: Theme }
