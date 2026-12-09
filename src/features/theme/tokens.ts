// Design tokens: the only place colours, spacing and type sizes are defined.

// Colour roles every palette must provide.
export type Palette = {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  primary: string;
  onPrimary: string; // text/icon colour drawn on top of primary
  danger: string;
  border: string;
};

export const lightPalette: Palette = {
  background: '#F5F7FA',
  surface: '#FFFFFF',
  text: '#111827',
  textMuted: '#6B7280',
  primary: '#0B6E4F', // cricket-pitch green
  onPrimary: '#FFFFFF',
  danger: '#C62828',
  border: '#E5E7EB',
};

export const darkPalette: Palette = {
  background: '#0F1115',
  surface: '#1A1D23',
  text: '#F3F4F6',
  textMuted: '#9CA3AF',
  primary: '#34C38F',
  onPrimary: '#0F1115',
  danger: '#EF5350',
  border: '#2D3139',
};

// Spacing scale in dp.
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

// Corner radius scale in dp.
export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

// Font sizes and weights.
export const typography = {
  caption: { fontSize: 12, fontWeight: '400' },
  body: { fontSize: 16, fontWeight: '400' },
  label: { fontSize: 14, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '700' },
  heading: { fontSize: 28, fontWeight: '700' },
} as const;

// Icon sizes in dp.
export const iconSize = {
  sm: 18,
  md: 24,
  lg: 48,
} as const;

// Minimum touch target (accessibility guideline).
export const minTouch = 48;

export type ThemeMode = 'light' | 'dark';

// Everything a component receives from useTheme().
export type Theme = {
  mode: ThemeMode;
  colors: Palette;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  iconSize: typeof iconSize;
  minTouch: number;
};

// Builds a full theme object for the given mode.
export const buildTheme = (mode: ThemeMode): Theme => ({
  mode,
  colors: mode === 'dark' ? darkPalette : lightPalette,
  spacing,
  radius,
  typography,
  iconSize,
  minTouch,
});
