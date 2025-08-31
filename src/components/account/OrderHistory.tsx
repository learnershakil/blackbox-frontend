import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye,
  Download,
  Search
} from 'lucide-react';
import type { Order, OrderStatus } from '@/types';
import { useAuthStore } from '@/stores/authStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { formatPrice } from '@/utils/format';

// Order status configurations
const orderStatusConfig: Record<OrderStatus, { 
  label: string; 
  variant: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning';
  icon: React.ReactNode;
}> = {
  pending: {
    label: 'Pending',
    variant: 'warning',
    icon: <Clock className="h-3 w-3" />
  },
  confirmed: {
    label: 'Confirmed',
    variant: 'default',
    icon: <CheckCircle className="h-3 w-3" />
  },
  processing: {
    label: 'Processing',
    variant: 'default',
    icon: <Package className="h-3 w-3" />
  },
  shipped: {
    label: 'Shipped',
    variant: 'default',
    icon: <Truck className="h-3 w-3" />
  },
  delivered: {
    label: 'Delivered',
    variant: 'success',
    icon: <CheckCircle className="h-3 w-3" />
  },
  cancelled: {
    label: 'Cancelled',
    variant: 'destructive',
    icon: <XCircle className="h-3 w-3" />
  }
};

const OrderHistory: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');

  // TODO: Replace with actual API call
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setIsLoading(true);
        // Simulated order data
        const mockOrders: Order[] = [
          {
            _id: '1',
            user: user?._id || '',
            orderNumber: 'ORD-2024-001',
            status: 'delivered',
            totalItems: 2,
            subtotal: 299.98,
            tax: 23.99,
            shipping: 9.99,
            discount: 0,
            totalAmount: 333.96,
            currency: 'USD',
            createdAt: '2024-01-15T10:30:00Z',
            updatedAt: '2024-01-18T14:20:00Z',
            items: [
              {
                product: 'prod1',
                name: 'Wireless Headphones',
                price: 149.99,
                quantity: 2,
                total: 299.98,
                image: '/images/headphones.jpg'
              }
            ],
            shippingAddress: {
              fullName: 'John Doe',
              phoneNumber: '+1234567890',
              addressLine1: '123 Main St',
              city: 'New York',
              state: 'NY',
              postalCode: '10001',
              country: 'USA',
              isDefault: true
            },
            paymentMethod: 'razorpay',
            paymentStatus: 'paid',
            trackingNumber: 'TRK123456789'
          },
          {
            _id: '2',
            user: user?._id || '',
            orderNumber: 'ORD-2024-002',
            status: 'processing',
            totalItems: 1,
            subtotal: 149.99,
            tax: 11.99,
            shipping: 9.99,
            discount: 0,
            totalAmount: 171.97,
            currency: 'USD',
            createdAt: '2024-01-20T15:45:00Z',
            updatedAt: '2024-01-20T15:45:00Z',
            items: [
              {
                product: 'prod2',
                name: 'Smart Watch',
                price: 149.99,
                quantity: 1,
                total: 149.99,
                image: '/images/smartwatch.jpg'
              }
            ],
            shippingAddress: {
              fullName: 'John Doe',
              phoneNumber: '+1234567890',
              addressLine1: '123 Main St',
              city: 'New York',
              state: 'NY',
              postalCode: '10001',
              country: 'USA',
              isDefault: true
            },
            paymentMethod: 'cod',
            paymentStatus: 'pending'
          }
        ];
        
        setOrders(mockOrders);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  // Filter and sort orders
  const filteredOrders = orders
    .filter(order => {
      const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else {
        return b.totalAmount - a.totalAmount;
      }
    });

  const handleViewOrder = (orderId: string) => {
    navigate(`/order/${orderId}`);
  };

  const handleDownloadInvoice = (orderId: string) => {
    // TODO: Implement invoice download
    console.log('Download invoice for order:', orderId);
  };

  const handleTrackOrder = (trackingNumber?: string) => {
    if (trackingNumber) {
      // TODO: Implement order tracking
      console.log('Track order:', trackingNumber);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, i) => (
          <Card key={i} className="p-6">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/6 mb-4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/3"></div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
        <p className="text-gray-600 mt-1">Track and manage your orders</p>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search by order number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>
          
          <div className="flex gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="all">All Status</option>
              {Object.entries(orderStatusConfig).map(([status, config]) => (
                <option key={status} value={status}>
                  {config.label}
                </option>
              ))}
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'date' | 'amount')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="date">Sort by Date</option>
              <option value="amount">Sort by Amount</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <Card className="p-8 text-center">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
          <p className="text-gray-600 mb-4">
            {searchQuery || statusFilter !== 'all' 
              ? 'Try adjusting your filters or search terms'
              : "You haven't placed any orders yet"
            }
          </p>
          {!searchQuery && statusFilter === 'all' && (
            <Button onClick={() => navigate('/products')}>
              Start Shopping
            </Button>
          )}
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const statusConfig = orderStatusConfig[order.status];
            
            return (
              <Card key={order._id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {order.orderNumber}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <Badge variant={statusConfig.variant} className="flex items-center gap-1">
                    {statusConfig.icon}
                    {statusConfig.label}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Total Amount
                    </label>
                    <p className="text-lg font-semibold text-gray-900">
                      {formatPrice(order.totalAmount, order.currency)}
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Items
                    </label>
                    <p className="text-sm text-gray-900">
                      {order.totalItems} item(s)
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Payment Method
                    </label>
                    <p className="text-sm text-gray-900 capitalize">
                      {order.paymentMethod.replace('_', ' ')}
                    </p>
                  </div>
                </div>

                {order.trackingNumber && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tracking Number
                    </label>
                    <p className="text-sm text-gray-900 font-mono">
                      {order.trackingNumber}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewOrder(order._id)}
                    className="flex items-center gap-2"
                  >
                    <Eye className="h-4 w-4" />
                    View Details
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadInvoice(order._id)}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Download Invoice
                  </Button>
                  
                  {order.trackingNumber && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleTrackOrder(order.trackingNumber)}
                      className="flex items-center gap-2"
                    >
                      <Truck className="h-4 w-4" />
                      Track Order
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export { OrderHistory };