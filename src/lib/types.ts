import { Timestamp } from 'firebase/firestore';

// Product Types
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  description: string;
  imageId: string;
  imageUrl?: string;
  customizationOptions: {
    text: boolean;
    colors: boolean;
  };
  stock: number;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type ProductCategory = 'Apparel' | 'Drinkware' | 'Accessories' | 'Sporting Gear' | 'Office';

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  'Apparel',
  'Drinkware',
  'Accessories',
  'Sporting Gear',
  'Office',
] as const;

// Cart Types
export interface CartItem extends Product {
  quantity: number;
  customization?: {
    text?: string;
    color?: string;
  };
}

// Order Types
export interface Order {
  id: string;
  userId?: string;
  customerEmail: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  trackingNumber?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productSlug: string;
  quantity: number;
  price: number;
  customization?: {
    text?: string;
    color?: string;
  };
}

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentStatus =
  | 'pending'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'refunded';

export type PaymentMethod = 'card' | 'paypal' | 'stripe';

export interface Address {
  fullName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

// User Types
export interface User {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: UserRole;
  addresses: Address[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type UserRole = 'customer' | 'admin' | 'super_admin';

// Newsletter Types
export interface NewsletterSubscriber {
  id: string;
  email: string;
  status: 'active' | 'unsubscribed';
  subscribedAt: Timestamp;
  unsubscribedAt?: Timestamp;
}

// Analytics Types
export interface AnalyticsData {
  id: string;
  date: string;
  visitors: number;
  pageViews: number;
  sales: number;
  revenue: number;
  conversionRate: number;
  averageOrderValue: number;
}

export interface ProductAnalytics {
  productId: string;
  views: number;
  addedToCart: number;
  purchased: number;
  revenue: number;
}

// AI Generated Content Types
export interface AIGeneratedImage {
  id: string;
  prompt: string;
  imageUrl: string;
  type: 'hero' | 'product' | 'promotional';
  createdAt: Timestamp;
}

export interface AIGeneratedDescription {
  id: string;
  productId: string;
  description: string;
  createdAt: Timestamp;
}

// Form Types
export interface CheckoutFormData {
  customerEmail: string;
  customerName: string;
  shippingAddress: Address;
  billingAddress: Address;
  sameAsShipping: boolean;
  paymentMethod: PaymentMethod;
}

export interface ProductFormData {
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  description: string;
  imageId: string;
  imageUrl?: string;
  customizationOptions: {
    text: boolean;
    colors: boolean;
  };
  stock: number;
  isActive: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// Search/Filter Types
export interface ProductFilters {
  categories?: ProductCategory[];
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  search?: string;
}

export interface OrderFilters {
  status?: OrderStatus[];
  dateFrom?: Date;
  dateTo?: Date;
  customerId?: string;
}
