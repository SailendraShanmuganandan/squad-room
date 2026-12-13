// Redux slice for light/dark mode.
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { Appearance } from 'react-native';

import type { ThemeMode } from './tokens';

type ThemeState = {
  mode: ThemeMode;
  hydrated: boolean; // true once the saved choice has been read from storage
};

// Device setting right now. Appearance.getColorScheme() is the non-hook version
// of useColorScheme(), needed here because reducers and thunks cannot use hooks.
export const getDeviceMode = (): ThemeMode =>
  Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';

// Starting from the device setting means even the splash has the right colours.
const initialState: ThemeState = {
  mode: getDeviceMode(),
  hydrated: false,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    // User flipped the switch.
    setMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
    // Saved choice loaded. null = nothing saved yet, so keep the device setting.
    hydrateTheme(state, action: PayloadAction<ThemeMode | null>) {
      if (action.payload) state.mode = action.payload;
      state.hydrated = true;
    },
  },
  selectors: {
    selectThemeMode: (state) => state.mode,
    selectThemeHydrated: (state) => state.hydrated,
  },
});

export const { setMode, hydrateTheme } = themeSlice.actions;
export const { selectThemeMode, selectThemeHydrated } = themeSlice.selectors;
export default themeSlice;
