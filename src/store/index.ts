// The single Redux store: slices for app state, RTK Query reducers for server data.
import { configureStore } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/authApi';
import authSlice from '../features/auth/authSlice';
import favouritesSlice from '../features/favourites/favouritesSlice';
import { startFavouritesPersistence } from '../features/favourites/favouritesStorage';
import deepLinkSlice from '../features/share/deepLinkSlice';
import { teamsApi } from '../features/teams/teamsApi';
import themeSlice from '../features/theme/themeSlice';
import { startThemePersistence } from '../features/theme/themeStorage';
import { listenerMiddleware } from './listenerMiddleware';

export const store = configureStore({
  reducer: {
    [authSlice.reducerPath]: authSlice.reducer,
    [favouritesSlice.reducerPath]: favouritesSlice.reducer,
    [deepLinkSlice.reducerPath]: deepLinkSlice.reducer,
    [themeSlice.reducerPath]: themeSlice.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [teamsApi.reducerPath]: teamsApi.reducer,
  },
  // Listener middleware goes first (RTK recommendation), then RTK Query's
  // middleware for caching, refetching and request lifecycles.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(authApi.middleware, teamsApi.middleware),
});

// Start side-effect listeners (auto-save favourites and theme).
startFavouritesPersistence();
startThemePersistence();

// Types inferred from the store, used by typed hooks and thunks.
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
