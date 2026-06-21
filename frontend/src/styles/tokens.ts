export const brand = {
  name: 'TRAVELMATE',
  tagline: 'Designed For The Journey.',
  description: 'Premium luxury travel luggage and accessories crafted for modern explorers.',
  url: import.meta.env.VITE_APP_URL ?? 'https://travelmate.com',
} as const;

export const colors = {
  primary: '#0A0A0A',
  secondary: '#151515',
  luxuryGold: '#C9A86A',
  luxuryGoldLight: '#D4BC8A',
  luxuryGoldDark: '#A88B4A',
  ivory: '#F7F4EF',
  ivoryDark: '#EBE6DD',
  muted: '#A0A0A0',
  mutedDark: '#6B6B6B',
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  surface: '#FFFFFF',
  surfaceElevated: '#FAFAFA',
  border: '#E5E5E5',
  borderSubtle: '#F0F0F0',
} as const;

export const typography = {
  display: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '4.5rem',
    lineHeight: 1.05,
    letterSpacing: '-0.02em',
    fontWeight: 400,
  },
  h1: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '3rem',
    lineHeight: 1.1,
    letterSpacing: '-0.02em',
    fontWeight: 400,
  },
  h2: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '2.25rem',
    lineHeight: 1.15,
    letterSpacing: '-0.01em',
    fontWeight: 500,
  },
  h3: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '1.5rem',
    lineHeight: 1.25,
    letterSpacing: '-0.01em',
    fontWeight: 500,
  },
  h4: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '1.125rem',
    lineHeight: 1.35,
    fontWeight: 500,
  },
  bodyLg: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '1.125rem',
    lineHeight: 1.6,
    fontWeight: 400,
  },
  body: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '1rem',
    lineHeight: 1.6,
    fontWeight: 400,
  },
  caption: {
    fontFamily: "'Inter', system-ui, sans-serif",
    fontSize: '0.75rem',
    lineHeight: 1.5,
    letterSpacing: '0.04em',
    fontWeight: 400,
  },
} as const;

export const spacing = {
  section: '7.5rem',
  sectionSm: '5rem',
} as const;

export const shadows = {
  sm: '0 1px 2px rgba(10, 10, 10, 0.04)',
  md: '0 4px 12px rgba(10, 10, 10, 0.06)',
  lg: '0 8px 24px rgba(10, 10, 10, 0.08)',
  xl: '0 16px 48px rgba(10, 10, 10, 0.12)',
  luxury: '0 20px 60px rgba(10, 10, 10, 0.15)',
} as const;

export const transitions = {
  easeLuxury: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;
