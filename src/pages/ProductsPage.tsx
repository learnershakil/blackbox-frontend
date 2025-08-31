import { useState, useEffect } from 'react';
import { ProductList } from '@/components/products';
import { Sidebar } from '@/components/layout';
import { Card } from '@/components/ui';
import type { Product, ProductFilters } from '@/types';

// Mock products data
const mockProducts: Product[] = [
  {
    _id: '1',
    name: 'Apple iPhone 15 Pro',
    slug: 'apple-iphone-15-pro',
    basePrice: 999,
    salePrice: 899,
    category: 'smartphones',
    totalStock: 25,
    images: [{ public_id: 'img1', url: '/placeholder-phone.jpg' }],
    tags: ['smartphone', 'apple', 'premium'],
    isActive: true,
    isFeatured: true,
    averageRating: 4.8,
    totalReviews: 156,
    brand: 'Apple',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    _id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    basePrice: 1199,
    category: 'smartphones',
    totalStock: 18,
    images: [{ public_id: 'img2', url: '/placeholder-phone.jpg' }],
    tags: ['smartphone', 'samsung', 'premium'],
    isActive: true,
    averageRating: 4.7,
    totalReviews: 89,
    brand: 'Samsung',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
  },
  {
    _id: '3',
    name: 'MacBook Pro 14-inch',
    slug: 'macbook-pro-14-inch',
    basePrice: 1999,
    category: 'laptops',
    totalStock: 12,
    images: [{ public_id: 'img3', url: '/placeholder-laptop.jpg' }],
    tags: ['laptop', 'apple', 'professional'],
    isActive: true,
    isFeatured: true,
    averageRating: 4.9,
    totalReviews: 203,
    brand: 'Apple',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
  },
  {
    _id: '4',
    name: 'Sony WH-1000XM5 Headphones',
    slug: 'sony-wh-1000xm5-headphones',
    basePrice: 399,
    salePrice: 349,
    category: 'audio',
    totalStock: 35,
    images: [{ public_id: 'img4', url: '/placeholder-headphones.jpg' }],
    tags: ['headphones', 'sony', 'wireless', 'noise-cancelling'],
    isActive: true,
    averageRating: 4.6,
    totalReviews: 124,
    brand: 'Sony',
    createdAt: '2024-01-12T00:00:00Z',
    updatedAt: '2024-01-12T00:00:00Z',
  },
];

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<ProductFilters>({});

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        setProducts(mockProducts);
      } catch (err) {
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [filters]);

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <Sidebar
                filters={filters}
                onFiltersChange={handleFiltersChange}
              />
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Products</h1>
                <p className="text-gray-600 mt-2">
                  Discover our latest collection of electronics and gadgets
                </p>
              </div>

              <ProductList
                products={products}
                loading={loading}
                error={error}
                filters={filters}
                onFiltersChange={handleFiltersChange}
                showViewToggle={true}
                showSortOptions={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;