// Provides the current theme to the whole app via React context.
import { createContext, useContext, useMemo, type ReactNode } from 'react';

import { useAppSelector } from '../../store/hooks';
import { selectThemeMode } from './themeSlice';
import { buildTheme, type Theme } from './tokens';

const ThemeContext = createContext<Theme>(buildTheme('light'));

type Props = {
  children: ReactNode;
};

// Must be inside the Redux <Provider>: the mode comes from the theme slice.
export function ThemeProvider({ children }: Props) {
  const mode = useAppSelector(selectThemeMode);
  // Rebuild the theme only when the mode changes.
  const theme = useMemo(() => buildTheme(mode), [mode]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

// Hook used by every component to read tokens.
export const useTheme = (): Theme => useContext(ThemeContext);
