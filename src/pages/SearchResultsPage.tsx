import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';
import { ProductList, ProductSearch } from '@/components/products';
import { Button, Card, Badge } from '@/components/ui';
import { Sidebar } from '@/components/layout';
import { cn } from '@/utils';
import type { Product, ProductFilters } from '@/types';

// Mock data for demonstration
const mockSearchResults: Product[] = [
  {
    _id: '1',
    name: 'Apple iPhone 15 Pro',
    slug: 'apple-iphone-15-pro',
    basePrice: 999,
    salePrice: 899,
    category: 'cat1',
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
    category: 'cat1',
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
];

const TRENDING_SEARCHES = ['iPhone', 'Samsung Galaxy', 'Laptops', 'Headphones', 'Smart Watch'];

export const SearchResultsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const brand = searchParams.get('brand') || '';
  const inStock = searchParams.get('inStock') === 'true';

  // Simulate search API call
  useEffect(() => {
    if (query) {
      setLoading(true);
      setError(null);
      
      // Simulate API delay
      const timer = setTimeout(() => {
        try {
          // Filter mock results based on query
          const filtered = mockSearchResults.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.brand?.toLowerCase().includes(query.toLowerCase()) ||
            product.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
          );
          
          setProducts(filtered);
        } catch (err) {
          setError('Failed to search products. Please try again.');
        } finally {
          setLoading(false);
        }
      }, 500);

      return () => clearTimeout(timer);
    } else {
      setProducts([]);
    }
  }, [query, category, minPrice, maxPrice, brand, inStock]);

  const handleSearch = (newQuery: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (newQuery) {
      newParams.set('q', newQuery);
    } else {
      newParams.delete('q');
    }
    setSearchParams(newParams);
  };

  const handleFiltersChange = (filters: ProductFilters) => {
    const newParams = new URLSearchParams(searchParams);
    
    // Update search params based on filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== null) {
        newParams.set(key, String(value));
      } else {
        newParams.delete(key);
      }
    });
    
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    const newParams = new URLSearchParams();
    if (query) {
      newParams.set('q', query);
    }
    setSearchParams(newParams);
  };

  const activeFiltersCount = [category, minPrice, maxPrice, brand, inStock].filter(Boolean).length;

  const currentFilters: ProductFilters = {
    search: query,
    category: category || undefined,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    brand: brand || undefined,
    inStock: inStock || undefined,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex-1 max-w-2xl">
              <ProductSearch
                onSearch={handleSearch}
                onProductSelect={(product) => navigate(`/products/${product.slug}`)}
                suggestions={[]}
                recentSearches={[]}
                trendingSearches={TRENDING_SEARCHES}
                placeholder="Search for products..."
                className="w-full"
              />
            </div>
            
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge className="ml-2 px-1.5 py-0.5 text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </div>

          {/* Search Info */}
          {query && (
            <div className="mt-4 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Search Results
                </h1>
                <p className="text-gray-600 mt-1">
                  {loading ? 'Searching...' : `Showing results for "${query}"`}
                </p>
              </div>
              
              {activeFiltersCount > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                  className="hidden sm:flex"
                >
                  <X className="h-4 w-4 mr-1" />
                  Clear Filters
                </Button>
              )}
            </div>
          )}

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {category && (
                <Badge variant="outline" className="px-3 py-1">
                  Category: {category}
                  <button
                    onClick={() => handleFiltersChange({ ...currentFilters, category: undefined })}
                    className="ml-2 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {brand && (
                <Badge variant="outline" className="px-3 py-1">
                  Brand: {brand}
                  <button
                    onClick={() => handleFiltersChange({ ...currentFilters, brand: undefined })}
                    className="ml-2 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {(minPrice || maxPrice) && (
                <Badge variant="outline" className="px-3 py-1">
                  Price: ${minPrice || '0'} - ${maxPrice || '∞'}
                  <button
                    onClick={() => handleFiltersChange({ 
                      ...currentFilters, 
                      minPrice: undefined, 
                      maxPrice: undefined 
                    })}
                    className="ml-2 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {inStock && (
                <Badge variant="outline" className="px-3 py-1">
                  In Stock Only
                  <button
                    onClick={() => handleFiltersChange({ ...currentFilters, inStock: undefined })}
                    className="ml-2 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Main Content */}
        {!query ? (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Start Your Search
            </h2>
            <p className="text-gray-600 mb-6">
              Enter a product name, brand, or category to find what you're looking for
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Trending Searches</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {TRENDING_SEARCHES.map((search) => (
                    <Button
                      key={search}
                      variant="outline"
                      size="sm"
                      onClick={() => handleSearch(search)}
                    >
                      {search}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className={cn(
            "grid gap-6",
            showFilters || activeFiltersCount > 0 ? "lg:grid-cols-4" : "grid-cols-1"
          )}>
            {/* Filters Sidebar */}
            <div className={cn(
              "lg:col-span-1",
              showFilters ? "block" : "hidden lg:block"
            )}>
              <Card className="sticky top-6">
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Filters</h3>
                    {activeFiltersCount > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearFilters}
                      >
                        Clear All
                      </Button>
                    )}
                  </div>
                </div>
                <Sidebar
                  filters={currentFilters}
                  onFiltersChange={handleFiltersChange}
                  className="border-0 shadow-none"
                />
              </Card>
            </div>

            {/* Products List */}
            <div className={cn(
              showFilters || activeFiltersCount > 0 ? "lg:col-span-3" : "col-span-1"
            )}>
              <ProductList
                products={products}
                loading={loading}
                error={error}
                filters={currentFilters}
                onFiltersChange={handleFiltersChange}
                emptyStateMessage={
                  query 
                    ? `No products found for "${query}". Try different keywords or adjust your filters.`
                    : "Start searching to see products."
                }
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultsPage;