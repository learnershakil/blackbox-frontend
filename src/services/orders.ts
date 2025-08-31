import type { 
  Order, 
  CreateOrderRequest,
  OrderStatus,
  PaymentMethod,
  ShippingAddress,
  ApiResponse,
  PaginatedResponse
} from "@/types";
import { api } from "./api";

export const ordersService = {
  // Create new order
  createOrder: async (orderData: CreateOrderRequest): Promise<ApiResponse<Order>> => {
    return api.post("/orders", orderData);
  },

  // Get user's orders
  getOrders: async (page?: number, limit?: number, status?: OrderStatus): Promise<ApiResponse<PaginatedResponse<Order>>> => {
    const params = new URLSearchParams();
    if (page) params.append("page", page.toString());
    if (limit) params.append("limit", limit.toString());
    if (status) params.append("status", status);
    
    const queryString = params.toString();
    return api.get(`/orders${queryString ? `?${queryString}` : ""}`);
  },

  // Get order by ID
  getOrder: async (orderId: string): Promise<ApiResponse<Order>> => {
    return api.get(`/orders/${orderId}`);
  },

  // Get order by order number
  getOrderByNumber: async (orderNumber: string): Promise<ApiResponse<Order>> => {
    return api.get(`/orders/number/${orderNumber}`);
  },

  // Cancel order
  cancelOrder: async (orderId: string, reason?: string): Promise<ApiResponse<Order>> => {
    return api.patch(`/orders/${orderId}/cancel`, { reason });
  },

  // Return order
  returnOrder: async (orderId: string, items: Array<{ productId: string; quantity: number; reason: string }>): Promise<ApiResponse<Order>> => {
    return api.post(`/orders/${orderId}/return`, { items });
  },

  // Track order
  trackOrder: async (orderId: string): Promise<ApiResponse<{ status: OrderStatus; trackingNumber?: string; updates: Array<{ status: string; timestamp: string; description: string }> }>> => {
    return api.get(`/orders/${orderId}/tracking`);
  },

  // Get order invoice
  getOrderInvoice: async (orderId: string): Promise<ApiResponse<{ invoiceUrl: string }>> => {
    return api.get(`/orders/${orderId}/invoice`);
  },

  // Download order invoice
  downloadInvoice: async (orderId: string): Promise<Blob> => {
    const response = await api.get(`/orders/${orderId}/invoice/download`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Reorder (create new order from existing order)
  reorder: async (orderId: string): Promise<ApiResponse<Order>> => {
    return api.post(`/orders/${orderId}/reorder`);
  },

  // Get order receipt
  getOrderReceipt: async (orderId: string): Promise<ApiResponse<{ receiptUrl: string }>> => {
    return api.get(`/orders/${orderId}/receipt`);
  },

  // Update shipping address (before shipping)
  updateShippingAddress: async (orderId: string, address: ShippingAddress): Promise<ApiResponse<Order>> => {
    return api.patch(`/orders/${orderId}/shipping-address`, { address });
  },

  // Get order status history
  getOrderStatusHistory: async (orderId: string): Promise<ApiResponse<Array<{ status: OrderStatus; timestamp: string; note?: string }>>> => {
    return api.get(`/orders/${orderId}/status-history`);
  },

  // Process payment for order
  processPayment: async (orderId: string, paymentData: { method: PaymentMethod; token?: string }): Promise<ApiResponse<{ success: boolean; transactionId?: string; redirectUrl?: string }>> => {
    return api.post(`/orders/${orderId}/payment`, paymentData);
  },

  // Verify payment status
  verifyPayment: async (orderId: string, transactionId: string): Promise<ApiResponse<{ status: string; verified: boolean }>> => {
    return api.get(`/orders/${orderId}/payment/verify?transactionId=${transactionId}`);
  },

  // Get payment details
  getPaymentDetails: async (orderId: string): Promise<ApiResponse<{ method: PaymentMethod; status: string; transactionId?: string; amount: number }>> => {
    return api.get(`/orders/${orderId}/payment`);
  },

  // Request order modification (before processing)
  requestModification: async (orderId: string, changes: { items?: Array<{ productId: string; quantity: number }>; shippingAddress?: ShippingAddress }): Promise<ApiResponse<{ message: string }>> => {
    return api.post(`/orders/${orderId}/modify`, changes);
  },

  // Get return policy
  getReturnPolicy: async (): Promise<ApiResponse<{ policy: string; daysAllowed: number }>> => {
    return api.get("/orders/return-policy");
  },

  // Check if order can be returned
  canReturnOrder: async (orderId: string): Promise<ApiResponse<{ canReturn: boolean; reason?: string; daysLeft?: number }>> => {
    return api.get(`/orders/${orderId}/can-return`);
  },

  // Get shipping methods
  getShippingMethods: async (): Promise<ApiResponse<Array<{ id: string; name: string; description: string; price: number; estimatedDays: number }>>> => {
    return api.get("/orders/shipping-methods");
  },

  // Calculate order total
  calculateOrderTotal: async (items: Array<{ productId: string; quantity: number }>, shippingMethodId: string, couponCode?: string): Promise<ApiResponse<{ subtotal: number; shipping: number; tax: number; discount: number; total: number }>> => {
    return api.post("/orders/calculate-total", {
      items,
      shippingMethodId,
      couponCode,
    });
  },

  // Get order statistics (for user dashboard)
  getOrderStats: async (): Promise<ApiResponse<{ totalOrders: number; pendingOrders: number; completedOrders: number; totalSpent: number }>> => {
    return api.get("/orders/stats");
  },
};

export default ordersService;