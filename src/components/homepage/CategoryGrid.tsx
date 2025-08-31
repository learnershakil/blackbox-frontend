import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui'
import { LoadingSpinner } from '@/components/ui'
import type { Category } from '@/types'

interface CategoryGridProps {
  categories?: Category[]
  loading?: boolean
  error?: string | null
  title?: string
  subtitle?: string
  showViewAll?: boolean
  maxCategories?: number
  className?: string
}

export const CategoryGrid = ({
  categories = [],
  loading = false,
  error = null,
  title = 'Shop by Category',
  subtitle = 'Explore our wide range of product categories',
  showViewAll = true,
  maxCategories = 8,
  className = ''
}: CategoryGridProps) => {
  // Mock categories if none provided
  const mockCategories: Category[] = [
    {
      _id: '1',
      name: 'Electronics',
      slug: 'electronics',
      description: 'Latest gadgets and electronic devices',
      image: {
        public_id: 'cat-electronics',
        url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
        alt: 'Electronics Category'
      },
      productCount: 1250,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '2',
      name: 'Fashion',
      slug: 'fashion',
      description: 'Trendy clothing and accessories',
      image: {
        public_id: 'cat-fashion',
        url: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
        alt: 'Fashion Category'
      },
      productCount: 890,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '3',
      name: 'Home & Garden',
      slug: 'home-garden',
      description: 'Everything for your home and garden',
      image: {
        public_id: 'cat-home',
        url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
        alt: 'Home & Garden Category'
      },
      productCount: 654,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '4',
      name: 'Sports & Fitness',
      slug: 'sports-fitness',
      description: 'Gear up for your active lifestyle',
      image: {
        public_id: 'cat-sports',
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
        alt: 'Sports & Fitness Category'
      },
      productCount: 432,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '5',
      name: 'Beauty & Health',
      slug: 'beauty-health',
      description: 'Beauty products and health essentials',
      image: {
        public_id: 'cat-beauty',
        url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop',
        alt: 'Beauty & Health Category'
      },
      productCount: 567,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '6',
      name: 'Books & Media',
      slug: 'books-media',
      description: 'Books, movies, music and more',
      image: {
        public_id: 'cat-books',
        url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
        alt: 'Books & Media Category'
      },
      productCount: 789,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '7',
      name: 'Automotive',
      slug: 'automotive',
      description: 'Car parts and automotive accessories',
      image: {
        public_id: 'cat-automotive',
        url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop',
        alt: 'Automotive Category'
      },
      productCount: 345,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '8',
      name: 'Toys & Games',
      slug: 'toys-games',
      description: 'Fun for kids and adults alike',
      image: {
        public_id: 'cat-toys',
        url: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=300&fit=crop',
        alt: 'Toys & Games Category'
      },
      productCount: 456,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]

  const displayCategories = (categories.length > 0 ? categories : mockCategories)
    .slice(0, maxCategories)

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
    <section className={`py-12 ${className}`}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
          {subtitle && <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
          {displayCategories.map((category) => (
            <Link
              key={category._id}
              to={`/categories/${category.slug}`}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Category Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image?.url}
                    alt={category.image?.alt || category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Category Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  
                  {category.productCount && (
                    <p className="text-sm text-gray-600 mb-2">
                      {category.productCount.toLocaleString()} products
                    </p>
                  )}
                  
                  {category.description && (
                    <p className="text-xs text-gray-500 line-clamp-2">
                      {category.description}
                    </p>
                  )}

                  {/* Hover Arrow */}
                  <div className="flex items-center justify-between mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium text-blue-600">
                      Shop Now
                    </span>
                    <ArrowRight className="h-4 w-4 text-blue-600" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        {showViewAll && (
          <div className="text-center">
            <Link to="/categories">
              <button className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
                View All Categories
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}