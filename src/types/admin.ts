import type { User, UserRole } from "./auth";
import type { Order } from "./order";
import type { Product } from "./product";
import type { PaginationParams } from "./api";

// Admin Dashboard Stats
export interface AdminDashboardStats {
  overview: {
    totalUsers: number;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    totalCategories: number;
    totalReviews: number;
    newUsersToday: number;
    ordersToday: number;
    revenueToday: number;
  };
  
  // Revenue analytics
  monthlyRevenue: Array<{
    month: string;
    revenue: number;
    orders: number;
    year: number;
  }>;
  
  // Product analytics
  topProducts: Array<{
    product: Product;
    soldQuantity: number;
    revenue: number;
    orders: number;
  }>;
  
  // Recent activities
  recentOrders: Order[];
  recentUsers: User[];
  recentReviews: Array<{
    id: string;
    product: string;
    user: string;
    rating: number;
    comment: string;
    createdAt: string;
  }>;
  
  // Performance metrics
  salesGrowth: {
    daily: number;
    weekly: number;
    monthly: number;
    yearly: number;
  };
  
  // User metrics
  userGrowth: {
    daily: number;
    weekly: number;
    monthly: number;
    yearly: number;
  };
  
  // Order status distribution
  orderStatusDistribution: Record<string, number>;
  
  // Category performance
  categoryPerformance: Array<{
    category: string;
    products: number;
    orders: number;
    revenue: number;
  }>;
}

// User management types
export interface AdminUserFilters extends PaginationParams {
  role?: UserRole;
  isActive?: boolean;
  isEmailVerified?: boolean;
  search?: string;
  startDate?: string;
  endDate?: string;
}

export interface UpdateUserRoleRequest {
  role: UserRole;
}

export interface UpdateUserStatusRequest {
  isActive: boolean;
  reason?: string;
}

export interface AdminUserDetails extends User {
  stats: {
    totalOrders: number;
    totalSpent: number;
    averageOrderValue: number;
    lastOrderDate?: string;
    accountAge: number;
    reviewsCount: number;
  };
  recentOrders: Order[];
  recentActivity: Array<{
    action: string;
    timestamp: string;
    details?: string;
  }>;
}

// Reports
export interface SalesReport {
  period: {
    start: string;
    end: string;
    type: "daily" | "weekly" | "monthly" | "yearly" | "custom";
  };
  
  summary: {
    totalRevenue: number;
    totalOrders: number;
    averageOrderValue: number;
    totalProducts: number;
    totalCustomers: number;
    growthRate: number;
  };
  
  chartData: Array<{
    date: string;
    revenue: number;
    orders: number;
    customers: number;
  }>;
  
  topProducts: Array<{
    product: Product;
    quantity: number;
    revenue: number;
  }>;
  
  topCategories: Array<{
    category: string;
    quantity: number;
    revenue: number;
  }>;
  
  paymentMethods: Record<string, {
    count: number;
    revenue: number;
    percentage: number;
  }>;
}

export interface ProductReport {
  totalProducts: number;
  activeProducts: number;
  outOfStockProducts: number;
  lowStockProducts: number;
  
  topSellingProducts: Array<{
    product: Product;
    soldQuantity: number;
    revenue: number;
    stock: number;
  }>;
  
  categoryDistribution: Array<{
    category: string;
    productCount: number;
    totalStock: number;
    averagePrice: number;
  }>;
  
  stockAlerts: Array<{
    product: Product;
    currentStock: number;
    minimumStock: number;
    status: "out_of_stock" | "low_stock" | "critical";
  }>;
  
  priceDistribution: Array<{
    range: string;
    count: number;
    percentage: number;
  }>;
}

export interface UserReport {
  totalUsers: number;
  activeUsers: number;
  newUsers: {
    daily: number;
    weekly: number;
    monthly: number;
  };
  
  userGrowth: Array<{
    date: string;
    newUsers: number;
    totalUsers: number;
  }>;
  
  demographics: {
    ageGroups?: Record<string, number>;
    locations?: Record<string, number>;
    deviceTypes?: Record<string, number>;
  };
  
  engagement: {
    averageOrdersPerUser: number;
    averageSpendPerUser: number;
    repeatCustomerRate: number;
    churnRate: number;
  };
  
  topCustomers: Array<{
    user: User;
    totalOrders: number;
    totalSpent: number;
    lastOrderDate: string;
  }>;
}

// System health
export interface SystemHealth {
  status: "healthy" | "warning" | "critical";
  uptime: number;
  timestamp: string;
  environment: string;
  version: string;
  
  metrics: {
    cpu: number;
    memory: number;
    disk: number;
    responseTime: number;
  };
  
  services: Array<{
    name: string;
    status: "online" | "offline" | "degraded";
    responseTime?: number;
    lastChecked: string;
  }>;
  
  alerts: Array<{
    level: "info" | "warning" | "error" | "critical";
    message: string;
    timestamp: string;
    resolved?: boolean;
  }>;
}