// Tests that every kind of API error becomes a short, user-friendly message.
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { getErrorMessage } from './getErrorMessage';

const RATE_LIMITED = 'Too many requests. Please wait a moment and retry.';
const FALLBACK = 'Something went wrong. Please try again.';

describe('getErrorMessage', () => {
  it("shows DummyJSON's invalid credentials message", () => {
    const error: FetchBaseQueryError = { status: 400, data: { message: 'Invalid credentials' } };
    expect(getErrorMessage(error)).toBe('Invalid credentials');
  });

  it('explains a network error', () => {
    const error: FetchBaseQueryError = { status: 'FETCH_ERROR', error: 'TypeError: Network request failed' };
    expect(getErrorMessage(error)).toBe('Check your internet connection');
  });

  it('treats HTTP 429 as rate limiting', () => {
    const error: FetchBaseQueryError = { status: 429, data: null };
    expect(getErrorMessage(error)).toBe(RATE_LIMITED);
  });

  it('treats the plain-text "error code: 1015" body as rate limiting', () => {
    const error: FetchBaseQueryError = {
      status: 'PARSING_ERROR',
      originalStatus: 200,
      data: 'error code: 1015',
      error: 'SyntaxError: JSON Parse error',
    };
    expect(getErrorMessage(error)).toBe(RATE_LIMITED);
  });

  it('uses the fallback for other non-JSON bodies', () => {
    const error: FetchBaseQueryError = {
      status: 'PARSING_ERROR',
      originalStatus: 502,
      data: '<html>Bad Gateway</html>',
      error: 'SyntaxError',
    };
    expect(getErrorMessage(error)).toBe(FALLBACK);
  });

  it('uses the fallback for an HTTP error without a message', () => {
    expect(getErrorMessage({ status: 500, data: 'oops' })).toBe(FALLBACK);
  });

  it('reads the message from a SerializedError (e.g. from .unwrap())', () => {
    expect(getErrorMessage({ message: 'Token expired' })).toBe('Token expired');
  });

  it('uses the fallback for unknown values', () => {
    expect(getErrorMessage(undefined)).toBe(FALLBACK);
    expect(getErrorMessage('boom')).toBe(FALLBACK);
  });
});
