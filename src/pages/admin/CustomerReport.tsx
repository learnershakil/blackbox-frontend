import React, { useState } from 'react';
import { 
  Users,
  UserPlus,
  Repeat,
  DollarSign,
  Calendar,
  Download,
  Filter,
  Search,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { LineChart, BarChart, DonutChart } from '@/components/charts';
import { formatPrice, formatNumber } from '@/utils/format';

interface CustomerMetric {
  label: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ComponentType<{ className?: string }>;
}

interface CustomerData {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastOrderDate: string;
  status: 'active' | 'inactive' | 'new';
  segment: 'vip' | 'regular' | 'occasional';
}

const CustomerReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const [dateRange, setDateRange] = useState('30d');

  // Mock data - replace with actual API calls
  const customerMetrics: CustomerMetric[] = [
    {
      label: 'Total Customers',
      value: formatNumber(15847),
      change: '+12.3%',
      changeType: 'increase',
      icon: Users
    },
    {
      label: 'New Customers',
      value: formatNumber(2847),
      change: '+18.7%',
      changeType: 'increase',
      icon: UserPlus
    },
    {
      label: 'Customer Lifetime Value',
      value: formatPrice(4567.89),
      change: '+8.4%',
      changeType: 'increase',
      icon: DollarSign
    },
    {
      label: 'Repeat Purchase Rate',
      value: '67.8%',
      change: '+3.2%',
      changeType: 'increase',
      icon: Repeat
    }
  ];

  const customerAcquisitionData = [
    { label: 'Jan', value: 1245 },
    { label: 'Feb', value: 1567 },
    { label: 'Mar', value: 1834 },
    { label: 'Apr', value: 1678 },
    { label: 'May', value: 2134 },
    { label: 'Jun', value: 2567 },
    { label: 'Jul', value: 2847 }
  ];

  const customerSegmentation = [
    { label: 'VIP Customers', value: 15.2, color: '#3B82F6' },
    { label: 'Regular Customers', value: 52.8, color: '#10B981' },
    { label: 'Occasional Buyers', value: 32.0, color: '#F59E0B' }
  ];

  const customersByRegion = [
    { label: 'North America', value: 6834, color: '#3B82F6' },
    { label: 'Europe', value: 4923, color: '#10B981' },
    { label: 'Asia Pacific', value: 2890, color: '#F59E0B' },
    { label: 'Latin America', value: 1200, color: '#EF4444' }
  ];

  const customerRetention = [
    { label: 'Month 1', value: 85.6 },
    { label: 'Month 3', value: 72.4 },
    { label: 'Month 6', value: 64.8 },
    { label: 'Month 12', value: 58.2 },
    { label: 'Month 24', value: 52.7 }
  ];

  const topCustomersData: CustomerData[] = [
    {
      id: 'CUST001',
      name: 'John Smith',
      email: 'john.smith@email.com',
      joinDate: '2023-01-15',
      totalOrders: 47,
      totalSpent: 12450.89,
      averageOrderValue: 264.70,
      lastOrderDate: '2024-01-20',
      status: 'active',
      segment: 'vip'
    },
    {
      id: 'CUST002',
      name: 'Shakil Ahmad',
      email: 'Shakil.johnson@email.com',
      joinDate: '2023-03-22',
      totalOrders: 32,
      totalSpent: 8967.43,
      averageOrderValue: 280.23,
      lastOrderDate: '2024-01-18',
      status: 'active',
      segment: 'vip'
    },
    {
      id: 'CUST003',
      name: 'AdityaBrown',
      email: 'michael.brown@email.com',
      joinDate: '2023-06-10',
      totalOrders: 23,
      totalSpent: 5634.21,
      averageOrderValue: 245.01,
      lastOrderDate: '2024-01-15',
      status: 'active',
      segment: 'regular'
    },
    {
      id: 'CUST004',
      name: 'RohitDavis',
      email: 'emily.davis@email.com',
      joinDate: '2023-08-05',
      totalOrders: 18,
      totalSpent: 3892.67,
      averageOrderValue: 216.26,
      lastOrderDate: '2024-01-12',
      status: 'active',
      segment: 'regular'
    },
    {
      id: 'CUST005',
      name: 'David Wilson',
      email: 'david.wilson@email.com',
      joinDate: '2024-01-03',
      totalOrders: 3,
      totalSpent: 567.89,
      averageOrderValue: 189.30,
      lastOrderDate: '2024-01-10',
      status: 'new',
      segment: 'occasional'
    }
  ];

  const getStatusBadge = (status: CustomerData['status']) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'inactive':
        return <Badge variant="secondary">Inactive</Badge>;
      case 'new':
        return <Badge variant="default">New</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getSegmentBadge = (segment: CustomerData['segment']) => {
    switch (segment) {
      case 'vip':
        return <Badge variant="default" className="bg-purple-100 text-purple-800">VIP</Badge>;
      case 'regular':
        return <Badge variant="default" className="bg-blue-100 text-blue-800">Regular</Badge>;
      case 'occasional':
        return <Badge variant="secondary">Occasional</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const handleExport = () => {
    console.log('Exporting customer report...');
  };

  const filteredCustomers = topCustomersData.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSegment = selectedSegment === 'all' || customer.segment === selectedSegment;
    return matchesSearch && matchesSegment;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Analytics</h1>
          <p className="text-gray-600 mt-1">Comprehensive customer insights and behavior analysis</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>

          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {customerMetrics.map((metric, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{metric.value}</p>
                <div className="flex items-center mt-2">
                  {metric.changeType === 'increase' ? (
                    <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    metric.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">vs last period</span>
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <metric.icon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Acquisition */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Customer Acquisition</h3>
            <Badge variant="secondary">Monthly Growth</Badge>
          </div>
          <LineChart
            data={customerAcquisitionData}
            width={500}
            height={300}
            color="#3B82F6"
            showGrid={true}
            showDots={true}
          />
        </Card>

        {/* Customer Segmentation */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Customer Segmentation</h3>
            <Badge variant="secondary">By Value</Badge>
          </div>
          <DonutChart
            data={customerSegmentation}
            showLegend={true}
          />
        </Card>

        {/* Customers by Region */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Customers by Region</h3>
            <Badge variant="secondary">Geographic Distribution</Badge>
          </div>
          <BarChart
            data={customersByRegion.map(item => ({
              label: item.label,
              value: Math.round(item.value / 100),
              color: item.color
            }))}
            width={500}
            height={300}
            defaultColor="#10B981"
            showGrid={true}
            showValues={true}
          />
        </Card>

        {/* Customer Retention */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Customer Retention Rate</h3>
            <Badge variant="secondary">Cohort Analysis</Badge>
          </div>
          <LineChart
            data={customerRetention}
            width={500}
            height={300}
            color="#F59E0B"
            showGrid={true}
            showDots={true}
          />
        </Card>
      </div>

      {/* Top Customers Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Top Customers</h3>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            
            <select
              value={selectedSegment}
              onChange={(e) => setSelectedSegment(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="all">All Segments</option>
              <option value="vip">VIP</option>
              <option value="regular">Regular</option>
              <option value="occasional">Occasional</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Join Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Order Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Order
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Segment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                    <div className="text-sm text-gray-500">{customer.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(customer.joinDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatNumber(customer.totalOrders)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(customer.totalSpent)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(customer.averageOrderValue)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                      {new Date(customer.lastOrderDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getSegmentBadge(customer.segment)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(customer.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export { CustomerReport };