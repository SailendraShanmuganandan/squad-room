// RTK Query endpoints for DummyJSON authentication.
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { setUser } from './authSlice';
import { saveToken } from './tokenStorage';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  MeResponse,
  RegisterRequest,
  RegisterResponse,
} from './types';

// Copies only the fields we keep, dropping the token and anything else.
const toAuthUser = (u: AuthUser): AuthUser => ({
  id: u.id,
  username: u.username,
  firstName: u.firstName,
  lastName: u.lastName,
  email: u.email,
  image: u.image,
});

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: '/auth/login',
        method: 'POST',
        body: { ...body, expiresInMins: 60 },
      }),
      // Runs alongside the request: on success, persist the token and store the user.
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          await saveToken(data.accessToken);
          dispatch(setUser(toAuthUser(data)));
        } catch {
          // Failed login: the screen reads the error from the mutation result.
        }
      },
    }),

    // Simulated: DummyJSON returns the new user but does not persist it.
    register: build.mutation<RegisterResponse, RegisterRequest>({
      query: (body) => ({ url: '/users/add', method: 'POST', body }),
    }),

    // Validates a saved token and returns the current user.
    getMe: build.query<AuthUser, string>({
      query: (token) => ({
        url: '/auth/me',
        headers: { Authorization: `Bearer ${token}` },
      }),
      transformResponse: (res: MeResponse) => toAuthUser(res),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetMeQuery } = authApi;
