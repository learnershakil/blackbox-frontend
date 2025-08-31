import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Truck,
  Shield,
  RotateCcw,
  Star
} from 'lucide-react';
import { 
  Card, 
  CardHeader, 
  CardContent, 
  Tabs, 
  TabsList, 
  TabsTrigger, 
  TabsContent,
  LoadingSpinner,
  EmptyState,
  ProductImageGallery,
  AddToCart,
  StarRating,
  Button
} from '@/components/ui';
import { ProductCard } from '@/components/ui';
import { ReviewList, ReviewForm } from '@/components/reviews';
import type { Product, Review, ReviewStats, ReviewFilters, CreateReviewRequest } from '@/types';

// Mock data with reviews
const mockProduct: Product = {
  _id: '1',
  name: 'Apple iPhone 15 Pro Max',
  slug: 'apple-iphone-15-pro-max',
  description: 'The iPhone 15 Pro Max features a stunning titanium design, the powerful A17 Pro chip, and an advanced camera system that takes mobile photography to new heights.',
  shortDescription: 'Premium flagship smartphone with titanium design and A17 Pro chip',
  basePrice: 1199,
  salePrice: 1099,
  category: 'smartphones',
  totalStock: 15,
  images: [
    { public_id: 'img1', url: '/placeholder-phone.jpg', alt: 'iPhone 15 Pro Max Front' },
    { public_id: 'img2', url: '/placeholder-phone.jpg', alt: 'iPhone 15 Pro Max Back' },
    { public_id: 'img3', url: '/placeholder-phone.jpg', alt: 'iPhone 15 Pro Max Side' },
  ],
  tags: ['smartphone', 'apple', 'premium', 'flagship'],
  isActive: true,
  isFeatured: true,
  averageRating: 4.8,
  totalReviews: 247,
  brand: 'Apple',
  sku: 'APL-IP15PM-128',
  weight: 221,
  dimensions: {
    length: 159.9,
    width: 76.7,
    height: 8.25,
  },
  createdAt: '2024-01-15T00:00:00Z',
  updatedAt: '2024-01-15T00:00:00Z',
};

const mockRelatedProducts: Product[] = [
  {
    _id: '2',
    name: 'iPhone 15 Pro',
    slug: 'iphone-15-pro',
    basePrice: 999,
    salePrice: 949,
    category: 'smartphones',
    totalStock: 22,
    images: [{ public_id: 'img4', url: '/placeholder-phone.jpg' }],
    tags: ['smartphone', 'apple'],
    isActive: true,
    averageRating: 4.7,
    totalReviews: 189,
    brand: 'Apple',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
];

const mockReviews: Review[] = [
  {
    _id: 'rev1',
    user: {
      _id: 'user1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'user',
      isEmailVerified: true,
      avatar: '/placeholder-avatar.jpg',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    product: '1',
    rating: 5,
    title: 'Excellent phone with amazing camera',
    comment: 'This phone exceeded my expectations. The camera quality is incredible, especially in low light conditions. The build quality feels premium and the performance is blazing fast.',
    isVerifiedPurchase: true,
    isApproved: true,
    helpfulCount: 15,
    images: ['/placeholder-review1.jpg', '/placeholder-review2.jpg'],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
  },
  {
    _id: 'rev2',
    user: {
      _id: 'user2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'user',
      isEmailVerified: true,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    product: '1',
    rating: 4,
    title: 'Great phone but expensive',
    comment: 'Really good phone with excellent features. Battery life is impressive and the display is beautiful. Only downside is the price point.',
    isVerifiedPurchase: true,
    isApproved: true,
    helpfulCount: 8,
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-08T00:00:00Z',
  },
];

const mockReviewStats: ReviewStats = {
  totalReviews: 247,
  averageRating: 4.8,
  ratingDistribution: {
    5: 180,
    4: 45,
    3: 15,
    2: 5,
    1: 2,
  },
};

const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewStats, setReviewStats] = useState<ReviewStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const [reviewFilters, setReviewFilters] = useState<ReviewFilters>({
    page: 1,
    limit: 10,
    sortBy: 'newest',
  });

  useEffect(() => {
    if (slug) {
      setLoading(true);
      setError(null);
      
      // Simulate API call
      const timer = setTimeout(() => {
        try {
          setProduct(mockProduct);
          setRelatedProducts(mockRelatedProducts);
          setReviews(mockReviews);
          setReviewStats(mockReviewStats);
        } catch (err) {
          setError('Failed to load product. Please try again.');
        } finally {
          setLoading(false);
        }
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [slug]);

  const handleShare = async () => {
    if (navigator.share && product) {
      try {
        await navigator.share({
          title: product.name,
          text: product.shortDescription,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      console.log('URL copied to clipboard');
    }
  };

  const handleReviewSubmit = async (data: CreateReviewRequest) => {
    console.log('Review submitted:', data);
    // TODO: Implement review submission
    setShowReviewForm(false);
  };

  const handleReviewFiltersChange = (filters: Partial<ReviewFilters>) => {
    setReviewFilters(prev => ({ ...prev, ...filters }));
    // TODO: Fetch reviews with new filters
  };

  const handleReviewHelpful = (reviewId: string, isHelpful: boolean) => {
    console.log(`Review ${reviewId} marked as ${isHelpful ? 'helpful' : 'not helpful'}`);
    // TODO: Implement helpful vote
  };

  const handleReviewReport = (reviewId: string) => {
    console.log(`Review ${reviewId} reported`);
    // TODO: Implement review reporting
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <EmptyState
          title="Product Not Found"
          description={error || "The product you're looking for doesn't exist."}
          action={{
            label: "Go Back",
            onClick: () => navigate(-1),
            variant: "primary"
          }}
        />
      </div>
    );
  }

  const hasDiscount = product.salePrice && product.salePrice < product.basePrice;
  const discountPercentage = hasDiscount 
    ? Math.round(((product.basePrice - product.salePrice!) / product.basePrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <ProductImageGallery
            images={product.images}
            productName={product.name}
            hasDiscount={!!hasDiscount}
            discountPercentage={discountPercentage}
          />

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              {product.brand && (
                <p className="text-lg text-gray-600">by {product.brand}</p>
              )}
            </div>

            {/* Rating and Reviews */}
            {product.averageRating && (
              <div className="flex items-center gap-4">
                <StarRating rating={product.averageRating} size="lg" />
                <span className="text-sm text-gray-600">
                  ({product.totalReviews} reviews)
                </span>
              </div>
            )}

            {/* Short Description */}
            {product.shortDescription && (
              <p className="text-gray-600 text-lg leading-relaxed">
                {product.shortDescription}
              </p>
            )}

            {/* Add to Cart Component */}
            <AddToCart
              product={product}
              onShare={handleShare}
            />

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <Truck className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Free Shipping</p>
                  <p className="text-sm text-gray-600">Orders over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">Warranty</p>
                  <p className="text-sm text-gray-600">1 year coverage</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-6 w-6 text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900">Returns</p>
                  <p className="text-sm text-gray-600">30 day policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Card className="mb-12">
          <Tabs defaultValue="description" className="w-full">
            <CardHeader>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="specifications">Specifications</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({product.totalReviews})</TabsTrigger>
              </TabsList>
            </CardHeader>
            <CardContent>
              <TabsContent value="description" className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">About this product</h3>
                <div className="prose max-w-none text-gray-600">
                  {product.description ? (
                    <p>{product.description}</p>
                  ) : (
                    <p>No detailed description available for this product.</p>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="specifications" className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="font-medium text-gray-900">Brand</span>
                      <span className="text-gray-600">{product.brand || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-200">
                      <span className="font-medium text-gray-900">SKU</span>
                      <span className="text-gray-600">{product.sku || 'N/A'}</span>
                    </div>
                    {product.weight && (
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="font-medium text-gray-900">Weight</span>
                        <span className="text-gray-600">{product.weight}g</span>
                      </div>
                    )}
                  </div>
                  {product.dimensions && (
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="font-medium text-gray-900">Length</span>
                        <span className="text-gray-600">{product.dimensions.length}mm</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="font-medium text-gray-900">Width</span>
                        <span className="text-gray-600">{product.dimensions.width}mm</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span className="font-medium text-gray-900">Height</span>
                        <span className="text-gray-600">{product.dimensions.height}mm</span>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">Customer Reviews</h3>
                  <Button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    variant="outline"
                  >
                    <Star className="h-4 w-4 mr-2" />
                    Write a Review
                  </Button>
                </div>

                {/* Review Form */}
                {showReviewForm && (
                  <div id="review-form">
                    <ReviewForm
                      productId={product._id}
                      productName={product.name}
                      onSubmit={handleReviewSubmit}
                      onCancel={() => setShowReviewForm(false)}
                    />
                  </div>
                )}

                {/* Reviews List */}
                {reviewStats && (
                  <ReviewList
                    reviews={reviews}
                    stats={reviewStats}
                    filters={reviewFilters}
                    onFiltersChange={handleReviewFiltersChange}
                    onHelpful={handleReviewHelpful}
                    onReport={handleReviewReport}
                    totalPages={Math.ceil(reviewStats.totalReviews / (reviewFilters.limit || 10))}
                  />
                )}
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct._id}
                  product={relatedProduct}
                  onAddToCart={() => console.log('Add to cart:', relatedProduct.name)}
                  onAddToWishlist={() => console.log('Add to wishlist:', relatedProduct.name)}
                  onQuickView={() => navigate(`/products/${relatedProduct.slug}`)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;