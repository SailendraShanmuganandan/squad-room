// Async auth flows that combine secure storage, the API and the slice.
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { AppDispatch, RootState } from '../../store';
import { authApi } from './authApi';
import { clearSession, setUser } from './authSlice';
import { clearToken, getToken } from './tokenStorage';

// createAsyncThunk pre-typed with our state and dispatch.
const createAppThunk = createAsyncThunk.withTypes<{
  state: RootState;
  dispatch: AppDispatch;
}>();

// On app start: if a token is saved, check it with /auth/me.
export const restoreSession = createAppThunk('auth/restoreSession', async (_, { dispatch }) => {
  const token = await getToken();
  if (!token) {
    dispatch(clearSession());
    return;
  }

  try {
    // subscribe: false = one-off request, no cache subscription left behind.
    const user = await dispatch(
      authApi.endpoints.getMe.initiate(token, { subscribe: false }),
    ).unwrap();
    dispatch(setUser(user));
  } catch {
    // Token expired or invalid: forget it.
    await clearToken();
    dispatch(clearSession());
  }
});

// Removes the token, clears the user and drops all cached API data.
export const logout = createAppThunk('auth/logout', async (_, { dispatch }) => {
  await clearToken();
  dispatch(clearSession());
  dispatch(authApi.util.resetApiState());
});
