import React, { useState } from 'react';
import { 
  ShoppingBag,
  Package,
  Truck,
  Download,
  Eye,
  Edit,
  Clock,
  DollarSign,
  Printer,
  Mail
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Checkbox } from '@/components/ui/Checkbox';
import { Select } from '@/components/ui/Select';
import { formatPrice, formatDate } from '@/utils/format';

// Order interfaces
interface AdminOrderItem {
  id: string;
  product: {
    id: string;
    name: string;
    sku: string;
    image: string;
    price: number;
  };
  quantity: number;
  price: number;
  total: number;
}

interface AdminOrder {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  items: AdminOrderItem[];
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: 'credit_card' | 'paypal' | 'bank_transfer' | 'cash_on_delivery';
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  billingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  notes: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
  createdAt: string;
  updatedAt: string;
  history: {
    status: string;
    timestamp: string;
    note?: string;
  }[];
}

const AdminOrders: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState('all');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'date' | 'total' | 'status'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Mock data - replace with actual API calls
  const orders: AdminOrder[] = [
    {
      id: '1',
      orderNumber: 'ORD-2024-001',
      customer: {
        id: 'user1',
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '+1234567890'
      },
      items: [
        {
          id: '1',
          product: {
            id: 'prod1',
            name: 'Wireless Headphones Pro',
            sku: 'WHP-001',
            image: '/images/headphones-1.jpg',
            price: 299.99
          },
          quantity: 2,
          price: 299.99,
          total: 599.98
        },
        {
          id: '2',
          product: {
            id: 'prod2',
            name: 'Smart Watch Series 5',
            sku: 'SW-005',
            image: '/images/watch-1.jpg',
            price: 399.99
          },
          quantity: 1,
          price: 399.99,
          total: 399.99
        }
      ],
      status: 'processing',
      paymentStatus: 'paid',
      paymentMethod: 'credit_card',
      shippingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      billingAddress: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      subtotal: 999.97,
      shipping: 15.00,
      tax: 80.00,
      total: 1094.97,
      notes: 'Please handle with care',
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-01-25',
      createdAt: '2024-01-20T10:30:00Z',
      updatedAt: '2024-01-21T15:45:00Z',
      history: [
        { status: 'pending', timestamp: '2024-01-20T10:30:00Z' },
        { status: 'confirmed', timestamp: '2024-01-20T11:00:00Z', note: 'Payment confirmed' },
        { status: 'processing', timestamp: '2024-01-21T09:00:00Z', note: 'Items picked and packed' }
      ]
    },
    {
      id: '2',
      orderNumber: 'ORD-2024-002',
      customer: {
        id: 'user2',
        name: 'Shakil Ahmad',
        email: 'Shakil.j@email.com',
        phone: '+1234567891'
      },
      items: [
        {
          id: '3',
          product: {
            id: 'prod3',
            name: 'Gaming Keyboard RGB',
            sku: 'GK-RGB-001',
            image: '/images/keyboard-1.jpg',
            price: 179.99
          },
          quantity: 1,
          price: 179.99,
          total: 179.99
        }
      ],
      status: 'shipped',
      paymentStatus: 'paid',
      paymentMethod: 'paypal',
      shippingAddress: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        country: 'USA'
      },
      billingAddress: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        country: 'USA'
      },
      subtotal: 179.99,
      shipping: 12.00,
      tax: 16.00,
      total: 207.99,
      notes: '',
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2024-01-24',
      createdAt: '2024-01-19T14:20:00Z',
      updatedAt: '2024-01-22T10:30:00Z',
      history: [
        { status: 'pending', timestamp: '2024-01-19T14:20:00Z' },
        { status: 'confirmed', timestamp: '2024-01-19T15:00:00Z' },
        { status: 'processing', timestamp: '2024-01-20T09:00:00Z' },
        { status: 'shipped', timestamp: '2024-01-22T10:30:00Z', note: 'Shipped via FedEx' }
      ]
    },
    {
      id: '3',
      orderNumber: 'ORD-2024-003',
      customer: {
        id: 'user3',
        name: 'Mike Chen',
        email: 'mike.chen@email.com',
        phone: '+1234567892'
      },
      items: [
        {
          id: '4',
          product: {
            id: 'prod4',
            name: 'USB-C Hub 8-in-1',
            sku: 'HUB-8IN1',
            image: '/images/hub-1.jpg',
            price: 89.99
          },
          quantity: 3,
          price: 89.99,
          total: 269.97
        }
      ],
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod: 'bank_transfer',
      shippingAddress: {
        street: '789 Pine St',
        city: 'Seattle',
        state: 'WA',
        zipCode: '98101',
        country: 'USA'
      },
      billingAddress: {
        street: '789 Pine St',
        city: 'Seattle',
        state: 'WA',
        zipCode: '98101',
        country: 'USA'
      },
      subtotal: 269.97,
      shipping: 10.00,
      tax: 22.40,
      total: 302.37,
      notes: 'Business order - invoice required',
      createdAt: '2024-01-22T09:15:00Z',
      updatedAt: '2024-01-22T09:15:00Z',
      history: [
        { status: 'pending', timestamp: '2024-01-22T09:15:00Z', note: 'Awaiting payment confirmation' }
      ]
    }
  ];

  // Status filter options
  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'refunded', label: 'Refunded' }
  ];

  const paymentStatusOptions = [
    { value: 'all', label: 'All Payment Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'paid', label: 'Paid' },
    { value: 'failed', label: 'Failed' },
    { value: 'refunded', label: 'Refunded' }
  ];

  // Filter and sort orders
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
    const matchesPaymentStatus = selectedPaymentStatus === 'all' || order.paymentStatus === selectedPaymentStatus;
    
    return matchesSearch && matchesStatus && matchesPaymentStatus;
  }).sort((a, b) => {
    let aValue, bValue;
    
    switch (sortBy) {
      case 'date':
        aValue = new Date(a.createdAt).getTime();
        bValue = new Date(b.createdAt).getTime();
        break;
      case 'total':
        aValue = a.total;
        bValue = b.total;
        break;
      case 'status':
        aValue = a.status;
        bValue = b.status;
        break;
      default:
        aValue = a.createdAt;
        bValue = b.createdAt;
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Calculate stats
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const processingOrders = orders.filter(o => o.status === 'processing').length;
  const shippedOrders = orders.filter(o => o.status === 'shipped').length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

  // Handlers
  const handleOrderSelect = (orderId: string) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map(order => order.id));
    }
  };

  const handleViewOrder = (order: AdminOrder) => {
    console.log('Viewing order:', order.orderNumber);
    // Implement order detail view
  };

  const handleUpdateStatus = (order: AdminOrder) => {
    console.log('Updating status for order:', order.orderNumber);
    // Implement status update
  };

  const handleBulkStatusUpdate = () => {
    console.log('Bulk status update for orders:', selectedOrders);
    // Implement bulk status update
  };

  const handleExportOrders = () => {
    console.log('Exporting orders...');
    // Implement CSV/Excel export
  };

  const handlePrintOrder = (order: AdminOrder) => {
    console.log('Printing order:', order.orderNumber);
    // Implement print functionality
  };

  const handleSendEmail = (order: AdminOrder) => {
    console.log('Sending email for order:', order.orderNumber);
    // Implement email functionality
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'confirmed': return 'info';
      case 'processing': return 'info';
      case 'shipped': return 'primary';
      case 'delivered': return 'success';
      case 'cancelled': return 'danger';
      case 'refunded': return 'danger';
      default: return 'secondary';
    }
  };

  const getPaymentStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'paid': return 'success';
      case 'pending': return 'warning';
      case 'failed': return 'danger';
      case 'refunded': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Order Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track all customer orders
          </p>
        </div>
        
        <div className="mt-4 flex space-x-3 sm:mt-0">
          <Button variant="outline" onClick={handleExportOrders}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          
          {selectedOrders.length > 0 && (
            <Button onClick={handleBulkStatusUpdate}>
              Update Status ({selectedOrders.length})
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{totalOrders}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <ShoppingBag className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-yellow-600 mt-2">{pendingOrders}</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Processing</p>
              <p className="text-2xl font-bold text-blue-600 mt-2">{processingOrders}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Shipped</p>
              <p className="text-2xl font-bold text-green-600 mt-2">{shippedOrders}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Truck className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Revenue</p>
              <p className="text-2xl font-bold text-green-600 mt-2">{formatPrice(totalRevenue)}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Input
              placeholder="Search orders, customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div>
            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              options={statusOptions}
            />
          </div>
          
          <div>
            <Select
              value={selectedPaymentStatus}
              onChange={(e) => setSelectedPaymentStatus(e.target.value)}
              options={paymentStatusOptions}
            />
          </div>
          
          <div>
            <Select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [newSortBy, newSortOrder] = e.target.value.split('-');
                setSortBy(newSortBy as any);
                setSortOrder(newSortOrder as any);
              }}
              options={[
                { value: 'date-desc', label: 'Newest First' },
                { value: 'date-asc', label: 'Oldest First' },
                { value: 'total-desc', label: 'Highest Amount' },
                { value: 'total-asc', label: 'Lowest Amount' },
                { value: 'status-asc', label: 'Status A-Z' }
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Checkbox
                checked={selectedOrders.length === filteredOrders.length}
                onChange={handleSelectAll}
              />
              <span className="ml-2 text-sm text-gray-600">
                {selectedOrders.length > 0 ? `${selectedOrders.length} selected` : 'Select all'}
              </span>
            </div>
            
            <div className="text-sm text-gray-500">
              {filteredOrders.length} orders
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Payment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Checkbox
                          checked={selectedOrders.includes(order.id)}
                          onChange={() => handleOrderSelect(order.id)}
                        />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {order.orderNumber}
                          </div>
                          {order.trackingNumber && (
                            <div className="text-sm text-gray-500">
                              Track: {order.trackingNumber}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {order.customer.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {order.customer.email}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </div>
                      <div className="text-sm text-gray-500">
                        {order.items.reduce((sum, item) => sum + item.quantity, 0)} units
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={getStatusBadgeVariant(order.status)}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </Badge>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={getPaymentStatusBadgeVariant(order.paymentStatus)}>
                        {order.paymentStatus.charAt(0).toUpperCase() + order.paymentStatus.slice(1)}
                      </Badge>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {formatPrice(order.total)}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleViewOrder(order)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleUpdateStatus(order)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handlePrintOrder(order)}
                        >
                          <Printer className="h-4 w-4" />
                        </Button>
                        
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleSendEmail(order)}
                        >
                          <Mail className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
                <span className="font-medium">{filteredOrders.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <Button variant="outline" size="sm">Previous</Button>
                <Button variant="outline" size="sm" className="ml-2">Next</Button>
              </nav>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export { AdminOrders };