import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign,
  Eye,
  Star,
  AlertCircle,
  ArrowUpRight
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { formatPrice, formatNumber } from '@/utils/format';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ComponentType<{ className?: string }>;
  period?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  change, 
  changeType, 
  icon: Icon,
  period = 'vs last month'
}) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          <div className="flex items-center mt-2">
            {changeType === 'increase' ? (
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
            )}
            <span className={`text-sm font-medium ${
              changeType === 'increase' ? 'text-green-600' : 'text-red-600'
            }`}>
              {change}
            </span>
            <span className="text-sm text-gray-500 ml-1">{period}</span>
          </div>
        </div>
        <div className="p-3 bg-blue-50 rounded-lg">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
      </div>
    </Card>
  );
};

interface RecentOrder {
  id: string;
  customer: {
    name: string;
    email: string;
    avatar?: string;
  };
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  items: number;
}

interface TopProduct {
  id: string;
  name: string;
  image: string;
  sales: number;
  revenue: number;
  rating: number;
  reviews: number;
}

const AdminDashboard: React.FC = () => {
  // Mock data - replace with actual API calls
  const stats = [
    {
      title: 'Total Revenue',
      value: formatPrice(127500),
      change: '+12.5%',
      changeType: 'increase' as const,
      icon: DollarSign
    },
    {
      title: 'Total Orders',
      value: formatNumber(1234),
      change: '+8.2%',
      changeType: 'increase' as const,
      icon: ShoppingCart
    },
    {
      title: 'Total Customers',
      value: formatNumber(5678),
      change: '+15.3%',
      changeType: 'increase' as const,
      icon: Users
    },
    {
      title: 'Total Products',
      value: formatNumber(892),
      change: '+2.1%',
      changeType: 'increase' as const,
      icon: Package
    }
  ];

  const recentOrders: RecentOrder[] = [
    {
      id: 'ORD-001',
      customer: {
        name: 'John Doe',
        email: 'john@example.com',
        avatar: undefined
      },
      total: 299.99,
      status: 'processing',
      date: '2024-01-15T10:30:00Z',
      items: 3
    },
    {
      id: 'ORD-002',
      customer: {
        name: 'Jane Smith',
        email: 'jane@example.com',
        avatar: undefined
      },
      total: 199.50,
      status: 'shipped',
      date: '2024-01-15T09:15:00Z',
      items: 2
    },
    {
      id: 'ORD-003',
      customer: {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        avatar: undefined
      },
      total: 89.99,
      status: 'pending',
      date: '2024-01-15T08:45:00Z',
      items: 1
    },
    {
      id: 'ORD-004',
      customer: {
        name: 'Shakil Wilson',
        email: 'Shakil@example.com',
        avatar: undefined
      },
      total: 459.99,
      status: 'delivered',
      date: '2024-01-14T16:20:00Z',
      items: 5
    }
  ];

  const topProducts: TopProduct[] = [
    {
      id: 'PROD-001',
      name: 'Wireless Bluetooth Headphones',
      image: '/images/products/headphones.jpg',
      sales: 245,
      revenue: 36750,
      rating: 4.8,
      reviews: 128
    },
    {
      id: 'PROD-002',
      name: 'Smart Fitness Watch',
      image: '/images/products/smartwatch.jpg',
      sales: 189,
      revenue: 37791,
      rating: 4.6,
      reviews: 89
    },
    {
      id: 'PROD-003',
      name: 'Gaming Mechanical Keyboard',
      image: '/images/products/keyboard.jpg',
      sales: 156,
      revenue: 14044,
      rating: 4.9,
      reviews: 234
    },
    {
      id: 'PROD-004',
      name: 'USB-C Hub Adapter',
      image: '/images/products/usb-hub.jpg',
      sales: 134,
      revenue: 8040,
      rating: 4.4,
      reviews: 67
    }
  ];

  const getStatusBadge = (status: RecentOrder['status']) => {
    const variants = {
      pending: { variant: 'secondary' as const, label: 'Pending' },
      processing: { variant: 'default' as const, label: 'Processing' },
      shipped: { variant: 'default' as const, label: 'Shipped' },
      delivered: { variant: 'success' as const, label: 'Delivered' },
      cancelled: { variant: 'destructive' as const, label: 'Cancelled' }
    };

    const config = variants[status];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const alerts = [
    {
      type: 'warning',
      message: '5 products are running low on stock',
      action: 'View inventory'
    },
    {
      type: 'info',
      message: '12 new orders require processing',
      action: 'View orders'
    },
    {
      type: 'success',
      message: 'Revenue target achieved for this month',
      action: 'View analytics'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your store.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            View Store
          </Button>
          <Button>
            <ArrowUpRight className="h-4 w-4 mr-2" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {alerts.map((alert, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${
                alert.type === 'warning' ? 'bg-yellow-100' :
                alert.type === 'info' ? 'bg-blue-100' : 'bg-green-100'
              }`}>
                <AlertCircle className={`h-4 w-4 ${
                  alert.type === 'warning' ? 'text-yellow-600' :
                  alert.type === 'info' ? 'text-blue-600' : 'text-green-600'
                }`} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                <Button variant="ghost" className="p-0 h-auto text-xs mt-1 text-blue-600 hover:text-blue-700">
                  {alert.action}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Avatar
                    src={order.customer.avatar}
                    alt={order.customer.name}
                    fallback={order.customer.name.charAt(0)}
                    size="sm"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{order.customer.name}</p>
                    <p className="text-sm text-gray-500">{order.id} • {order.items} items</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatPrice(order.total)}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    {getStatusBadge(order.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Products */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Products</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold text-blue-600">#{index + 1}</span>
                </div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded-lg"
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder.jpg';
                  }}
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900 line-clamp-1">{product.name}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-gray-500">{product.sales} sales</span>
                    <span className="text-sm text-gray-400">•</span>
                    <div className="flex items-center">
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-500 ml-1">{product.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatPrice(product.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export { AdminDashboard };