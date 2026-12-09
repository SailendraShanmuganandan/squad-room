// Types for DummyJSON auth requests/responses and our stored user.

// The user fields the app keeps in Redux (no token, no password).
export type AuthUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
};

export type LoginRequest = {
  username: string;
  password: string;
};

// POST /auth/login response (refreshToken and gender are ignored).
export type LoginResponse = AuthUser & {
  accessToken: string;
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};

// POST /users/add response: we only read the fields we need.
export type RegisterResponse = Pick<AuthUser, 'id' | 'firstName' | 'lastName' | 'username' | 'email'>;

// GET /auth/me returns the full user; AuthUser fields are a subset of it.
export type MeResponse = AuthUser;
