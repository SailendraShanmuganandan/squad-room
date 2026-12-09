// Holds a team id from an incoming link until the app is ready to open it
// (e.g. the user must log in first, or the session is still being restored).
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type DeepLinkState = {
  pendingTeamId: string | null;
};

const initialState: DeepLinkState = {
  pendingTeamId: null,
};

const deepLinkSlice = createSlice({
  name: 'deepLink',
  initialState,
  reducers: {
    setPendingTeamId(state, action: PayloadAction<string>) {
      state.pendingTeamId = action.payload;
    },
    clearPendingTeamId(state) {
      state.pendingTeamId = null;
    },
  },
  selectors: {
    selectPendingTeamId: (state) => state.pendingTeamId,
  },
});

export const { setPendingTeamId, clearPendingTeamId } = deepLinkSlice.actions;
export const { selectPendingTeamId } = deepLinkSlice.selectors;
export default deepLinkSlice;
