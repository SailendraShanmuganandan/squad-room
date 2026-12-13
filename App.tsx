// App root: global providers, session restore on launch, then the navigator.
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { restoreSession } from './src/features/auth/authThunks';
import { loadFavourites } from './src/features/favourites/favouritesStorage';
import { ThemeProvider } from './src/features/theme';
import { selectThemeMode } from './src/features/theme/themeSlice';
import { loadTheme } from './src/features/theme/themeStorage';
import { RootNavigator } from './src/navigation/RootNavigator';
import { store } from './src/store';
import { useAppDispatch, useAppSelector } from './src/store/hooks';

// Separate component because hooks like useAppDispatch must be inside <Provider>.
function AppContent() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(selectThemeMode);

  // Once, when the app starts: restore the session (secure storage), load
  // saved favourites and the theme choice (AsyncStorage). All run in parallel.
  useEffect(() => {
    dispatch(restoreSession());
    dispatch(loadFavourites());
    dispatch(loadTheme());
  }, [dispatch]);

  return (
    <>
      <RootNavigator />
      {/* Light icons on a dark app, dark icons on a light app. */}
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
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
