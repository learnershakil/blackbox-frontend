import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  ShoppingCart, 
  Trash2, 
  ArrowLeft,
  Star,
  Eye
} from 'lucide-react';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

const WishlistPage: React.FC = () => {
  const {
    products,
    totalItems,
    isLoading,
    removeItem,
    clearWishlist,
  } = useWishlistStore();

  const { addItem: addToCart } = useCartStore();

  const handleMoveToCart = async (productId: string) => {
    // Mock price for demo purposes
    const mockPrice = 99.99;
    await addToCart({ productId, quantity: 1 }, mockPrice);
    await removeItem(productId);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  // Mock product data for display purposes
  const mockProducts = products.map((productId, index) => ({
    _id: productId,
    name: `Product ${productId.slice(0, 8)}`,
    price: 49.99 + (index * 20),
    originalPrice: 69.99 + (index * 25),
    rating: 4.0 + (Math.random() * 1),
    reviews: Math.floor(Math.random() * 500) + 50,
    image: `https://images.unsplash.com/photo-${1500000000000 + index}?w=300&h=300&fit=crop`,
    inStock: Math.random() > 0.1,
  }));

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-red-500" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
                {totalItems > 0 && (
                  <p className="text-gray-600">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} saved for later
                  </p>
                )}
              </div>
            </div>
            
            {products.length > 0 && (
              <Button
                variant="ghost"
                onClick={clearWishlist}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Wishlist
              </Button>
            )}
          </div>
        </div>

        {products.length === 0 ? (
          // Empty wishlist state
          <Card className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Your wishlist is empty
              </h2>
              <p className="text-gray-600 mb-8">
                Save items you love for later. When you find something you like, 
                tap the heart icon to add it here.
              </p>
              <Link to="/products">
                <Button size="lg">
                  Discover Products
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          // Wishlist with items
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <Card key={product._id} className="group hover:shadow-lg transition-shadow duration-200">
                <div className="aspect-square bg-gray-100 relative overflow-hidden rounded-t-lg">
                  {/* Mock product image */}
                  <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />
                  
                  {/* Quick action buttons */}
                  <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="bg-white/90 hover:bg-white p-2"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(product._id)}
                      disabled={isLoading}
                      className="bg-white/90 hover:bg-white p-2 text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Stock status badge */}
                  {!product.inStock && (
                    <div className="absolute top-2 left-2">
                      <Badge variant="destructive">Out of Stock</Badge>
                    </div>
                  )}

                  {/* Discount badge */}
                  {product.originalPrice > product.price && (
                    <div className="absolute bottom-2 left-2">
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </Badge>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  {/* Product Info */}
                  <div className="mb-3">
                    <h3 className="font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1 mt-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(product.rating)
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">
                        ({product.reviews})
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-semibold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-gray-500 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <Button
                      className="w-full"
                      onClick={() => handleMoveToCart(product._id)}
                      disabled={!product.inStock || isLoading}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </Button>
                    
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => removeItem(product._id)}
                      disabled={isLoading}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Related suggestions when wishlist has items */}
        {products.length > 0 && (
          <div className="mt-16">
            <Card className="p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Looking for more items?
              </h2>
              <p className="text-gray-600 mb-6">
                Discover similar products you might love
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/products">
                  <Button>
                    Browse All Products
                  </Button>
                </Link>
                <Link to="/products?featured=true">
                  <Button variant="outline">
                    Featured Items
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;