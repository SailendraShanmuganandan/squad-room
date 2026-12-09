// App root: global providers, session restore on launch, then the navigator.
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { restoreSession } from './src/features/auth/authThunks';
import { loadFavourites } from './src/features/favourites/favouritesStorage';
import { ThemeProvider } from './src/features/theme';
import { RootNavigator } from './src/navigation/RootNavigator';
import { store } from './src/store';
import { useAppDispatch } from './src/store/hooks';

// Separate component because hooks like useAppDispatch must be inside <Provider>.
function AppContent() {
  const dispatch = useAppDispatch();

  // Once, when the app starts: restore the session (secure storage)
  // and load saved favourites (AsyncStorage). Both run in parallel.
  useEffect(() => {
    dispatch(restoreSession());
    dispatch(loadFavourites());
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
