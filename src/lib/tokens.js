/**
 * DENEO.AI Design Token System
 * Single source of truth for all design decisions.
 * Every component derives from these values.
 */

// ─── COLOR PALETTE ────────────────────────────────────────────────────────────
export const COLOR = {
  // Backgrounds
  bgBase:      '#050A14',
  bgCard:      '#070B18',
  bgElevated:  '#0D1526',
  bgOverlay:   '#1A2540',

  // Brand
  blue:        '#3B82F6',
  blueBright:  '#60A5FA',
  blueDim:     '#1D4ED8',
  cyan:        '#00D4FF',
  cyanDim:     '#0EA5E9',
  purple:      '#8B5CF6',
  amber:       '#F59E0B',
  emerald:     '#10B981',
  red:         '#EF4444',

  // Text
  textPrimary:   '#F0F4FF',
  textSecondary: '#94A3B8',
  textMuted:     '#475569',
  textDim:       '#334155',

  // Borders
  borderSubtle:  'rgba(59, 130, 246, 0.1)',
  borderDefault: 'rgba(59, 130, 246, 0.18)',
  borderActive:  'rgba(0, 212, 255, 0.4)',
  borderHover:   'rgba(59, 130, 246, 0.28)',
};

// ─── SPACING SCALE ────────────────────────────────────────────────────────────
export const SPACE = {
  0:    '0px',
  1:    '4px',
  2:    '8px',
  3:    '12px',
  4:    '16px',
  5:    '20px',
  6:    '24px',
  7:    '28px',
  8:    '32px',
  10:   '40px',
  12:   '48px',
  14:   '56px',
  16:   '64px',
  20:   '80px',
  24:   '96px',
  28:   '112px',
  32:   '128px',
};

// ─── BORDER RADIUS ────────────────────────────────────────────────────────────
export const RADIUS = {
  sm:   '4px',
  md:   '6px',
  lg:   '8px',
  xl:   '12px',
  '2xl': '16px',
  full: '9999px',
};

// ─── SHADOW & GLOW ────────────────────────────────────────────────────────────
export const SHADOW = {
  panel:     '0 4px 24px rgba(0, 0, 0, 0.4)',
  card:      '0 2px 12px rgba(0, 0, 0, 0.3)',
  cardHover: '0 8px 40px rgba(59, 130, 246, 0.15)',
  glowBlue:  '0 0 20px rgba(59, 130, 246, 0.3)',
  glowCyan:  '0 0 20px rgba(0, 212, 255, 0.25)',
  glowBlueLg:'0 0 40px rgba(59, 130, 246, 0.4)',
  glowCyanLg:'0 0 40px rgba(0, 212, 255, 0.35)',
};

// ─── GLOW INTENSITIES (as opacity-aware colors) ───────────────────────────────
export const GLOW = {
  low:    'rgba(59, 130, 246, 0.08)',
  mid:    'rgba(59, 130, 246, 0.18)',
  high:   'rgba(59, 130, 246, 0.35)',
  cyanLow: 'rgba(0, 212, 255, 0.08)',
  cyanMid: 'rgba(0, 212, 255, 0.18)',
};

// ─── TYPOGRAPHY SCALE ─────────────────────────────────────────────────────────
export const TYPE = {
  // Font families
  sans: "'Inter', ui-sans-serif, system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, 'Courier New', monospace",

  // Size tokens (used as Tailwind class references)
  label:    'text-[10px]',      // 10px — mono labels, tags, status
  caption:  'text-[11px]',      // 11px — section eyebrows, metadata
  small:    'text-xs',          // 12px — helper text, footnotes
  body:     'text-sm',          // 14px — body copy, card descriptions
  base:     'text-base',        // 16px — default prose
  lg:       'text-lg',          // 18px — card titles, subheadings
  xl:       'text-xl',          // 20px — section subheadings
  '2xl':    'text-2xl',         // 24px — section headings
  '3xl':    'text-3xl',         // 30px — page headings
  '4xl':    'text-4xl',         // 36px — display
  display:  'text-5xl md:text-7xl', // Hero display

  // Weight tokens
  normal:   'font-normal',
  medium:   'font-medium',
  semibold: 'font-semibold',
  bold:     'font-bold',
  black:    'font-black',

  // Tracking tokens
  tight:    'tracking-tight',
  normal_t: 'tracking-normal',
  wide:     'tracking-wide',
  wider:    'tracking-wider',
  widest:   'tracking-widest',
};

// ─── MOTION TIMING ────────────────────────────────────────────────────────────
export const MOTION = {
  // Durations (seconds)
  fast:    0.18,
  normal:  0.35,
  slow:    0.55,
  glacial: 0.8,

  // Easing curves
  ease:      [0.25, 0.46, 0.45, 0.94],
  easeOut:   [0.0, 0.0, 0.2, 1.0],
  spring:    { type: 'spring', stiffness: 280, damping: 22 },

  // Stagger children delay
  stagger:   0.1,
  staggerSm: 0.07,

  // Common variants
  fadeUp: {
    hidden: { opacity: 0, y: 20 },
    show:   { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    show:   { opacity: 1 },
  },
  container: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  },
};

// ─── GRID & CONTAINER ─────────────────────────────────────────────────────────
export const GRID = {
  containerSm:  'max-w-3xl mx-auto px-6',
  containerMd:  'max-w-5xl mx-auto px-6',
  containerLg:  'max-w-7xl mx-auto px-6',
  sectionY:     'py-28',
  sectionYSm:   'py-16',
  sectionYLg:   'py-32',
};

// ─── COMPONENT VARIANT RECIPES ────────────────────────────────────────────────
// Pre-composed class strings for reuse across components.
export const RECIPE = {
  // Panel surfaces
  panelBase:     `bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-xl`,
  panelElevated: `bg-[#0D1526] border border-[rgba(59,130,246,0.18)] rounded-xl`,
  panelHover:    `hover:border-[rgba(59,130,246,0.28)] hover:shadow-card-hover transition-all duration-300`,

  // Glass surfaces
  glass:         `bg-[rgba(7,11,24,0.7)] backdrop-blur-[16px] border border-[rgba(59,130,246,0.12)]`,
  glassElevated: `bg-[rgba(13,21,38,0.8)] backdrop-blur-[20px] border border-[rgba(59,130,246,0.18)]`,

  // Mono label eyebrow
  eyebrow:       `font-mono text-[11px] text-[#475569] tracking-widest uppercase`,

  // Section heading
  heading:       `text-3xl md:text-4xl font-black text-white leading-tight tracking-tight`,

  // Card base
  cardBase:      `bg-[#070B18] border border-[rgba(59,130,246,0.1)] rounded-2xl`,
  cardHover:     `hover:border-[rgba(59,130,246,0.28)] hover:shadow-card-hover transition-all duration-300`,
};