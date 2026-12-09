// Turns any RTK Query / Redux error into a short message a user can understand.
import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

const FALLBACK = 'Something went wrong. Please try again.';
const RATE_LIMITED = 'Too many requests. Please wait a moment and retry.';

// Type guard: errors from fetchBaseQuery always have a `status` field.
const isFetchBaseQueryError = (error: unknown): error is FetchBaseQueryError =>
  typeof error === 'object' && error !== null && 'status' in error;

// Type guard: SerializedError has an optional string `message`.
const isSerializedError = (error: unknown): error is SerializedError =>
  typeof error === 'object' && error !== null && 'message' in error;

// Reads { message: "..." } from a response body, e.g. DummyJSON errors.
const messageFromBody = (data: unknown): string | null => {
  if (typeof data === 'object' && data !== null && 'message' in data) {
    const { message } = data;
    return typeof message === 'string' ? message : null;
  }
  return null;
};

// Accepts `unknown` so it also works with errors caught from .unwrap().
export function getErrorMessage(error: unknown): string {
  if (isFetchBaseQueryError(error)) {
    switch (error.status) {
      case 'FETCH_ERROR':
        return 'Check your internet connection';
      case 'TIMEOUT_ERROR':
        return 'The request timed out. Please try again.';
      case 'PARSING_ERROR':
        // Server sent non-JSON, e.g. TheSportsDB's "error code: 1015" rate limit.
        return error.data.includes('1015') ? RATE_LIMITED : FALLBACK;
      case 'CUSTOM_ERROR':
        return error.error;
      default:
        // 429 = "Too Many Requests" (rate limit sent as a proper HTTP status).
        if (error.status === 429) return RATE_LIMITED;
        // Other HTTP errors: prefer the server's own message.
        return messageFromBody(error.data) ?? FALLBACK;
    }
  }

  if (isSerializedError(error) && error.message) {
    return error.message;
  }

  return FALLBACK;
}
