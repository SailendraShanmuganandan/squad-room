// Listener middleware: runs side effects (like saving to storage) in response to state changes.
import { createListenerMiddleware } from '@reduxjs/toolkit';

import type { AppDispatch, RootState } from './index';

export const listenerMiddleware = createListenerMiddleware();

// Typed version, so listeners see our real state shape.
export const startAppListening = listenerMiddleware.startListening.withTypes<
  RootState,
  AppDispatch
>();
