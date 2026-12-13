// Tests the favourites reducer and selectors without a store: reducers are pure functions.
import type { UnknownAction } from '@reduxjs/toolkit';

import favouritesSlice, {
  hydrateFavourites,
  removeFavourite,
  selectFavouriteList,
  selectFavouritesHydrated,
  selectIsFavourite,
  toggleFavourite,
} from './favouritesSlice';
import type { FavouriteTeam } from './types';

const reducer = favouritesSlice.reducer;
type State = ReturnType<typeof reducer>;

// Builds a FavouriteTeam with sensible defaults.
const team = (id: string, addedAt: number): FavouriteTeam => ({
  id,
  name: `Team ${id}`,
  badge: null,
  country: 'Sri Lanka',
  league: null,
  addedAt,
});

// Applies actions in order, starting from the initial state.
const run = (...actions: UnknownAction[]): State =>
  actions.reduce<State>((state, action) => reducer(state, action), reducer(undefined, { type: '@@init' }));

// Slice selectors expect the root state, where this slice lives under "favourites".
const root = (state: State) => ({ favourites: state });

describe('favouritesSlice', () => {
  it('starts empty and not hydrated', () => {
    const state = run();
    expect(state.items).toEqual({});
    expect(selectFavouritesHydrated(root(state))).toBe(false);
  });

  it('toggle adds a team, then removes it', () => {
    const colombo = team('1', 100);

    const added = run(toggleFavourite(colombo));
    expect(added.items['1']).toEqual(colombo);

    const removed = reducer(added, toggleFavourite(colombo));
    expect(removed.items['1']).toBeUndefined();
  });

  it('removeFavourite deletes only that team', () => {
    const state = run(toggleFavourite(team('1', 100)), toggleFavourite(team('2', 200)), removeFavourite('1'));
    expect(Object.keys(state.items)).toEqual(['2']);
  });

  it('removeFavourite with an unknown id changes nothing', () => {
    const state = run(toggleFavourite(team('1', 100)), removeFavourite('999'));
    expect(Object.keys(state.items)).toEqual(['1']);
  });

  it('hydrateFavourites loads saved teams and marks hydrated', () => {
    const state = run(hydrateFavourites([team('1', 100), team('2', 200)]));
    expect(Object.keys(state.items).sort()).toEqual(['1', '2']);
    expect(selectFavouritesHydrated(root(state))).toBe(true);
  });

  it('hydrateFavourites keeps teams toggled before loading finished', () => {
    const early = team('3', 300);
    const state = run(toggleFavourite(early), hydrateFavourites([team('1', 100)]));
    expect(state.items['3']).toEqual(early);
    expect(state.items['1']).toBeDefined();
  });

  it('selectFavouriteList is ordered newest first', () => {
    const state = run(
      toggleFavourite(team('old', 100)),
      toggleFavourite(team('new', 300)),
      toggleFavourite(team('mid', 200)),
    );
    expect(selectFavouriteList(root(state)).map((t) => t.id)).toEqual(['new', 'mid', 'old']);
  });

  it('selectIsFavourite reflects whether a team is saved', () => {
    const state = run(toggleFavourite(team('1', 100)));
    expect(selectIsFavourite(root(state), '1')).toBe(true);
    expect(selectIsFavourite(root(state), '2')).toBe(false);
  });
});
