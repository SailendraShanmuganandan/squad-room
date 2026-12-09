// Zod 4 schemas for the auth forms; types are inferred so forms and schemas never drift.
import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().trim().min(3, { error: 'Username must be at least 3 characters' }),
  password: z.string().min(6, { error: 'Password must be at least 6 characters' }),
});

export const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, { error: 'First name is required' }),
    lastName: z.string().trim().min(1, { error: 'Last name is required' }),
    username: z.string().trim().min(3, { error: 'Username must be at least 3 characters' }),
    email: z.email({ error: 'Enter a valid email address' }),
    password: z.string().min(6, { error: 'Password must be at least 6 characters' }),
    confirmPassword: z.string().min(1, { error: 'Please confirm your password' }),
  })
  // Cross-field check; path puts the error on the confirmPassword field.
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
