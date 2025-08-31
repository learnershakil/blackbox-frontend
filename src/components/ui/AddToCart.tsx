import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Heart, Share2, Check } from 'lucide-react';
import { Button, Badge } from '@/components/ui';
import { cn, formatPrice } from '@/utils';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import type { Product } from '@/types';

interface AddToCartProps {
  product: Product;
  onShare?: () => void;
  maxQuantity?: number;
  className?: string;
}

export const AddToCart = ({
  product,
  onShare,
  maxQuantity,
  className,
}: AddToCartProps) => {
  const [quantity, setQuantity] = useState(1);

  const { addItem: addToCart, isLoading: cartLoading } = useCartStore();
  const { 
    addItem: addToWishlist, 
    removeItem: removeFromWishlist, 
    isInWishlist, 
    isLoading: wishlistLoading 
  } = useWishlistStore();

  const currentPrice = product.salePrice || product.basePrice;
  const hasDiscount = product.salePrice && product.salePrice < product.basePrice;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.basePrice - product.salePrice!) / product.basePrice) * 100)
    : 0;
  
  const isOutOfStock = product.totalStock <= 0;
  const maxAllowedQuantity = maxQuantity || product.totalStock;
  const isProductInWishlist = isInWishlist(product._id);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= maxAllowedQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (isOutOfStock) return;
    
    try {
      await addToCart({
        productId: product._id,
        quantity,
        variantId: undefined,
        selectedVariants: undefined,
      }, currentPrice);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const handleWishlistToggle = async () => {
    try {
      if (isProductInWishlist) {
        await removeFromWishlist(product._id);
      } else {
        await addToWishlist(product._id);
      }
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
    }
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Price Section */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold text-gray-900">
            {formatPrice(currentPrice)}
          </span>
          {hasDiscount && (
            <span className="text-xl text-gray-500 line-through">
              {formatPrice(product.basePrice)}
            </span>
          )}
        </div>
        {hasDiscount && (
          <div className="flex items-center gap-2">
            <Badge className="bg-red-500 text-white">
              {discountPercentage}% OFF
            </Badge>
            <p className="text-green-600 font-medium">
              You save {formatPrice(product.basePrice - currentPrice)}
            </p>
          </div>
        )}
      </div>

      {/* Stock Status */}
      <div className="flex items-center gap-2">
        {!isOutOfStock ? (
          <>
            <Check className="h-5 w-5 text-green-500" />
            <span className="text-green-600 font-medium">
              In Stock ({product.totalStock} available)
            </span>
          </>
        ) : (
          <span className="text-red-600 font-medium">Out of Stock</span>
        )}
      </div>

      {/* Quantity Selector */}
      {!isOutOfStock && (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="font-medium text-gray-900">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                className={cn(
                  'p-2 hover:bg-gray-50 transition-colors',
                  quantity <= 1 && 'opacity-50 cursor-not-allowed'
                )}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <div className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
                <input
                  type="number"
                  min="1"
                  max={maxAllowedQuantity}
                  value={quantity}
                  onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                  className="w-full text-center bg-transparent outline-none"
                />
              </div>
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className={cn(
                  'p-2 hover:bg-gray-50 transition-colors',
                  quantity >= maxAllowedQuantity && 'opacity-50 cursor-not-allowed'
                )}
                disabled={quantity >= maxAllowedQuantity}
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Total Price for Multiple Items */}
          {quantity > 1 && (
            <div className="text-sm text-gray-600">
              Total: <span className="font-semibold text-gray-900">
                {formatPrice(currentPrice * quantity)}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock || cartLoading}
          className="flex-1"
          size="lg"
        >
          <ShoppingCart className="h-5 w-5 mr-2" />
          {cartLoading ? 'Adding...' : 'Add to Cart'}
        </Button>
        
        <Button
          variant={isProductInWishlist ? 'default' : 'outline'}
          onClick={handleWishlistToggle}
          disabled={wishlistLoading}
          size="lg"
          className="px-4"
          aria-label={isProductInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={cn(
            "h-5 w-5",
            isProductInWishlist && "fill-current"
          )} />
        </Button>
        
        {onShare && (
          <Button
            variant="outline"
            onClick={onShare}
            size="lg"
            className="px-4"
            aria-label="Share product"
          >
            <Share2 className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Stock Warning */}
      {!isOutOfStock && product.totalStock <= 5 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-sm text-yellow-800">
            ⚠️ Only {product.totalStock} left in stock - order soon!
          </p>
        </div>
      )}

      {/* Product Information */}
      <div className="text-sm text-gray-600 space-y-1">
        {product.sku && (
          <p>
            <span className="font-medium">SKU:</span> {product.sku}
          </p>
        )}
        {product.brand && (
          <p>
            <span className="font-medium">Brand:</span> {product.brand}
          </p>
        )}
        {product.category && (
          <p>
            <span className="font-medium">Category:</span> {typeof product.category === 'string' ? product.category : product.category.name}
          </p>
        )}
      </div>
    </div>
  );
};