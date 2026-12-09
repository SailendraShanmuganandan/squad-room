// Redux slice holding who is logged in and whether the session is still being restored.
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AuthUser } from './types';

export type AuthStatus = 'restoring' | 'authenticated' | 'unauthenticated';

type AuthState = {
  user: AuthUser | null;
  status: AuthStatus;
};

// Starts as 'restoring' until restoreSession has checked secure storage.
const initialState: AuthState = {
  user: null,
  status: 'restoring',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Called after a successful login or session restore.
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.status = 'authenticated';
    },
    // Called on logout or when the saved token is invalid.
    clearSession(state) {
      state.user = null;
      state.status = 'unauthenticated';
    },
  },
  selectors: {
    selectUser: (state) => state.user,
    selectAuthStatus: (state) => state.status,
    selectIsAuthenticated: (state) => state.status === 'authenticated',
  },
});

export const { setUser, clearSession } = authSlice.actions;
export const { selectUser, selectAuthStatus, selectIsAuthenticated } = authSlice.selectors;
export default authSlice;
