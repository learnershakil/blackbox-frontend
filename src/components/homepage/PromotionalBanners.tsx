import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingCart, Percent } from 'lucide-react'
import { Button } from '@/components/ui'
import { Card } from '@/components/ui'
import type { Banner } from '@/types'

interface PromotionalBannersProps {
  banners?: Banner[]
  className?: string
}

export const PromotionalBanners = ({
  banners = [],
  className = ''
}: PromotionalBannersProps) => {
  // Mock banners if none provided
  const mockBanners: Banner[] = [
    {
      _id: '1',
      title: 'Limited Time Sale',
      description: 'Up to 70% off on selected electronics. Hurry, offer ends soon!',
      type: 'image',
      position: 'featured',
      imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=400&fit=crop',
      altText: 'Electronics Sale Banner',
      linkUrl: '/categories/electronics',
      linkText: 'Shop Electronics',
      target: '_self',
      isActive: true,
      order: 1,
      backgroundColor: '#dc2626',
      textColor: '#ffffff',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '2',
      title: 'Free Shipping',
      description: 'Free shipping on all orders over $50. No minimum purchase required.',
      type: 'image',
      position: 'featured',
      imageUrl: 'https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?w=600&h=400&fit=crop',
      altText: 'Free Shipping Banner',
      linkUrl: '/shipping-info',
      linkText: 'Learn More',
      target: '_self',
      isActive: true,
      order: 2,
      backgroundColor: '#059669',
      textColor: '#ffffff',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '3',
      title: 'New Member Bonus',
      description: 'Get 15% off your first order when you sign up for our newsletter.',
      type: 'image',
      position: 'featured',
      imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      altText: 'New Member Bonus Banner',
      linkUrl: '/register',
      linkText: 'Sign Up Now',
      target: '_self',
      isActive: true,
      order: 3,
      backgroundColor: '#7c3aed',
      textColor: '#ffffff',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]

  const displayBanners = banners.length > 0 ? banners : mockBanners

  if (displayBanners.length === 0) {
    return null
  }

  return (
    <section className={`py-12 ${className}`}>
      <div className="container mx-auto px-4">
        {/* Two-column layout for desktop, single column for mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Featured Banner - Takes 2 columns on desktop */}
          {displayBanners[0] && (
            <div className="lg:col-span-2">
              <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 md:h-80">
                  {/* Background */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700"
                    style={{
                      backgroundImage: displayBanners[0].imageUrl ? `url(${displayBanners[0].imageUrl})` : undefined,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: displayBanners[0].backgroundColor
                    }}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-40" />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex items-center p-6 md:p-8">
                    <div className="max-w-md">
                      {/* Icon */}
                      <div className="mb-4">
                        <div 
                          className="inline-flex items-center justify-center w-12 h-12 rounded-full"
                          style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                        >
                          <Percent className="h-6 w-6 text-white" />
                        </div>
                      </div>

                      <h3 
                        className="text-2xl md:text-3xl font-bold mb-3"
                        style={{ color: displayBanners[0].textColor || '#ffffff' }}
                      >
                        {displayBanners[0].title}
                      </h3>
                      
                      <p 
                        className="text-lg mb-6 opacity-90"
                        style={{ color: displayBanners[0].textColor || '#ffffff' }}
                      >
                        {displayBanners[0].description}
                      </p>
                      
                      {displayBanners[0].linkUrl && displayBanners[0].linkText && (
                        <Link to={displayBanners[0].linkUrl}>
                          <Button 
                            size="lg" 
                            className="bg-white text-gray-900 hover:bg-gray-100 group-hover:scale-105 transition-transform"
                          >
                            {displayBanners[0].linkText}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Secondary Banners - Single column */}
          <div className="space-y-6">
            {displayBanners.slice(1, 3).map((banner) => (
              <Card 
                key={banner._id} 
                className="overflow-hidden group hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-32 md:h-40">
                  {/* Background */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: banner.imageUrl ? `url(${banner.imageUrl})` : undefined,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: banner.backgroundColor || '#374151'
                    }}
                  >
                    <div className="absolute inset-0 bg-black bg-opacity-30" />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex items-center p-4">
                    <div className="flex-1">
                      <h4 
                        className="text-lg font-bold mb-1"
                        style={{ color: banner.textColor || '#ffffff' }}
                      >
                        {banner.title}
                      </h4>
                      
                      <p 
                        className="text-sm opacity-90 mb-3 line-clamp-2"
                        style={{ color: banner.textColor || '#ffffff' }}
                      >
                        {banner.description}
                      </p>
                      
                      {banner.linkUrl && banner.linkText && (
                        <Link 
                          to={banner.linkUrl}
                          className="inline-flex items-center text-sm font-medium hover:underline transition-all"
                          style={{ color: banner.textColor || '#ffffff' }}
                        >
                          {banner.linkText}
                          <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {/* Call-to-Action Card */}
            <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-6 group hover:shadow-xl transition-all duration-300">
              <div className="text-center">
                <ShoppingCart className="h-8 w-8 mx-auto mb-3 opacity-90" />
                <h4 className="text-lg font-bold mb-2">Start Shopping</h4>
                <p className="text-sm opacity-90 mb-4">
                  Discover thousands of products at amazing prices
                </p>
                <Link to="/products">
                  <Button 
                    variant="secondary" 
                    size="sm"
                    className="group-hover:scale-105 transition-transform"
                  >
                    Browse All Products
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}