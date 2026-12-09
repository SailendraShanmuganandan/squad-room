// Chooses what to show based on the auth status in Redux.
import { useMemo } from 'react';
import { DefaultTheme, NavigationContainer, type Theme as NavTheme } from '@react-navigation/native';

import { selectAuthStatus } from '../features/auth/authSlice';
import { useTheme } from '../features/theme';
import { useAppSelector } from '../store/hooks';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { SplashScreen } from './SplashScreen';

export function RootNavigator() {
  const status = useAppSelector(selectAuthStatus);
  const { colors, mode } = useTheme();

  // Map our tokens onto React Navigation's theme so screen backgrounds match.
  const navTheme = useMemo<NavTheme>(
    () => ({
      ...DefaultTheme,
      dark: mode === 'dark',
      colors: {
        ...DefaultTheme.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.danger,
      },
    }),
    [colors, mode],
  );

  // Still checking secure storage: no navigator yet.
  if (status === 'restoring') {
    return <SplashScreen />;
  }

  // Swapping the tree on status change means login/logout need no manual navigation.
  return (
    <NavigationContainer theme={navTheme}>
      {status === 'authenticated' ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
