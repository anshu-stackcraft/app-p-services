// Theme constants — Apple HIG Design System
export const Colors = {
  // Light Mode
  primary:    '#D946EF',
  success:    '#34C759',
  danger:     '#FF3B30',
  warning:    '#FB923C',
  purple:     '#C026D3',
  pink:       '#EC4899',
  indigo:     '#FF8A5B',
  teal:       '#30B0C7',
  yellow:     '#FACC15',
  gray:       '#A19185',
  // Dark Mode
  primaryDark:   '#0A84FF',
  successDark:   '#30D158',
  dangerDark:    '#FF453A',
  warningDark:   '#FF9F0A',
  purpleDark:    '#BF5AF2',
  pinkDark:      '#FF375F',
  indigoDark:    '#5E5CE6',
  tealDark:      '#40C8E0',
  yellowDark:    '#FFD60A',
  // Backgrounds
  bg:            '#FFF8F3',
  card:          '#FFFFFF',
  surface:       '#FFF1E8',
  border:        '#F1DDD2',
  // Text
  textPrimary:   '#241F1B',
  textSecondary: '#4D433C',
  textTertiary:  '#7C6F65',
  textPlaceholder:'#A19185',
  white:         '#FFFFFF',
  black:         '#000000',
};

export const Spacing = {
  xs:  4,  sm:  8,  md: 16,
  lg: 24,  xl: 32,  xxl: 48,
};

export const Radius = {
  sm:   8,  md:  14,  lg: 16,
  card: 24, pill: 999,
};

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 40,
    elevation: 12,
  },
  blue: {
    shadowColor: '#D946EF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
};

export const Typography = {
  largeTitle:  { fontSize: 34, fontWeight: '700', letterSpacing: 0.37 },
  title1:      { fontSize: 28, fontWeight: '700', letterSpacing: 0.36 },
  title2:      { fontSize: 22, fontWeight: '700', letterSpacing: 0.35 },
  title3:      { fontSize: 20, fontWeight: '600', letterSpacing: 0.38 },
  headline:    { fontSize: 17, fontWeight: '600', letterSpacing: -0.41 },
  body:        { fontSize: 17, fontWeight: '400', letterSpacing: -0.41 },
  callout:     { fontSize: 16, fontWeight: '400', letterSpacing: -0.32 },
  subheadline: { fontSize: 15, fontWeight: '400', letterSpacing: -0.24 },
  footnote:    { fontSize: 13, fontWeight: '400', letterSpacing: -0.08 },
  caption1:    { fontSize: 12, fontWeight: '400', letterSpacing: 0 },
  caption2:    { fontSize: 11, fontWeight: '400', letterSpacing: 0.07 },
};
