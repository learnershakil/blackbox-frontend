import type { BaseEntity, PaginationParams } from "./api";
import type { User, Address } from "./auth";
import type { Product } from "./product";

// Order Status enum
export type OrderStatus = 
  | "pending" 
  | "confirmed" 
  | "processing" 
  | "shipped" 
  | "delivered" 
  | "cancelled";

// Payment Method enum
export type PaymentMethod = "razorpay" | "cod";

// Payment Status enum
export type PaymentStatus = 
  | "pending" 
  | "paid" 
  | "failed" 
  | "refunded" 
  | "partially_refunded";

// Order Item interface
export interface OrderItem {
  product: Product | string;
  name: string;
  price: number;
  quantity: number;
  total: number;
  image?: string;
  variant?: string;
  selectedVariants?: Record<string, string>;
}

// Shipping Address interface (extends Address)
export interface ShippingAddress extends Omit<Address, keyof BaseEntity> {}

// Order interface
export interface Order extends BaseEntity {
  user: User | string;
  orderNumber: string;
  items: OrderItem[];
  totalItems: number;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  totalAmount: number;
  currency: string;
  
  // Shipping
  shippingAddress: ShippingAddress;
  trackingNumber?: string;
  estimatedDelivery?: string;
  
  // Payment
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentId?: string;
  
  // Status
  status: OrderStatus;
  statusHistory?: OrderStatusHistory[];
  
  // Coupon
  couponCode?: string;
  couponDiscount?: number;
  
  // Notes
  notes?: string;
  adminNotes?: string;
  cancellationReason?: string;
  
  // Dates
  confirmedAt?: string;
  shippedAt?: string;
  deliveredAt?: string;
  cancelledAt?: string;
}

// Order Status History
export interface OrderStatusHistory {
  status: OrderStatus;
  timestamp: string;
  note?: string;
  updatedBy?: string;
}

// Order request types
export interface CreateOrderRequest {
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  couponCode?: string;
  notes?: string;
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
  trackingNumber?: string;
  estimatedDelivery?: string;
  note?: string;
}

export interface CancelOrderRequest {
  reason: string;
}

// Order query parameters
export interface OrderFilters extends PaginationParams {
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  paymentMethod?: PaymentMethod;
  startDate?: string;
  endDate?: string;
  search?: string;
  userId?: string;
}

// Order analytics
export interface OrderAnalytics {
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  monthlyRevenue: Array<{
    month: string;
    revenue: number;
    orders: number;
  }>;
  statusDistribution: Record<OrderStatus, number>;
  paymentMethodDistribution: Record<PaymentMethod, number>;
}