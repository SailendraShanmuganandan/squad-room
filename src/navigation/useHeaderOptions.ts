// Shared header styling, so stack and tab headers look identical and follow the theme.
import { useMemo } from 'react';

import { useTheme } from '../features/theme';

export function useHeaderOptions() {
  const { colors, typography } = useTheme();

  return useMemo(
    () => ({
      headerStyle: { backgroundColor: colors.surface },
      headerTintColor: colors.primary, // back arrow and header buttons
      headerTitleStyle: { color: colors.text, fontSize: typography.title.fontSize },
      headerShadowVisible: false,
    }),
    [colors, typography],
  );
}
