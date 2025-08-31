import React, { useState, useMemo } from 'react';
import { Grid, List } from 'lucide-react';
import type { Product, ProductFilters } from '@/types';
import { ProductCard } from '@/components/ui';
import { Button, Select, EmptyState, LoadingSpinner } from '@/components/ui';
import { cn } from '@/utils';

interface ProductListProps {
  products: Product[];
  loading?: boolean;
  error?: string | null;
  filters?: ProductFilters;
  onFiltersChange?: (filters: ProductFilters) => void;
  className?: string;
  showViewToggle?: boolean;
  showSortOptions?: boolean;
  emptyStateMessage?: string;
}

type ViewMode = 'grid' | 'list';
type SortOption = 'newest' | 'oldest' | 'price_low_high' | 'price_high_low' | 'rating_high_low' | 'rating_low_high' | 'name_a_z' | 'name_z_a' | 'popularity';

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_low_high', label: 'Price: Low to High' },
  { value: 'price_high_low', label: 'Price: High to Low' },
  { value: 'rating_high_low', label: 'Rating: High to Low' },
  { value: 'rating_low_high', label: 'Rating: Low to High' },
  { value: 'name_a_z', label: 'Name: A to Z' },
  { value: 'name_z_a', label: 'Name: Z to A' },
  { value: 'popularity', label: 'Most Popular' },
];

export const ProductList: React.FC<ProductListProps> = ({
  products,
  loading = false,
  error = null,
  onFiltersChange,
  className,
  showViewToggle = true,
  showSortOptions = true,
  emptyStateMessage = "No products found matching your criteria.",
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Sort products based on selected option
  const sortedProducts = useMemo(() => {
    const sorted = [...products];
    
    switch (sortBy) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      case 'price_low_high':
        return sorted.sort((a, b) => (a.salePrice || a.basePrice) - (b.salePrice || b.basePrice));
      case 'price_high_low':
        return sorted.sort((a, b) => (b.salePrice || b.basePrice) - (a.salePrice || a.basePrice));
      case 'rating_high_low':
        return sorted.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
      case 'rating_low_high':
        return sorted.sort((a, b) => (a.averageRating || 0) - (b.averageRating || 0));
      case 'name_a_z':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name_z_a':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'popularity':
        return sorted.sort((a, b) => (b.totalReviews || 0) - (a.totalReviews || 0));
      default:
        return sorted;
    }
  }, [products, sortBy]);

  const handleSortChange = (value: string) => {
    setSortBy(value as SortOption);
  };

  if (loading) {
    return (
      <div className={cn("flex items-center justify-center py-12", className)}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className={cn("py-12", className)}>
        <EmptyState
          title="Error Loading Products"
          description={error}
          action={{
            label: "Try Again",
            onClick: () => window.location.reload(),
            variant: "primary"
          }}
        />
      </div>
    );
  }

  if (sortedProducts.length === 0) {
    return (
      <div className={cn("py-12", className)}>
        <EmptyState
          title="No Products Found"
          description={emptyStateMessage}
          action={onFiltersChange ? {
            label: "Clear Filters",
            onClick: () => onFiltersChange({}),
            variant: "outline"
          } : undefined}
        />
      </div>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-4 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>{sortedProducts.length} products found</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Sort Options */}
          {showSortOptions && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 hidden sm:block">Sort by:</span>
              <Select
                value={sortBy}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleSortChange(e.target.value)}
                options={SORT_OPTIONS}
                className="w-48"
              />
            </div>
          )}

          {/* View Toggle */}
          {showViewToggle && (
            <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="px-3"
              >
                <Grid className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">Grid</span>
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="px-3"
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline ml-1">List</span>
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Products Grid/List */}
      <div className={cn(
        viewMode === 'grid' 
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          : "space-y-4"
      )}>
        {sortedProducts.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            variant={viewMode === 'list' ? 'horizontal' : 'vertical'}
            className={viewMode === 'list' ? 'w-full' : ''}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;