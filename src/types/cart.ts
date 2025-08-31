import type { BaseEntity } from "./api";
import type { Product } from "./product";
import type { User } from "./auth";

// Cart Item interface
export interface CartItem {
  product: Product | string;
  quantity: number;
  price: number;
  variant?: string;
  selectedVariants?: Record<string, string>;
}

// Cart interface
export interface Cart extends BaseEntity {
  user: User | string;
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
  subtotal: number;
  tax?: number;
  shipping?: number;
  discount?: number;
  couponCode?: string;
}

// Wishlist interface
export interface Wishlist extends BaseEntity {
  user: User | string;
  products: (Product | string)[];
  totalItems: number;
}

// Cart request types
export interface AddToCartRequest {
  productId: string;
  quantity: number;
  variantId?: string;
  selectedVariants?: Record<string, string>;
}

export interface UpdateCartItemRequest {
  quantity: number;
}

export interface MoveToCartRequest {
  productId: string;
  quantity: number;
}

// Wishlist request types
export interface AddToWishlistRequest {
  productId: string;
}

// Cart summary type
export interface CartSummary {
  totalItems: number;
  totalAmount: number;
  itemsCount: number;
  isEmpty: boolean;
}

// Cart count response
export interface CartCount {
  itemCount: number;
}

// Wishlist count response
export interface WishlistCount {
  count: number;
}

// Wishlist check response
export interface WishlistCheck {
  inWishlist: boolean;
}