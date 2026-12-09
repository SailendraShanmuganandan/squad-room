// Saves favourites to AsyncStorage and loads them back on app start.
import AsyncStorage from '@react-native-async-storage/async-storage';

import { createAppThunk } from '../../store/createAppThunk';
import { startAppListening } from '../../store/listenerMiddleware';
import { hydrateFavourites } from './favouritesSlice';
import type { FavouriteTeam } from './types';

const STORAGE_KEY = 'squadroom/favourites';
const SAVE_DELAY_MS = 300;

// Type guard: checks a parsed value really looks like a FavouriteTeam.
const isFavouriteTeam = (value: unknown): value is FavouriteTeam =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  typeof value.id === 'string' &&
  'name' in value &&
  typeof value.name === 'string' &&
  'addedAt' in value &&
  typeof value.addedAt === 'number';

// Reads storage. Missing, unreadable or corrupt data all mean "no favourites".
async function readFavourites(): Promise<FavouriteTeam[]> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    if (!json) return [];
    const parsed: unknown = JSON.parse(json);
    return Array.isArray(parsed) ? parsed.filter(isFavouriteTeam) : [];
  } catch {
    return [];
  }
}

// Dispatched once on app start. Always ends with hydrated = true.
export const loadFavourites = createAppThunk('favourites/load', async (_, { dispatch }) => {
  dispatch(hydrateFavourites(await readFavourites()));
});

// Registers the auto-save listener. Called once when the store is created.
export function startFavouritesPersistence() {
  startAppListening({
    // Only when favourites changed AND storage has been read. Saving before
    // hydration would overwrite the saved list with an empty one.
    predicate: (_action, current, previous) =>
      current.favourites.hydrated && current.favourites.items !== previous.favourites.items,
    effect: async (_action, listenerApi) => {
      // Debounce: rapid taps cancel the earlier save, so only the last one writes.
      listenerApi.cancelActiveListeners();
      await listenerApi.delay(SAVE_DELAY_MS);

      const items = Object.values(listenerApi.getState().favourites.items);
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        // Storage full or unavailable: the in-memory list still works this session.
      }
    },
  });
}
