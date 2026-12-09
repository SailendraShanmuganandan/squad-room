// App root: global providers, session restore on launch, then the navigator.
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { restoreSession } from './src/features/auth/authThunks';
import { ThemeProvider } from './src/features/theme';
import { RootNavigator } from './src/navigation/RootNavigator';
import { store } from './src/store';
import { useAppDispatch } from './src/store/hooks';

// Separate component because hooks like useAppDispatch must be inside <Provider>.
function AppContent() {
  const dispatch = useAppDispatch();

  // Check secure storage for a saved session once, when the app starts.
  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <>
      <RootNavigator />
      <StatusBar style="auto" />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}
