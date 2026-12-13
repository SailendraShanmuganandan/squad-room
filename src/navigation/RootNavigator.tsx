// Chooses what to show based on the auth status in Redux.
import { useMemo } from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  type Theme as NavTheme,
} from '@react-navigation/native';

import { selectAuthStatus } from '../features/auth/authSlice';
import { useDeepLinks } from '../features/share/useDeepLinks';
import { useTheme } from '../features/theme';
import { selectThemeHydrated } from '../features/theme/themeSlice';
import { useAppSelector } from '../store/hooks';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { navigationRef } from './navigationRef';
import { SplashScreen } from './SplashScreen';

export function RootNavigator() {
  const status = useAppSelector(selectAuthStatus);
  const themeHydrated = useAppSelector(selectThemeHydrated);
  const { colors, mode } = useTheme();
  // Deep links are handled here, NOT with NavigationContainer's `linking` prop:
  // the tree below swaps on auth, so links wait as "pending" until logged in.
  const { onNavigationReady } = useDeepLinks();

  // Map our tokens onto React Navigation's theme so headers, tab bar and screen
  // backgrounds switch with the mode. Base theme matches the mode too.
  const navTheme = useMemo<NavTheme>(() => {
    const base = mode === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.danger,
      },
    };
  }, [colors, mode]);

  // Wait for BOTH the session and the saved theme, so the first real screen
  // never flashes in the wrong colours.
  if (status === 'restoring' || !themeHydrated) {
    return <SplashScreen />;
  }

  // Swapping the tree on status change means login/logout need no manual navigation.
  return (
    <NavigationContainer ref={navigationRef} theme={navTheme} onReady={onNavigationReady}>
      {status === 'authenticated' ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
