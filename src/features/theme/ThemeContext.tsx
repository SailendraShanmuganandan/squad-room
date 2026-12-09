// Provides the current theme to the whole app via React context.
import { createContext, useContext, useMemo, type ReactNode } from 'react';

import { buildTheme, type Theme, type ThemeMode } from './tokens';

const ThemeContext = createContext<Theme>(buildTheme('light'));

type Props = {
  // Fixed to 'light' for now; later this will come from the dark-mode toggle.
  mode?: ThemeMode;
  children: ReactNode;
};

export function ThemeProvider({ mode = 'light', children }: Props) {
  // Rebuild the theme only when the mode changes.
  const theme = useMemo(() => buildTheme(mode), [mode]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

// Hook used by every component to read tokens.
export const useTheme = (): Theme => useContext(ThemeContext);
