// Redux slice for saved teams. Keyed by team id so lookups and toggles are instant.
import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { FavouriteTeam } from './types';

type FavouritesState = {
  items: Record<string, FavouriteTeam>;
  hydrated: boolean; // true once saved favourites have been loaded from storage
};

const initialState: FavouritesState = {
  items: {},
  hydrated: false,
};

// Memoised: only re-sorts when `items` changes, so screens do not re-render needlessly.
const selectSortedFavourites = createSelector(
  [(state: FavouritesState) => state.items],
  (items) => Object.values(items).sort((a, b) => b.addedAt - a.addedAt), // newest first
);

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    // Adds the team if missing, removes it if already saved.
    toggleFavourite(state, action: PayloadAction<FavouriteTeam>) {
      const team = action.payload;
      if (state.items[team.id]) {
        delete state.items[team.id];
      } else {
        state.items[team.id] = team;
      }
    },
    removeFavourite(state, action: PayloadAction<string>) {
      delete state.items[action.payload];
    },
    // Loads saved favourites. Anything toggled before loading finished is kept on top.
    hydrateFavourites(state, action: PayloadAction<FavouriteTeam[]>) {
      const loaded: Record<string, FavouriteTeam> = {};
      for (const team of action.payload) {
        loaded[team.id] = team;
      }
      state.items = { ...loaded, ...state.items };
      state.hydrated = true;
    },
  },
  selectors: {
    selectFavouriteList: selectSortedFavourites,
    selectIsFavourite: (state, id: string) => id in state.items,
    selectFavouritesHydrated: (state) => state.hydrated,
  },
});

export const { toggleFavourite, removeFavourite, hydrateFavourites } = favouritesSlice.actions;
export const { selectFavouriteList, selectIsFavourite, selectFavouritesHydrated } =
  favouritesSlice.selectors;
export default favouritesSlice;
