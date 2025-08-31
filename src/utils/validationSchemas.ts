import { z } from 'zod';

// Common validation rules
export const commonRules = {
  email: z.string().email('Please enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  phone: z.string()
    .regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number'),
  url: z.string().url('Please enter a valid URL'),
  required: (message: string) => z.string().min(1, message),
  optionalString: z.string().optional(),
  positiveNumber: z.number().positive('Must be a positive number'),
  nonNegativeNumber: z.number().min(0, 'Cannot be negative'),
  price: z.number().min(0, 'Price cannot be negative').multipleOf(0.01, 'Price must have at most 2 decimal places'),
  percentage: z.number().min(0, 'Cannot be negative').max(100, 'Cannot exceed 100%'),
};

// User validation schemas
export const authSchemas = {
  login: z.object({
    email: commonRules.email,
    password: z.string().min(1, 'Password is required'),
    rememberMe: z.boolean().optional(),
  }),

  register: z.object({
    firstName: commonRules.required('First name is required'),
    lastName: commonRules.required('Last name is required'),
    email: commonRules.email,
    password: commonRules.password,
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine(val => val, 'You must accept the terms and conditions'),
  }).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  }),

  forgotPassword: z.object({
    email: commonRules.email,
  }),

  resetPassword: z.object({
    password: commonRules.password,
    confirmPassword: z.string(),
    token: z.string().min(1, 'Invalid reset token'),
  }).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  }),

  changePassword: z.object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: commonRules.password,
    confirmPassword: z.string(),
  }).refine(data => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  }),
};

// Profile validation schemas
export const profileSchemas = {
  updateProfile: z.object({
    firstName: commonRules.required('First name is required'),
    lastName: commonRules.required('Last name is required'),
    email: commonRules.email,
    phone: commonRules.phone.optional(),
    dateOfBirth: z.string().optional(),
    bio: z.string().max(500, 'Bio cannot exceed 500 characters').optional(),
  }),

  address: z.object({
    firstName: commonRules.required('First name is required'),
    lastName: commonRules.required('Last name is required'),
    company: commonRules.optionalString,
    address1: commonRules.required('Address is required'),
    address2: commonRules.optionalString,
    city: commonRules.required('City is required'),
    state: commonRules.required('State is required'),
    postalCode: commonRules.required('Postal code is required'),
    country: commonRules.required('Country is required'),
    phone: commonRules.phone.optional(),
    isDefault: z.boolean().optional(),
  }),
};

// Product validation schemas
export const productSchemas = {
  product: z.object({
    name: commonRules.required('Product name is required'),
    description: commonRules.required('Description is required'),
    shortDescription: z.string().max(200, 'Short description cannot exceed 200 characters').optional(),
    sku: commonRules.required('SKU is required'),
    price: commonRules.price,
    comparePrice: commonRules.price.optional(),
    cost: commonRules.price.optional(),
    trackQuantity: z.boolean(),
    quantity: z.number().int().min(0, 'Quantity cannot be negative'),
    weight: commonRules.nonNegativeNumber.optional(),
    status: z.enum(['active', 'draft', 'archived']),
    visibility: z.enum(['public', 'private']),
    categoryId: z.string().min(1, 'Category is required'),
    tags: z.array(z.string()).optional(),
    images: z.array(z.string()).optional(),
    variants: z.array(z.object({
      name: z.string(),
      values: z.array(z.string()),
    })).optional(),
    seo: z.object({
      title: z.string().max(60, 'SEO title cannot exceed 60 characters').optional(),
      description: z.string().max(160, 'SEO description cannot exceed 160 characters').optional(),
      keywords: z.array(z.string()).optional(),
    }).optional(),
  }),

  category: z.object({
    name: commonRules.required('Category name is required'),
    description: z.string().optional(),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase letters, numbers, and hyphens only'),
    parentId: z.string().optional(),
    image: z.string().optional(),
    isActive: z.boolean(),
    sortOrder: z.number().int().min(0),
    seo: z.object({
      title: z.string().max(60).optional(),
      description: z.string().max(160).optional(),
      keywords: z.array(z.string()).optional(),
    }).optional(),
  }),
};

// Order validation schemas
export const orderSchemas = {
  checkout: z.object({
    items: z.array(z.object({
      productId: z.string(),
      quantity: z.number().int().positive(),
      variantId: z.string().optional(),
    })).min(1, 'Cart cannot be empty'),
    shippingAddress: profileSchemas.address,
    billingAddress: profileSchemas.address.optional(),
    useSameAsBilling: z.boolean().optional(),
    shippingMethod: z.string().min(1, 'Shipping method is required'),
    paymentMethod: z.string().min(1, 'Payment method is required'),
    couponCode: z.string().optional(),
  }),

  updateOrderStatus: z.object({
    status: z.enum(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded']),
    trackingNumber: z.string().optional(),
    notes: z.string().optional(),
  }),
};

// Review validation schemas
export const reviewSchemas = {
  review: z.object({
    productId: z.string().min(1, 'Product ID is required'),
    rating: z.number().int().min(1, 'Rating must be at least 1').max(5, 'Rating cannot exceed 5'),
    title: commonRules.required('Review title is required').refine(
      val => val.length <= 100,
      'Title cannot exceed 100 characters'
    ),
    comment: commonRules.required('Review comment is required').refine(
      val => val.length <= 1000,
      'Comment cannot exceed 1000 characters'
    ),
    images: z.array(z.string()).max(5, 'Cannot upload more than 5 images').optional(),
    recommend: z.boolean().optional(),
  }),
};

// Coupon validation schemas
export const couponSchemas = {
  coupon: z.object({
    code: z.string()
      .min(3, 'Coupon code must be at least 3 characters')
      .max(20, 'Coupon code cannot exceed 20 characters')
      .regex(/^[A-Z0-9-_]+$/, 'Coupon code can only contain uppercase letters, numbers, hyphens, and underscores'),
    name: commonRules.required('Coupon name is required'),
    description: z.string().optional(),
    type: z.enum(['percentage', 'fixed_amount', 'free_shipping']),
    value: commonRules.positiveNumber,
    minimumAmount: commonRules.nonNegativeNumber.optional(),
    maximumDiscount: commonRules.positiveNumber.optional(),
    usageLimit: z.number().int().positive().optional(),
    usageLimitPerCustomer: z.number().int().positive().optional(),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    isActive: z.boolean(),
    applicableProducts: z.array(z.string()).optional(),
    applicableCategories: z.array(z.string()).optional(),
    excludedProducts: z.array(z.string()).optional(),
    excludedCategories: z.array(z.string()).optional(),
  }).refine(data => new Date(data.endDate) > new Date(data.startDate), {
    message: 'End date must be after start date',
    path: ['endDate'],
  }),
};

// Contact form validation
export const contactSchemas = {
  contact: z.object({
    name: commonRules.required('Name is required'),
    email: commonRules.email,
    subject: commonRules.required('Subject is required'),
    message: commonRules.required('Message is required').refine(
      val => val.length <= 1000,
      'Message cannot exceed 1000 characters'
    ),
    phone: commonRules.phone.optional(),
  }),

  newsletter: z.object({
    email: commonRules.email,
    preferences: z.array(z.string()).optional(),
  }),
};

// Search validation
export const searchSchemas = {
  search: z.object({
    query: z.string().min(1, 'Search query is required').max(100, 'Search query too long'),
    category: z.string().optional(),
    minPrice: commonRules.nonNegativeNumber.optional(),
    maxPrice: commonRules.positiveNumber.optional(),
    brand: z.string().optional(),
    rating: z.number().min(1).max(5).optional(),
    sortBy: z.enum(['relevance', 'price_asc', 'price_desc', 'rating', 'newest']).optional(),
    page: z.number().int().positive().optional(),
    limit: z.number().int().positive().max(100).optional(),
  }).refine(data => {
    if (data.minPrice && data.maxPrice) {
      return data.maxPrice > data.minPrice;
    }
    return true;
  }, {
    message: 'Maximum price must be greater than minimum price',
    path: ['maxPrice'],
  }),
};

// Export all schemas
export const validationSchemas = {
  auth: authSchemas,
  profile: profileSchemas,
  product: productSchemas,
  order: orderSchemas,
  review: reviewSchemas,
  coupon: couponSchemas,
  contact: contactSchemas,
  search: searchSchemas,
};

export type ValidationSchemas = typeof validationSchemas;