import React, { useState } from 'react';
import { 
  Package,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  Archive,
  Star,
  AlertTriangle,
  Image as ImageIcon,
  DollarSign,
  ShoppingCart
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Checkbox } from '@/components/ui/Checkbox';
import { ProductForm } from './ProductForm';
import { formatPrice, formatNumber } from '@/utils/format';
import type { ProductImage } from '@/types';

interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  productCount: number;
}

interface AdminProductItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  images: ProductImage[];
  category: AdminCategory;
  categoryId: string;
  brand: string;
  sku: string;
  stock: number;
  lowStockThreshold: number;
  status: 'active' | 'inactive' | 'out-of-stock' | 'discontinued';
  featured: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  weight: number;
  dimensions: { length: number; width: number; height: number };
  createdAt: string;
  updatedAt: string;
  totalSold: number;
  revenue: number;
  views: number;
}

const AdminProducts: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  
  // Product form state
  const [productFormOpen, setProductFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);

  // Product form handlers
  const handleAddProduct = () => {
    setEditingProduct(null);
    setProductFormOpen(true);
  };

  const handleEditProduct = (productId: string) => {
    setEditingProduct(productId);
    setProductFormOpen(true);
  };

  const handleProductFormSubmit = (data: any) => {
    console.log('Product form data:', data);
    // Here you would make API call to create/update product
    setProductFormOpen(false);
    setEditingProduct(null);
  };

  const handleProductFormClose = () => {
    setProductFormOpen(false);
    setEditingProduct(null);
  };

  // Mock data - replace with actual API calls
  const categories = [
    { id: '1', name: 'Audio & Headphones', slug: 'audio-headphones', description: '', productCount: 45 },
    { id: '2', name: 'Smart Watches', slug: 'smart-watches', description: '', productCount: 32 },
    { id: '3', name: 'Gaming Accessories', slug: 'gaming-accessories', description: '', productCount: 28 },
    { id: '4', name: 'Mobile Accessories', slug: 'mobile-accessories', description: '', productCount: 67 }
  ];

  const products: AdminProductItem[] = [
    {
      id: '1',
      name: 'Wireless Noise-Cancelling Headphones Pro',
      slug: 'wireless-headphones-pro',
      description: 'Premium wireless headphones with active noise cancellation',
      shortDescription: 'Premium wireless headphones',
      price: 299.99,
      originalPrice: 349.99,
      images: [{ public_id: 'headphones-1', url: '/images/headphones-1.jpg' }],
      category: { id: '1', name: 'Audio & Headphones', slug: 'audio-headphones', description: '', productCount: 45 },
      categoryId: '1',
      brand: 'AudioTech',
      sku: 'AT-WHP-001',
      stock: 156,
      lowStockThreshold: 20,
      status: 'active' as const,
      featured: true,
      rating: 4.8,
      reviewCount: 245,
      tags: ['wireless', 'noise-cancelling', 'premium'],
      weight: 0.8,
      dimensions: { length: 20, width: 18, height: 8 },
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-20T14:30:00Z',
      totalSold: 1234,
      revenue: 369860.66,
      views: 15678
    },
    {
      id: '2',
      name: 'Smart Watch Series X with GPS',
      slug: 'smart-watch-series-x',
      description: 'Advanced smartwatch with GPS tracking and health monitoring',
      shortDescription: 'Advanced smartwatch with GPS',
      price: 449.99,
      originalPrice: 499.99,
      images: [{ public_id: 'smartwatch-1', url: '/images/smartwatch-1.jpg' }],
      category: { id: '2', name: 'Smart Watches', slug: 'smart-watches', description: '', productCount: 32 },
      categoryId: '2',
      brand: 'TechTime',
      sku: 'TT-SW-002',
      stock: 89,
      lowStockThreshold: 15,
      status: 'active' as const,
      featured: true,
      rating: 4.6,
      reviewCount: 189,
      tags: ['smartwatch', 'gps', 'health'],
      weight: 0.3,
      dimensions: { length: 4.5, width: 4.5, height: 1.2 },
      createdAt: '2024-01-10T09:00:00Z',
      updatedAt: '2024-01-18T16:45:00Z',
      totalSold: 987,
      revenue: 443762.13,
      views: 12456
    },
    {
      id: '3',
      name: 'Gaming Mechanical Keyboard RGB',
      slug: 'gaming-keyboard-rgb',
      description: 'High-performance mechanical keyboard with RGB lighting',
      shortDescription: 'High-performance mechanical keyboard',
      price: 179.99,
      originalPrice: 199.99,
      images: [{ public_id: 'keyboard-1', url: '/images/keyboard-1.jpg' }],
      category: { id: '3', name: 'Gaming Accessories', slug: 'gaming-accessories', description: '', productCount: 28 },
      categoryId: '3',
      brand: 'GameForce',
      sku: 'GF-KB-003',
      stock: 12,
      lowStockThreshold: 20,
      status: 'active' as const,
      featured: false,
      rating: 4.7,
      reviewCount: 156,
      tags: ['gaming', 'mechanical', 'rgb'],
      weight: 1.2,
      dimensions: { length: 44, width: 13, height: 3.5 },
      createdAt: '2024-01-08T11:30:00Z',
      updatedAt: '2024-01-16T13:20:00Z',
      totalSold: 756,
      revenue: 136074.44,
      views: 9823
    },
    {
      id: '4',
      name: 'USB-C Hub 8-in-1 with Power Delivery',
      slug: 'usb-c-hub-8in1',
      description: '8-in-1 USB-C hub with power delivery and 4K display support',
      shortDescription: '8-in-1 USB-C hub',
      price: 89.99,
      originalPrice: 109.99,
      images: [{ public_id: 'hub-1', url: '/images/hub-1.jpg' }],
      category: { id: '4', name: 'Mobile Accessories', slug: 'mobile-accessories', description: '', productCount: 67 },
      categoryId: '4',
      brand: 'ConnectPro',
      sku: 'CP-HUB-004',
      stock: 0,
      lowStockThreshold: 10,
      status: 'out-of-stock' as const,
      featured: false,
      rating: 4.4,
      reviewCount: 98,
      tags: ['usb-c', 'hub', 'power-delivery'],
      weight: 0.25,
      dimensions: { length: 12, width: 5, height: 1.5 },
      createdAt: '2024-01-05T14:15:00Z',
      updatedAt: '2024-01-12T10:10:00Z',
      totalSold: 543,
      revenue: 48863.57,
      views: 7654
    },
    {
      id: '5',
      name: 'Portable Bluetooth Speaker Waterproof',
      slug: 'bluetooth-speaker-waterproof',
      description: 'Waterproof portable Bluetooth speaker with 360° sound',
      shortDescription: 'Waterproof portable speaker',
      price: 129.99,
      originalPrice: 149.99,
      images: [{ public_id: 'speaker-1', url: '/images/speaker-1.jpg' }],
      category: { id: '1', name: 'Audio & Headphones', slug: 'audio-headphones', description: '', productCount: 45 },
      categoryId: '1',
      brand: 'SoundWave',
      sku: 'SW-SPK-005',
      stock: 234,
      lowStockThreshold: 25,
      status: 'inactive' as const,
      featured: false,
      rating: 4.3,
      reviewCount: 187,
      tags: ['bluetooth', 'waterproof', 'portable'],
      weight: 0.6,
      dimensions: { length: 18, width: 7, height: 7 },
      createdAt: '2024-01-03T16:45:00Z',
      updatedAt: '2024-01-14T09:30:00Z',
      totalSold: 432,
      revenue: 56157.68,
      views: 6789
    }
  ];

  const getStatusBadge = (status: AdminProductItem['status']) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'inactive':
        return <Badge variant="secondary">Inactive</Badge>;
      case 'out-of-stock':
        return <Badge variant="destructive">Out of Stock</Badge>;
      case 'discontinued':
        return <Badge variant="secondary">Discontinued</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getStockBadge = (product: AdminProductItem) => {
    if (product.stock === 0) {
      return <Badge variant="destructive">Out of Stock</Badge>;
    } else if (product.stock <= product.lowStockThreshold) {
      return <Badge variant="warning">Low Stock</Badge>;
    }
    return <Badge variant="success">In Stock</Badge>;
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  };

  const handleBulkAction = (action: string) => {
    console.log(`Bulk action: ${action}`, selectedProducts);
    setSelectedProducts([]);
  };

  const handleDeleteProduct = (productId: string) => {
    setProductToDelete(productId);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      console.log('Deleting product:', productToDelete);
      setProductToDelete(null);
    }
    setShowDeleteModal(false);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.categoryId === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || product.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    let aValue: any = a[sortBy as keyof AdminProductItem];
    let bValue: any = b[sortBy as keyof AdminProductItem];
    
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
          <p className="text-gray-600 mt-1">Manage your product catalog, inventory, and categories</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          
          <Button onClick={handleAddProduct}>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{formatNumber(products.length)}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Products</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {formatNumber(products.filter(p => p.status === 'active').length)}
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Star className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {formatNumber(products.filter(p => p.stock <= p.lowStockThreshold && p.stock > 0).length)}
              </p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Out of Stock</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">
                {formatNumber(products.filter(p => p.stock === 0).length)}
              </p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex items-center space-x-4">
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
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="out-of-stock">Out of Stock</option>
              <option value="discontinued">Discontinued</option>
            </select>

            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field);
                setSortOrder(order as 'asc' | 'desc');
              }}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="name-asc">Name A-Z</option>
              <option value="name-desc">Name Z-A</option>
              <option value="price-asc">Price Low-High</option>
              <option value="price-desc">Price High-Low</option>
              <option value="stock-asc">Stock Low-High</option>
              <option value="stock-desc">Stock High-Low</option>
              <option value="createdAt-desc">Newest First</option>
              <option value="createdAt-asc">Oldest First</option>
            </select>

            <div className="flex items-center border border-gray-300 rounded-lg p-1">
              <Button
                variant={viewMode === 'table' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('table')}
                className="px-2"
              >
                Table
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="px-2"
              >
                Grid
              </Button>
            </div>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedProducts.length > 0 && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg flex items-center justify-between">
            <span className="text-sm text-blue-700">
              {selectedProducts.length} product(s) selected
            </span>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline" onClick={() => handleBulkAction('activate')}>
                Activate
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleBulkAction('deactivate')}>
                Deactivate
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleBulkAction('archive')}>
                <Archive className="h-4 w-4 mr-1" />
                Archive
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleBulkAction('delete')}>
                <Trash2 className="h-4 w-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Products Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">
                  <Checkbox
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Checkbox
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => handleSelectProduct(product.id)}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <ImageIcon className="h-6 w-6 text-gray-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-500">SKU: {product.sku}</div>
                        <div className="text-xs text-gray-400">{product.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.category.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatPrice(product.price)}</div>
                    {product.originalPrice && product.originalPrice !== product.price && (
                      <div className="text-xs text-gray-500 line-through">
                        {formatPrice(product.originalPrice)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatNumber(product.stock)}</div>
                    <div className="mt-1">{getStockBadge(product)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(product.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div className="flex items-center text-xs text-gray-500 mb-1">
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        {formatNumber(product.totalSold)} sold
                      </div>
                      <div className="flex items-center text-xs text-gray-500 mb-1">
                        <DollarSign className="h-3 w-3 mr-1" />
                        {formatPrice(product.revenue)}
                      </div>
                      <div className="flex items-center text-xs text-gray-500">
                        <Eye className="h-3 w-3 mr-1" />
                        {formatNumber(product.views)} views
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center space-x-1">
                      <Button variant="ghost" size="sm" onClick={() => console.log('View', product.id)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleEditProduct(product.id)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteProduct(product.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex justify-between sm:hidden">
            <Button variant="outline">Previous</Button>
            <Button variant="outline">Next</Button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
                <span className="font-medium">{filteredProducts.length}</span> results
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

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Product"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete this product? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete Product
            </Button>
          </div>
        </div>
      </Modal>

      {/* Product Form Modal */}
      <ProductForm
        isOpen={productFormOpen}
        onClose={handleProductFormClose}
        onSubmit={handleProductFormSubmit}
        mode={editingProduct ? 'edit' : 'create'}
        initialData={editingProduct ? products.find(p => p.id === editingProduct) : undefined}
      />
    </div>
  );
};

export { AdminProducts };