import React, { useState } from 'react';
import { 
  Package,
  TrendingUp,
  TrendingDown,
  Star,
  Eye,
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
import { BarChart, DonutChart } from '@/components/charts';
import { formatPrice, formatNumber } from '@/utils/format';

interface ProductMetric {
  label: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ComponentType<{ className?: string }>;
}

interface ProductData {
  id: string;
  name: string;
  category: string;
  revenue: number;
  units: number;
  views: number;
  conversions: number;
  rating: number;
  stock: number;
  status: 'active' | 'low-stock' | 'out-of-stock';
}

const ProductReport: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('revenue');

  // Mock data - replace with actual API calls
  const productMetrics: ProductMetric[] = [
    {
      label: 'Total Products',
      value: formatNumber(1247),
      change: '+8.3%',
      changeType: 'increase',
      icon: Package
    },
    {
      label: 'Top Performer Revenue',
      value: formatPrice(45670),
      change: '+24.1%',
      changeType: 'increase',
      icon: TrendingUp
    },
    {
      label: 'Average Rating',
      value: '4.6',
      change: '+0.2',
      changeType: 'increase',
      icon: Star
    },
    {
      label: 'Out of Stock',
      value: '23',
      change: '-12%',
      changeType: 'decrease',
      icon: TrendingDown
    }
  ];

  const topPerformingProducts = [
    { label: 'Wireless Headphones Pro', value: 456, color: '#3B82F6' },
    { label: 'Smart Watch Series X', value: 389, color: '#10B981' },
    { label: 'Gaming Keyboard RGB', value: 293, color: '#F59E0B' },
    { label: 'USB-C Hub 8-in-1', value: 237, color: '#EF4444' },
    { label: 'Bluetooth Speaker Max', value: 189, color: '#8B5CF6' }
  ];

  const categoryPerformance = [
    { label: 'Audio & Headphones', value: 32.4, color: '#3B82F6' },
    { label: 'Smart Watches', value: 24.8, color: '#10B981' },
    { label: 'Gaming Accessories', value: 18.7, color: '#F59E0B' },
    { label: 'Mobile Accessories', value: 14.2, color: '#EF4444' },
    { label: 'Others', value: 9.9, color: '#8B5CF6' }
  ];

  const productViewsTrend = [
    { label: 'Mon', value: 12450 },
    { label: 'Tue', value: 13200 },
    { label: 'Wed', value: 11890 },
    { label: 'Thu', value: 14560 },
    { label: 'Fri', value: 16780 },
    { label: 'Sat', value: 18920 },
    { label: 'Sun', value: 15640 }
  ];

  const detailedProductData: ProductData[] = [
    {
      id: 'PRD001',
      name: 'Wireless Noise-Cancelling Headphones Pro',
      category: 'Audio & Headphones',
      revenue: 45670.32,
      units: 234,
      views: 8934,
      conversions: 456,
      rating: 4.8,
      stock: 78,
      status: 'active'
    },
    {
      id: 'PRD002',
      name: 'Smart Watch Series X with GPS',
      category: 'Smart Watches',
      revenue: 38950.45,
      units: 189,
      views: 7823,
      conversions: 389,
      rating: 4.6,
      stock: 45,
      status: 'active'
    },
    {
      id: 'PRD003',
      name: 'Gaming Mechanical Keyboard RGB',
      category: 'Gaming Accessories',
      revenue: 29340.12,
      units: 167,
      views: 6789,
      conversions: 293,
      rating: 4.7,
      stock: 5,
      status: 'low-stock'
    },
    {
      id: 'PRD004',
      name: 'USB-C Hub 8-in-1 with Power Delivery',
      category: 'Mobile Accessories',
      revenue: 23780.78,
      units: 145,
      views: 5634,
      conversions: 237,
      rating: 4.5,
      stock: 0,
      status: 'out-of-stock'
    },
    {
      id: 'PRD005',
      name: 'Portable Bluetooth Speaker Waterproof',
      category: 'Audio & Headphones',
      revenue: 18920.90,
      units: 123,
      views: 4567,
      conversions: 189,
      rating: 4.4,
      stock: 67,
      status: 'active'
    }
  ];

  const getStatusBadge = (status: ProductData['status']) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'low-stock':
        return <Badge variant="warning">Low Stock</Badge>;
      case 'out-of-stock':
        return <Badge variant="destructive">Out of Stock</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const handleExport = () => {
    console.log('Exporting product report...');
  };

  const filteredProducts = detailedProductData.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Product Analytics</h1>
          <p className="text-gray-600 mt-1">Comprehensive product performance and analytics insights</p>
        </div>
        
        <div className="flex items-center space-x-3">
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
        {productMetrics.map((metric, index) => (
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
                  <span className="text-sm text-gray-500 ml-1">vs last month</span>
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
        {/* Top Performing Products */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Top Performing Products</h3>
            <Badge variant="secondary">By Units Sold</Badge>
          </div>
          <BarChart
            data={topPerformingProducts}
            width={500}
            height={300}
            defaultColor="#3B82F6"
            showGrid={true}
            showValues={true}
          />
        </Card>

        {/* Category Performance */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Revenue by Category</h3>
            <Badge variant="secondary">Percentage Share</Badge>
          </div>
          <DonutChart
            data={categoryPerformance}
            showLegend={true}
          />
        </Card>

        {/* Product Views Trend */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Product Views Trend</h3>
            <Badge variant="secondary">Last 7 Days</Badge>
          </div>
          <BarChart
            data={productViewsTrend}
            width={1000}
            height={300}
            defaultColor="#10B981"
            showGrid={true}
            showValues={true}
          />
        </Card>
      </div>

      {/* Product Performance Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Product Performance Details</h3>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="all">All Categories</option>
              <option value="Audio & Headphones">Audio & Headphones</option>
              <option value="Smart Watches">Smart Watches</option>
              <option value="Gaming Accessories">Gaming Accessories</option>
              <option value="Mobile Accessories">Mobile Accessories</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="revenue">Sort by Revenue</option>
              <option value="units">Sort by Units</option>
              <option value="views">Sort by Views</option>
              <option value="rating">Sort by Rating</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Units Sold
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Conversion Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    <div className="text-sm text-gray-500">{product.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(product.revenue)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatNumber(product.units)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <Eye className="h-4 w-4 text-gray-400 mr-1" />
                      {formatNumber(product.views)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {((product.conversions / product.views) * 100).toFixed(1)}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      {product.rating}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatNumber(product.stock)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(product.status)}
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

export { ProductReport };