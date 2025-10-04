import { z } from 'zod';
import { PRODUCT_CATEGORIES } from './types';

// Auth validations
export const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  displayName: z.string().min(2, 'Name must be at least 2 characters').optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const resetPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

// Address validations
export const addressSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  addressLine1: z.string().min(5, 'Address is required'),
  addressLine2: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, 'Invalid ZIP code'),
  country: z.string().min(2, 'Country is required'),
  phone: z.string().regex(/^\+?[\d\s\-()]+$/, 'Invalid phone number'),
});

// Checkout validations
export const checkoutSchema = z.object({
  customerEmail: z.string().email('Invalid email address'),
  customerName: z.string().min(2, 'Name is required'),
  shippingAddress: addressSchema,
  billingAddress: addressSchema,
  sameAsShipping: z.boolean().default(true),
  paymentMethod: z.enum(['card', 'paypal', 'stripe']),
});

// Product validations
export const productSchema = z.object({
  name: z.string().min(3, 'Product name must be at least 3 characters'),
  slug: z.string()
    .min(3, 'Slug must be at least 3 characters')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase with hyphens only'),
  category: z.enum(PRODUCT_CATEGORIES as [string, ...string[]]),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  imageId: z.string().min(1, 'Image ID is required'),
  imageUrl: z.string().url('Invalid image URL').optional(),
  customizationOptions: z.object({
    text: z.boolean(),
    colors: z.boolean(),
  }),
  stock: z.number().int().min(0, 'Stock cannot be negative'),
  isActive: z.boolean().default(true),
});

// Newsletter validations
export const newsletterSchema = z.object({
  email: z.string().email('Invalid email address'),
});

// Contact form validations
export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

// Review validations
export const reviewSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  rating: z.number().int().min(1).max(5, 'Rating must be between 1 and 5'),
  title: z.string().min(5, 'Review title must be at least 5 characters'),
  comment: z.string().min(10, 'Review comment must be at least 10 characters'),
  displayName: z.string().min(2, 'Name is required'),
});

// Admin login validation
export const adminLoginSchema = z.object({
  password: z.string().min(1, 'Password is required'),
});

// Tracking number validation
export const trackingNumberSchema = z.object({
  trackingNumber: z.string().min(5, 'Tracking number must be at least 5 characters'),
});

// Type exports
export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
export type TrackingNumberInput = z.infer<typeof trackingNumberSchema>;
