// The single Redux store: slices for app state, RTK Query reducers for server data.
import { configureStore } from '@reduxjs/toolkit';

import { authApi } from '../features/auth/authApi';
import authSlice from '../features/auth/authSlice';
import { teamsApi } from '../features/teams/teamsApi';

export const store = configureStore({
  reducer: {
    [authSlice.reducerPath]: authSlice.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [teamsApi.reducerPath]: teamsApi.reducer,
  },
  // RTK Query middleware handles caching, refetching and request lifecycles.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, teamsApi.middleware),
});

// Types inferred from the store, used by typed hooks and thunks.
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
