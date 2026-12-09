// Chooses what to show based on the auth status in Redux.
import { NavigationContainer } from '@react-navigation/native';

import { selectAuthStatus } from '../features/auth/authSlice';
import { useAppSelector } from '../store/hooks';
import { AuthStack } from './AuthStack';
import { SplashScreen } from './SplashScreen';
import { TempHomeScreen } from './TempHomeScreen';

export function RootNavigator() {
  const status = useAppSelector(selectAuthStatus);

  // Still checking secure storage: no navigator yet.
  if (status === 'restoring') {
    return <SplashScreen />;
  }

  // Swapping the tree on status change means login/logout need no manual navigation.
  return (
    <NavigationContainer>
      {status === 'authenticated' ? <TempHomeScreen /> : <AuthStack />}
    </NavigationContainer>
  );
}
