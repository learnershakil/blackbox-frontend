import React from 'react';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import type { Product } from '@/types';
import { Card, CardContent, Button, Badge } from '@/components/ui';
import { cn, formatPrice } from '@/utils';

interface ProductCardProps {
  product: Product;
  variant?: 'vertical' | 'horizontal';
  showQuickActions?: boolean;
  onAddToCart?: (product: Product) => void;
  onAddToWishlist?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'vertical',
  showQuickActions = true,
  onAddToCart,
  onAddToWishlist,
  onQuickView,
  className,
}) => {
  const currentPrice = product.salePrice || product.basePrice;
  const hasDiscount = product.salePrice && product.salePrice < product.basePrice;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.basePrice - product.salePrice!) / product.basePrice) * 100)
    : 0;

  const mainImage = product.images?.[0]?.url || '/placeholder-product.jpg';

  if (variant === 'horizontal') {
    return (
      <Card className={cn("flex flex-row overflow-hidden hover:shadow-lg transition-shadow", className)}>
        <div className="relative w-48 h-48 flex-shrink-0">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {hasDiscount && (
            <Badge className="absolute top-2 left-2 bg-red-500 text-white">
              -{discountPercentage}%
            </Badge>
          )}
          {product.isFeatured && (
            <Badge className="absolute top-2 right-2 bg-blue-500 text-white">
              Featured
            </Badge>
          )}
        </div>

        <CardContent className="flex-1 p-6">
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-lg line-clamp-2 hover:text-blue-600 cursor-pointer">
                {product.name}
              </h3>
              {product.shortDescription && (
                <p className="text-gray-600 text-sm line-clamp-2 mt-1">
                  {product.shortDescription}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              {product.averageRating && (
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{product.averageRating.toFixed(1)}</span>
                  {product.totalReviews && (
                    <span className="text-sm text-gray-500">({product.totalReviews})</span>
                  )}
                </div>
              )}
              {product.brand && (
                <Badge variant="outline" className="text-xs">
                  {product.brand}
                </Badge>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-900">
                    {formatPrice(currentPrice)}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(product.basePrice)}
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-600">
                  {product.totalStock > 0 ? (
                    <span className="text-green-600">In Stock ({product.totalStock})</span>
                  ) : (
                    <span className="text-red-600">Out of Stock</span>
                  )}
                </div>
              </div>

              {showQuickActions && (
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onQuickView?.(product)}
                    className="p-2"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onAddToWishlist?.(product)}
                    className="p-2"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => onAddToCart?.(product)}
                    disabled={product.totalStock === 0}
                    className="px-3"
                  >
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Vertical variant (default)
  return (
    <Card className={cn(
      "group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1",
      className
    )}>
      <div className="relative aspect-square overflow-hidden">
        <img
          src={mainImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 space-y-1">
          {hasDiscount && (
            <Badge className="bg-red-500 text-white">
              -{discountPercentage}%
            </Badge>
          )}
          {product.isFeatured && (
            <Badge className="bg-blue-500 text-white">
              Featured
            </Badge>
          )}
          {product.isBestseller && (
            <Badge className="bg-green-500 text-white">
              Bestseller
            </Badge>
          )}
        </div>

        {/* Quick Actions Overlay */}
        {showQuickActions && (
          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onQuickView?.(product)}
              className="bg-white text-gray-900 hover:bg-gray-100"
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddToWishlist?.(product)}
              className="bg-white text-gray-900 hover:bg-gray-100"
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              onClick={() => onAddToCart?.(product)}
              disabled={product.totalStock === 0}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Stock Status */}
        {product.totalStock === 0 && (
          <div className="absolute inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
      </div>

      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors cursor-pointer">
            {product.name}
          </h3>
          {product.brand && (
            <p className="text-sm text-gray-600 mt-1">{product.brand}</p>
          )}
        </div>

        {/* Rating */}
        {product.averageRating && (
          <div className="flex items-center gap-1">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={cn(
                    "h-4 w-4",
                    star <= Math.floor(product.averageRating!)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              ({product.totalReviews || 0})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(currentPrice)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.basePrice)}
              </span>
            )}
          </div>
          <div className="text-sm">
            {product.totalStock > 0 ? (
              <span className="text-green-600">In Stock</span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <Button
          className="w-full"
          onClick={() => onAddToCart?.(product)}
          disabled={product.totalStock === 0}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.totalStock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;