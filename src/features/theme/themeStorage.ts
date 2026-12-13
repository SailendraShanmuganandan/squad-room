// Saves the light/dark choice to AsyncStorage and loads it on app start.
import AsyncStorage from '@react-native-async-storage/async-storage';

import { createAppThunk } from '../../store/createAppThunk';
import { startAppListening } from '../../store/listenerMiddleware';
import { hydrateTheme } from './themeSlice';
import type { ThemeMode } from './tokens';

const STORAGE_KEY = 'squadroom/theme';

const isThemeMode = (value: unknown): value is ThemeMode =>
  value === 'light' || value === 'dark';

// Dispatched once on app start. Missing or invalid data -> null, which keeps
// the device colour scheme (first launch). Always ends with hydrated = true.
export const loadTheme = createAppThunk('theme/load', async (_, { dispatch }) => {
  let saved: ThemeMode | null = null;
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEY);
    saved = isThemeMode(value) ? value : null;
  } catch {
    saved = null;
  }
  dispatch(hydrateTheme(saved));
});

// Auto-save listener (same pattern as favourites). Called once when the store is created.
export function startThemePersistence() {
  startAppListening({
    // Only after hydration, and only when the mode actually changed: saving
    // earlier would overwrite the user's saved choice with the default.
    predicate: (_action, current, previous) =>
      current.theme.hydrated && current.theme.mode !== previous.theme.mode,
    effect: async (_action, listenerApi) => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, listenerApi.getState().theme.mode);
      } catch {
        // Not saved: the switch still works for this session.
      }
    },
  });
}
