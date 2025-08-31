import React, { useState } from 'react';
import { 
  Download,
  Filter,
  Calendar,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LineChart, BarChart } from '@/components/charts';
import { formatPrice, formatNumber } from '@/utils/format';

interface SalesMetric {
  label: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ComponentType<{ className?: string }>;
}

interface SalesData {
  period: string;
  revenue: number;
  orders: number;
  avgOrderValue: number;
  conversionRate: number;
}

const SalesReport: React.FC = () => {
  const [dateRange, setDateRange] = useState('30d');
  const [viewType, setViewType] = useState<'daily' | 'weekly' | 'monthly'>('daily');

  // Mock data - replace with actual API calls
  const salesMetrics: SalesMetric[] = [
    {
      label: 'Total Revenue',
      value: formatPrice(267849.32),
      change: '+18.2%',
      changeType: 'increase',
      icon: DollarSign
    },
    {
      label: 'Total Orders',
      value: formatNumber(3847),
      change: '+12.8%',
      changeType: 'increase',
      icon: ShoppingCart
    },
    {
      label: 'Average Order Value',
      value: formatPrice(69.62),
      change: '+4.7%',
      changeType: 'increase',
      icon: TrendingUp
    },
    {
      label: 'Conversion Rate',
      value: '3.47%',
      change: '-0.3%',
      changeType: 'decrease',
      icon: ArrowUpRight
    }
  ];

  const dailySalesData = [
    { label: 'Mon', value: 12450 },
    { label: 'Tue', value: 13200 },
    { label: 'Wed', value: 11890 },
    { label: 'Thu', value: 14560 },
    { label: 'Fri', value: 16780 },
    { label: 'Sat', value: 18920 },
    { label: 'Sun', value: 15640 }
  ];

  const salesByHourData = [
    { label: '6AM', value: 245 },
    { label: '9AM', value: 567 },
    { label: '12PM', value: 890 },
    { label: '3PM', value: 743 },
    { label: '6PM', value: 1234 },
    { label: '9PM', value: 1567 },
    { label: '12AM', value: 432 }
  ];

  const topProductsSales = [
    { label: 'Wireless Headphones', value: 45670, color: '#3B82F6' },
    { label: 'Smart Watch', value: 38950, color: '#10B981' },
    { label: 'Gaming Keyboard', value: 29340, color: '#F59E0B' },
    { label: 'USB-C Hub', value: 23780, color: '#EF4444' },
    { label: 'Bluetooth Speaker', value: 18920, color: '#8B5CF6' }
  ];

  const salesByRegionData = [
    { label: 'North America', value: 89340, color: '#3B82F6' },
    { label: 'Europe', value: 76820, color: '#10B981' },
    { label: 'Asia Pacific', value: 54670, color: '#F59E0B' },
    { label: 'Latin America', value: 32190, color: '#EF4444' },
    { label: 'Others', value: 14829, color: '#8B5CF6' }
  ];

  const detailedSalesData: SalesData[] = [
    {
      period: '2024-01-01',
      revenue: 12450.32,
      orders: 89,
      avgOrderValue: 139.89,
      conversionRate: 3.2
    },
    {
      period: '2024-01-02',
      revenue: 13200.45,
      orders: 94,
      avgOrderValue: 140.43,
      conversionRate: 3.4
    },
    {
      period: '2024-01-03',
      revenue: 11890.12,
      orders: 85,
      avgOrderValue: 139.88,
      conversionRate: 3.1
    },
    {
      period: '2024-01-04',
      revenue: 14560.78,
      orders: 103,
      avgOrderValue: 141.37,
      conversionRate: 3.6
    },
    {
      period: '2024-01-05',
      revenue: 16780.90,
      orders: 118,
      avgOrderValue: 142.21,
      conversionRate: 3.8
    }
  ];

  const handleExport = () => {
    console.log('Exporting sales report...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sales Report</h1>
          <p className="text-gray-600 mt-1">Detailed sales performance and revenue analytics</p>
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
        {salesMetrics.map((metric, index) => (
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
        {/* Daily Sales Trend */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Daily Sales Trend</h3>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewType === 'daily' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewType('daily')}
              >
                Daily
              </Button>
              <Button
                variant={viewType === 'weekly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewType('weekly')}
              >
                Weekly
              </Button>
              <Button
                variant={viewType === 'monthly' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewType('monthly')}
              >
                Monthly
              </Button>
            </div>
          </div>
          <LineChart
            data={dailySalesData}
            width={500}
            height={300}
            color="#3B82F6"
            showGrid={true}
            showDots={true}
          />
        </Card>

        {/* Sales by Hour */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales by Hour</h3>
            <Badge variant="secondary">Today</Badge>
          </div>
          <BarChart
            data={salesByHourData}
            width={500}
            height={300}
            defaultColor="#10B981"
            showGrid={true}
            showValues={true}
          />
        </Card>

        {/* Top Products by Revenue */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Products by Revenue</h3>
            <Badge variant="secondary">This Month</Badge>
          </div>
          <BarChart
            data={topProductsSales.map(item => ({
              label: item.label,
              value: Math.round(item.value / 100),
              color: item.color
            }))}
            width={500}
            height={300}
            defaultColor="#F59E0B"
            showGrid={true}
            showValues={true}
          />
        </Card>

        {/* Sales by Region */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Sales by Region</h3>
            <Badge variant="secondary">Last 30 Days</Badge>
          </div>
          <BarChart
            data={salesByRegionData.map(item => ({
              label: item.label,
              value: Math.round(item.value / 100),
              color: item.color
            }))}
            width={500}
            height={300}
            defaultColor="#8B5CF6"
            showGrid={true}
            showValues={true}
          />
        </Card>
      </div>

      {/* Detailed Sales Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Detailed Sales Data</h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export Table
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Order Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Conversion Rate
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {detailedSalesData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {new Date(row.period).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(row.revenue)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatNumber(row.orders)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(row.avgOrderValue)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {row.conversionRate}%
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

export { SalesReport };