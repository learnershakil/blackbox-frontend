import { useState, useEffect } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui'
import { Avatar } from '@/components/ui'
import { Button } from '@/components/ui'

interface Testimonial {
  id: string
  name: string
  avatar?: string
  rating: number
  comment: string
  product?: string
  location?: string
  date?: string
  verified?: boolean
}

interface CustomerTestimonialsProps {
  testimonials?: Testimonial[]
  title?: string
  subtitle?: string
  autoplay?: boolean
  autoplayInterval?: number
  className?: string
}

export const CustomerTestimonials = ({
  testimonials = [],
  title = 'What Our Customers Say',
  subtitle = 'Real reviews from satisfied customers',
  autoplay = true,
  autoplayInterval = 5000,
  className = ''
}: CustomerTestimonialsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, _setIsPlaying] = useState(autoplay)

  // Mock testimonials if none provided
  const mockTestimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Shakil Ahmad',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      comment: 'Amazing quality products and super fast delivery! I ordered a laptop and it arrived the next day in perfect condition. The customer service was also very helpful when I had questions.',
      product: 'MacBook Pro 14"',
      location: 'New York, NY',
      date: '2 days ago',
      verified: true
    },
    {
      id: '2',
      name: 'Aditya Dutt Pandey',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      comment: 'Best online shopping experience I\'ve had! The website is easy to navigate, prices are competitive, and the return process is hassle-free. Highly recommended!',
      product: 'Gaming Headset',
      location: 'Los Angeles, CA',
      date: '1 week ago',
      verified: true
    },
    {
      id: '3',
      name: 'Rohit Singh',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rating: 4,
      comment: 'Great selection of products and excellent customer service. I had an issue with my order and they resolved it quickly. Will definitely shop here again.',
      product: 'Wireless Earbuds',
      location: 'Chicago, IL',
      date: '3 days ago',
      verified: true
    },
    {
      id: '4',
      name: 'David Thompson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      comment: 'Outstanding service! The product quality exceeded my expectations and the delivery was incredibly fast. The packaging was also very secure. Five stars!',
      product: 'Smart Watch',
      location: 'Austin, TX',
      date: '5 days ago',
      verified: true
    },
    {
      id: '5',
      name: 'Lisa Wang',
      avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      comment: 'I love shopping here! The website is user-friendly, prices are great, and they always have the latest products. My go-to place for electronics.',
      product: 'Smartphone',
      location: 'Seattle, WA',
      date: '1 week ago',
      verified: true
    }
  ]

  const displayTestimonials = testimonials.length > 0 ? testimonials : mockTestimonials

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying || displayTestimonials.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayTestimonials.length)
    }, autoplayInterval)

    return () => clearInterval(interval)
  }, [isPlaying, displayTestimonials.length, autoplayInterval])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + displayTestimonials.length) % displayTestimonials.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayTestimonials.length)
  }

  if (displayTestimonials.length === 0) {
    return null
  }

  // Get testimonials to display (show 3 on desktop, 1 on mobile)
  const getVisibleTestimonials = () => {
    const testimonials = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % displayTestimonials.length
      testimonials.push(displayTestimonials[index])
    }
    return testimonials
  }

  const visibleTestimonials = getVisibleTestimonials()

  return (
    <section className={`py-12 bg-gray-50 ${className}`}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
          {subtitle && <p className="text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Buttons */}
          {displayTestimonials.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors hidden md:block"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-6 w-6 text-gray-600" />
              </button>

              <button
                onClick={goToNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors hidden md:block"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-6 w-6 text-gray-600" />
              </button>
            </>
          )}

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial, index) => (
              <Card 
                key={`${testimonial.id}-${currentIndex}-${index}`}
                className={`p-6 hover:shadow-xl transition-all duration-300 ${
                  index === 1 ? 'md:scale-105 md:shadow-lg' : ''
                }`}
              >
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="h-8 w-8 text-blue-600 opacity-50" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < testimonial.rating 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                  {testimonial.verified && (
                    <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      Verified
                    </span>
                  )}
                </div>

                {/* Comment */}
                <blockquote className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.comment}"
                </blockquote>

                {/* Product (if available) */}
                {testimonial.product && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Product:</span> {testimonial.product}
                    </p>
                  </div>
                )}

                {/* Customer Info */}
                <div className="flex items-center">
                  <Avatar
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    size="sm"
                    fallback={testimonial.name.charAt(0)}
                    className="mr-3"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      {testimonial.location && <span>{testimonial.location}</span>}
                      {testimonial.location && testimonial.date && <span>•</span>}
                      {testimonial.date && <span>{testimonial.date}</span>}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Mobile Navigation */}
          {displayTestimonials.length > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8 md:hidden">
              <Button
                variant="outline"
                size="sm"
                onClick={goToPrevious}
                className="h-8 w-8 p-0"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              
              <div className="flex gap-2">
                {displayTestimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${
                      index === currentIndex 
                        ? 'bg-blue-600' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={goToNext}
                className="h-8 w-8 p-0"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Desktop Indicators */}
          {displayTestimonials.length > 1 && (
            <div className="hidden md:flex justify-center mt-8 gap-2">
              {displayTestimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex 
                      ? 'bg-blue-600' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}