import { useEffect, useState } from 'react'
import { HeroSection } from './HeroSection'
import { FeaturedProducts } from './FeaturedProducts'
import { CategoryGrid } from './CategoryGrid'
import { PromotionalBanners } from './PromotionalBanners'
import { CustomerTestimonials } from './CustomerTestimonials'
import { LoadingSpinner } from '@/components/ui'
import type { Banner, Product, Category } from '@/types'

interface HomePageProps {
  className?: string
}

export const HomePage = ({ className = '' }: HomePageProps) => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<{
    heroBanners: Banner[]
    featuredProducts: Product[]
    categories: Category[]
    promotionalBanners: Banner[]
  }>({
    heroBanners: [],
    featuredProducts: [],
    categories: [],
    promotionalBanners: []
  })

  // Simulate API calls - in real app, use React Query or similar
  useEffect(() => {
    const fetchHomePageData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        // In a real app, you would make actual API calls here:
        // const [heroBanners, featuredProducts, categories, promotionalBanners] = await Promise.all([
        //   bannersApi.getByPosition('hero'),
        //   productsApi.getFeatured(),
        //   categoriesApi.getActive(),
        //   bannersApi.getByPosition('featured')
        // ])

        // For now, we'll rely on the components' mock data
        setData({
          heroBanners: [],
          featuredProducts: [],
          categories: [],
          promotionalBanners: []
        })

        setLoading(false)
      } catch (err) {
        setError('Failed to load homepage data. Please try again.')
        setLoading(false)
        console.error('Homepage data fetch error:', err)
      }
    }

    fetchHomePageData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" className="mb-4" />
          <p className="text-gray-600">Loading homepage...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`${className}`}>
      {/* Hero Section */}
      <HeroSection
        banners={data.heroBanners}
        autoplay={true}
        autoplayInterval={5000}
        showControls={true}
      />

      {/* Featured Products */}
      <FeaturedProducts
        products={data.featuredProducts}
        title="Featured Products"
        subtitle="Discover our handpicked selection of premium products"
        showViewAll={true}
      />

      {/* Category Grid */}
      <CategoryGrid
        categories={data.categories}
        title="Shop by Category"
        subtitle="Explore our wide range of product categories"
        showViewAll={true}
        maxCategories={8}
      />

      {/* Promotional Banners */}
      <PromotionalBanners
        banners={data.promotionalBanners}
      />

      {/* Customer Testimonials */}
      <CustomerTestimonials
        title="What Our Customers Say"
        subtitle="Real reviews from satisfied customers"
        autoplay={true}
        autoplayInterval={6000}
      />

      {/* Newsletter Section */}
      <section className="py-12 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
          <p className="text-xl mb-8 opacity-90">
            Get the latest updates on new products, exclusive deals, and special offers
          </p>
          
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
          
          <p className="text-sm mt-4 opacity-75">
            No spam, unsubscribe anytime. Read our{' '}
            <a href="/privacy" className="underline hover:no-underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-1">10M+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-1">50K+</div>
              <div className="text-sm text-gray-600">Products</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-1">99.9%</div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-1">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}