import * as z from 'zod';

export const registerSchema = z.object({
  name: z.string().nonempty('Name is required').min(3, 'Name must be at least 3 characters long').max(20, 'Name must be at most 20 characters long'),
  email: z.string().nonempty('Email is required').email('Invalid email address'),
  password: z.string().nonempty('Password is required').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/, 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
  rePassword: z.string().nonempty('Please confirm your password'),
  phone: z.string().nonempty('Phone number is required').regex(/^(20)?01[0125][0-9]{8}$/, 'Invalid phone number'),
}).refine((data) => data.password === data.rePassword, {
  error: 'Passwords do not match',
  path: ['rePassword']
});

export type RegisterValues = z.infer<typeof registerSchema>;