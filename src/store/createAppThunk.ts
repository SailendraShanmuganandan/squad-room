// createAsyncThunk pre-typed with our state and dispatch, shared by all features.
import { createAsyncThunk } from '@reduxjs/toolkit';

import type { AppDispatch, RootState } from './index';

export const createAppThunk = createAsyncThunk.withTypes<{
  state: RootState;
  dispatch: AppDispatch;
}>();
