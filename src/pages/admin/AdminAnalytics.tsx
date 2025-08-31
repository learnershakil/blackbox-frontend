import React, { useState } from 'react';
import { 
  Download,
  Filter,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Eye,
  RefreshCw
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LineChart, BarChart, DonutChart } from '@/components/charts';
import { formatPrice, formatNumber } from '@/utils/format';

type TimeRange = '7d' | '30d' | '90d' | '1y';

interface MetricCard {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ComponentType<{ className?: string }>;
  trend: number[];
}

const AdminAnalytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  const handleExport = () => {
    // Simulate export functionality
    console.log('Exporting analytics data...');
  };

  // Mock data - replace with actual API calls
  const metrics: MetricCard[] = [
    {
      title: 'Total Revenue',
      value: formatPrice(145267.89),
      change: '+12.5%',
      changeType: 'increase',
      icon: DollarSign,
      trend: [12000, 13500, 14200, 13800, 15600, 16200, 14526]
    },
    {
      title: 'Total Orders',
      value: formatNumber(2847),
      change: '+8.2%',
      changeType: 'increase',
      icon: ShoppingCart,
      trend: [245, 267, 289, 278, 312, 335, 285]
    },
    {
      title: 'New Customers',
      value: formatNumber(1234),
      change: '+15.3%',
      changeType: 'increase',
      icon: Users,
      trend: [89, 95, 102, 98, 115, 123, 123]
    },
    {
      title: 'Avg Order Value',
      value: formatPrice(89.47),
      change: '-2.1%',
      changeType: 'decrease',
      icon: TrendingUp,
      trend: [85, 87, 89, 91, 88, 86, 89]
    }
  ];

  const salesData = [
    { label: 'Jan', value: 12500 },
    { label: 'Feb', value: 13200 },
    { label: 'Mar', value: 11800 },
    { label: 'Apr', value: 14500 },
    { label: 'May', value: 16200 },
    { label: 'Jun', value: 15800 },
    { label: 'Jul', value: 17200 },
    { label: 'Aug', value: 16800 },
    { label: 'Sep', value: 18500 },
    { label: 'Oct', value: 19200 },
    { label: 'Nov', value: 20100 },
    { label: 'Dec', value: 21500 }
  ];

  const categoryData = [
    { label: 'Electronics', value: 45, color: '#3B82F6' },
    { label: 'Clothing', value: 25, color: '#10B981' },
    { label: 'Home & Garden', value: 15, color: '#F59E0B' },
    { label: 'Sports', value: 10, color: '#EF4444' },
    { label: 'Books', value: 5, color: '#8B5CF6' }
  ];

  const topProductsData = [
    { label: 'Wireless Headphones', value: 234, color: '#3B82F6' },
    { label: 'Smart Watch', value: 189, color: '#10B981' },
    { label: 'Gaming Keyboard', value: 156, color: '#F59E0B' },
    { label: 'USB-C Hub', value: 134, color: '#EF4444' },
    { label: 'Bluetooth Speaker', value: 98, color: '#8B5CF6' }
  ];

  const revenueByChannelData = [
    { label: 'Direct', value: 35, color: '#3B82F6' },
    { label: 'Social Media', value: 25, color: '#10B981' },
    { label: 'Email', value: 20, color: '#F59E0B' },
    { label: 'Search', value: 15, color: '#EF4444' },
    { label: 'Referral', value: 5, color: '#8B5CF6' }
  ];

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
          <p className="text-gray-600 mt-1">Comprehensive business insights and performance metrics</p>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as TimeRange)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            {timeRangeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <Button variant="outline" onClick={handleRefresh} disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          
          <Button variant="outline" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          
          <Button>
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{metric.value}</p>
                <div className="flex items-center mt-2">
                  {metric.changeType === 'increase' ? (
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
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
            
            {/* Mini trend chart */}
            <div className="mt-4">
              <LineChart
                data={metric.trend.map((value, index) => ({
                  label: `Day ${index + 1}`,
                  value
                }))}
                width={200}
                height={40}
                color={metric.changeType === 'increase' ? '#10B981' : '#EF4444'}
                showGrid={false}
                showDots={false}
                className="opacity-75"
              />
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Trend */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales Trend</h3>
            <Badge variant="secondary">Monthly</Badge>
          </div>
          <LineChart
            data={salesData}
            width={500}
            height={300}
            color="#3B82F6"
            showGrid={true}
            showDots={true}
          />
        </Card>

        {/* Revenue by Category */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Revenue by Category</h3>
            <Badge variant="secondary">This Month</Badge>
          </div>
          <DonutChart
            data={categoryData}
            size={300}
            strokeWidth={30}
            showLabels={true}
            showLegend={true}
          />
        </Card>

        {/* Top Products */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Products by Sales</h3>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              View All
            </Button>
          </div>
          <BarChart
            data={topProductsData}
            width={500}
            height={300}
            defaultColor="#10B981"
            showGrid={true}
            showValues={true}
          />
        </Card>

        {/* Revenue by Channel */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Revenue by Channel</h3>
            <Badge variant="secondary">Last 30 Days</Badge>
          </div>
          <DonutChart
            data={revenueByChannelData}
            size={300}
            strokeWidth={30}
            showLabels={true}
            showLegend={true}
          />
        </Card>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Insights</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Revenue Growth</p>
                <p className="text-xs text-gray-600">12.5% increase from last month</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Top Category</p>
                <p className="text-xs text-gray-600">Electronics leading with 45% of sales</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Customer Acquisition</p>
                <p className="text-xs text-gray-600">15.3% more new customers this month</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="text-sm">
              <p className="font-medium text-gray-900">New order from Premium Customer</p>
              <p className="text-gray-600">2 minutes ago</p>
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-900">Product review submitted</p>
              <p className="text-gray-600">15 minutes ago</p>
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-900">Inventory alert triggered</p>
              <p className="text-gray-600">1 hour ago</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Goals</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Monthly Revenue Target</span>
                <span>87%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Customer Satisfaction</span>
                <span>94%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Order Fulfillment</span>
                <span>98%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export { AdminAnalytics };