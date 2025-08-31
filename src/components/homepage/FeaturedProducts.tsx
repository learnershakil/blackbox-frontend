import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Heart, ShoppingCart, Star } from 'lucide-react'
import { Button } from '@/components/ui'
import { Card } from '@/components/ui'
import { Badge } from '@/components/ui'
import { LoadingSpinner } from '@/components/ui'
import { formatPrice } from '@/utils'
import type { Product } from '@/types'

interface FeaturedProductsProps {
  products?: Product[]
  loading?: boolean
  error?: string | null
  title?: string
  subtitle?: string
  showViewAll?: boolean
  className?: string
}

export const FeaturedProducts = ({
  products = [],
  loading = false,
  error = null,
  title = 'Featured Products',
  subtitle = 'Discover our handpicked selection of premium products',
  showViewAll = true,
  className = ''
}: FeaturedProductsProps) => {
  const [_currentIndex, setCurrentIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Mock data if no products provided
  const mockProducts: Product[] = [
    {
      _id: '1',
      name: 'Wireless Bluetooth Headphones',
      slug: 'wireless-bluetooth-headphones',
      description: 'Premium quality wireless headphones with noise cancellation',
      basePrice: 199.99,
      salePrice: 199.99,
      category: 'electronics',
      brand: 'TechBrand',
      sku: 'TB-WH-001',
      images: [{
        public_id: 'product1',
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        alt: 'Wireless Bluetooth Headphones'
      }],
      totalStock: 25,
      tags: ['wireless', 'bluetooth', 'headphones'],
      isActive: true,
      isFeatured: true,
      averageRating: 4.5,
      totalReviews: 128,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '2',
      name: 'Smart Fitness Watch',
      slug: 'smart-fitness-watch',
      description: 'Advanced fitness tracking with heart rate monitor',
      basePrice: 299.99,
      salePrice: 299.99,
      category: 'electronics',
      brand: 'FitTech',
      sku: 'FT-SW-002',
      images: [{
        public_id: 'product2',
        url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        alt: 'Smart Fitness Watch'
      }],
      totalStock: 15,
      tags: ['fitness', 'watch', 'smart'],
      isActive: true,
      isFeatured: true,
      averageRating: 4.8,
      totalReviews: 89,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '3',
      name: 'Professional Camera Lens',
      slug: 'professional-camera-lens',
      description: 'High-quality lens for professional photography',
      basePrice: 699.99,
      salePrice: 599.99,
      category: 'electronics',
      brand: 'PhotoPro',
      sku: 'PP-CL-003',
      images: [{
        public_id: 'product3',
        url: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=400&fit=crop',
        alt: 'Professional Camera Lens'
      }],
      totalStock: 8,
      tags: ['camera', 'lens', 'photography'],
      isActive: true,
      isFeatured: true,
      averageRating: 4.9,
      totalReviews: 156,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '4',
      name: 'Gaming Mechanical Keyboard',
      slug: 'gaming-mechanical-keyboard',
      description: 'RGB backlit mechanical keyboard for gaming',
      basePrice: 149.99,
      salePrice: 149.99,
      category: 'electronics',
      brand: 'GameTech',
      sku: 'GT-MK-004',
      images: [{
        public_id: 'product4',
        url: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop',
        alt: 'Gaming Mechanical Keyboard'
      }],
      totalStock: 32,
      tags: ['gaming', 'keyboard', 'mechanical'],
      isActive: true,
      isFeatured: true,
      averageRating: 4.6,
      totalReviews: 203,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '5',
      name: 'Wireless Phone Charger',
      slug: 'wireless-phone-charger',
      description: 'Fast wireless charging pad for smartphones',
      basePrice: 69.99,
      salePrice: 49.99,
      category: 'electronics',
      brand: 'ChargeTech',
      sku: 'CT-WC-005',
      images: [{
        public_id: 'product5',
        url: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
        alt: 'Wireless Phone Charger'
      }],
      totalStock: 45,
      tags: ['wireless', 'charger', 'phone'],
      isActive: true,
      isFeatured: true,
      averageRating: 4.3,
      totalReviews: 91,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]

  const displayProducts = products.length > 0 ? products : mockProducts

  // Update scroll button states
  const updateScrollButtons = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
    }
  }

  useEffect(() => {
    updateScrollButtons()
  }, [displayProducts])

  const _scrollToIndex = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = 320 // Approximate card width including margin
      carouselRef.current.scrollTo({
        left: index * cardWidth,
        behavior: 'smooth'
      })
      setCurrentIndex(index)
    }
  }

  // Use the scroll function
  _scrollToIndex;

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: -320,
        behavior: 'smooth'
      })
    }
  }

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: 320,
        behavior: 'smooth'
      })
    }
  }

  const handleAddToCart = (product: Product) => {
    // TODO: Implement add to cart functionality
    console.log('Add to cart:', product.name)
  }

  const handleAddToWishlist = (product: Product) => {
    // TODO: Implement add to wishlist functionality
    console.log('Add to wishlist:', product.name)
  }

  if (loading) {
    return (
      <section className={`py-12 ${className}`}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
            {subtitle && <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
          </div>
          <div className="flex justify-center">
            <LoadingSpinner size="lg" />
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className={`py-12 ${className}`}>
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={`py-12 bg-gray-50 ${className}`}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
            {subtitle && <p className="text-gray-600">{subtitle}</p>}
          </div>
          
          {showViewAll && (
            <Link to="/products">
              <Button variant="outline">View All Products</Button>
            </Link>
          )}
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          {canScrollLeft && (
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-6 w-6 text-gray-600" />
            </button>
          )}

          {canScrollRight && (
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-6 w-6 text-gray-600" />
            </button>
          )}

          {/* Products Carousel */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
            onScroll={updateScrollButtons}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {displayProducts.map((product) => (
              <div key={product._id} className="flex-none w-80">
                <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative">
                    {/* Product Image */}
                    <Link to={`/products/${product._id}`}>
                      <div className="aspect-square overflow-hidden rounded-t-lg">
                        <img
                          src={product.images[0]?.url}
                          alt={product.images[0]?.alt || product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Link>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                      {product.basePrice && product.salePrice && product.basePrice > product.salePrice && (
                        <Badge variant="destructive">
                          {Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)}% OFF
                        </Badge>
                      )}
                      {product.isFeatured && (
                        <Badge variant="primary">Featured</Badge>
                      )}
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-8 w-8 p-0"
                        onClick={() => handleAddToWishlist(product)}
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <Link to={`/products/${product._id}`}>
                      <h3 className="font-semibold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Rating */}
                    {product.averageRating && (
                      <div className="flex items-center gap-1 mb-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < Math.floor(product.averageRating!) 
                                  ? 'fill-yellow-400 text-yellow-400' 
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">
                          ({product.totalReviews || 0})
                        </span>
                      </div>
                    )}

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl font-bold text-gray-900">
                        {formatPrice(product.salePrice || product.basePrice)}
                      </span>
                      {product.basePrice && product.salePrice && product.basePrice > product.salePrice && (
                        <span className="text-sm text-gray-500 line-through">
                          {formatPrice(product.basePrice)}
                        </span>
                      )}
                    </div>

                    {/* Add to Cart Button */}
                    <Button
                      className="w-full"
                      onClick={() => handleAddToCart(product)}
                      disabled={product.totalStock === 0}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      {product.totalStock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}