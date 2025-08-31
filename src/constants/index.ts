export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const ROUTES = {
  HOME: "/",
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  FORGOT_PASSWORD: "/auth/forgot-password",
  RESET_PASSWORD: "/auth/reset-password",
  
  PRODUCTS: "/products",
  PRODUCT_DETAIL: "/products/:slug",
  CATEGORY: "/category/:slug",
  CATEGORIES: "/categories",
  SEARCH: "/search",
  DEALS: "/deals",
  NEW_ARRIVALS: "/new-arrivals",
  
  CART: "/cart",
  WISHLIST: "/wishlist",
  CHECKOUT: "/checkout",
  
  ABOUT: "/about",
  CONTACT: "/contact",
  
  PROFILE: "/profile",
  ORDERS: "/profile/orders",
  ADDRESSES: "/profile/addresses",
  REVIEWS: "/profile/reviews",
  
  ADMIN: "/admin",
  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_PRODUCTS: "/admin/products",
  ADMIN_CATEGORIES: "/admin/categories",
  ADMIN_ORDERS: "/admin/orders",
  ADMIN_USERS: "/admin/users",
  ADMIN_COUPONS: "/admin/coupons",
  ADMIN_BANNERS: "/admin/banners",
} as const;

export const USER_ROLES = {
  USER: "user",
  ADMIN: "admin",
} as const;

export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
} as const;

export const PAYMENT_METHODS = {
  RAZORPAY: "razorpay",
  COD: "cod",
} as const;

export const PRODUCT_SORT_OPTIONS = [
  { value: "createdAt", label: "Latest" },
  { value: "-createdAt", label: "Oldest" },
  { value: "basePrice", label: "Price: Low to High" },
  { value: "-basePrice", label: "Price: High to Low" },
  { value: "-averageRating", label: "Rating: High to Low" },
  { value: "name", label: "Name: A to Z" },
  { value: "-name", label: "Name: Z to A" },
] as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  PRODUCT_LIMIT: 12,
  REVIEW_LIMIT: 10,
  ORDER_LIMIT: 10,
} as const;

export const TOAST_DURATION = 4000;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;