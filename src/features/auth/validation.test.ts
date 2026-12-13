// Tests the Zod form schemas: valid input passes, bad input fails on the right field.
import { z } from 'zod';

import { loginSchema, registerSchema } from './validation';

// Runs a schema and returns { field: [messages] } so we can check field and message together.
function fieldErrors(schema: z.ZodType, input: unknown): Record<string, string[] | undefined> {
  const result = schema.safeParse(input);
  if (result.success) return {};
  return z.flattenError(result.error).fieldErrors as Record<string, string[] | undefined>;
}

describe('loginSchema', () => {
  const validLogin = { username: 'emilys', password: 'emilyspass' };

  it('accepts valid credentials', () => {
    expect(loginSchema.safeParse(validLogin).success).toBe(true);
  });

  it('trims the username', () => {
    const result = loginSchema.parse({ ...validLogin, username: '  emilys  ' });
    expect(result.username).toBe('emilys');
  });

  it('rejects a short username on the username field', () => {
    const errors = fieldErrors(loginSchema, { ...validLogin, username: 'ab' });
    expect(errors.username).toEqual(['Username must be at least 3 characters']);
    expect(errors.password).toBeUndefined();
  });

  it('counts the username length after trimming', () => {
    const errors = fieldErrors(loginSchema, { ...validLogin, username: '  ab  ' });
    expect(errors.username).toEqual(['Username must be at least 3 characters']);
  });

  it('rejects a short password on the password field', () => {
    const errors = fieldErrors(loginSchema, { ...validLogin, password: '12345' });
    expect(errors.password).toEqual(['Password must be at least 6 characters']);
    expect(errors.username).toBeUndefined();
  });
});

describe('registerSchema', () => {
  const validRegister = {
    firstName: 'Kumar',
    lastName: 'Sangakkara',
    username: 'sanga',
    email: 'sanga@example.com',
    password: 'secret123',
    confirmPassword: 'secret123',
  };

  it('accepts a valid registration', () => {
    expect(registerSchema.safeParse(validRegister).success).toBe(true);
  });

  it('rejects a short username on the username field', () => {
    const errors = fieldErrors(registerSchema, { ...validRegister, username: 'ab' });
    expect(errors.username).toEqual(['Username must be at least 3 characters']);
  });

  it('rejects an invalid email on the email field', () => {
    const errors = fieldErrors(registerSchema, { ...validRegister, email: 'not-an-email' });
    expect(errors.email).toEqual(['Enter a valid email address']);
    expect(errors.username).toBeUndefined();
  });

  it('rejects a short password on the password field', () => {
    const errors = fieldErrors(registerSchema, {
      ...validRegister,
      password: '12345',
      confirmPassword: '12345',
    });
    expect(errors.password).toEqual(['Password must be at least 6 characters']);
  });

  it('puts the mismatch error on confirmPassword, not password', () => {
    const errors = fieldErrors(registerSchema, {
      ...validRegister,
      confirmPassword: 'different1',
    });
    expect(errors.confirmPassword).toEqual(['Passwords do not match']);
    expect(errors.password).toBeUndefined();
  });

  it('requires first and last name', () => {
    const errors = fieldErrors(registerSchema, { ...validRegister, firstName: ' ', lastName: '' });
    expect(errors.firstName).toEqual(['First name is required']);
    expect(errors.lastName).toEqual(['Last name is required']);
  });
});
