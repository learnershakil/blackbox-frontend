import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Button } from '@/components/ui'
import type { Banner } from '@/types'

interface HeroSectionProps {
  banners?: Banner[]
  autoplay?: boolean
  autoplayInterval?: number
  showControls?: boolean
  className?: string
}

export const HeroSection = ({
  banners = [],
  autoplay = true,
  autoplayInterval = 5000,
  showControls = true,
  className = ''
}: HeroSectionProps) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(autoplay)

  // Default banners if none provided
  const defaultBanners: Banner[] = [
    {
      _id: '1',
      title: 'Summer Electronics Sale',
      description: 'Up to 50% off on laptops, smartphones, and accessories. Discover the latest technology at unbeatable prices. Limited time offer!',
      type: 'image',
      position: 'hero',
      imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop',
      altText: 'Electronics Sale Banner',
      linkUrl: '/categories/electronics',
      linkText: 'Shop Now',
      target: '_self',
      isActive: true,
      order: 1,
      backgroundColor: '#1e40af',
      textColor: '#ffffff',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      _id: '2',
      title: 'New Arrivals Collection',
      description: 'Fresh styles for the modern lifestyle. Explore our curated collection of the latest products and trends',
      type: 'image',
      position: 'hero',
      imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&h=600&fit=crop',
      altText: 'New Arrivals Banner',
      linkUrl: '/new-arrivals',
      linkText: 'Explore Collection',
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
      title: 'Premium Gaming Setup',
      description: 'Build your ultimate gaming experience. High-performance gaming gear for serious gamers',
      type: 'image',
      position: 'hero',
      imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=600&fit=crop',
      altText: 'Gaming Setup Banner',
      linkUrl: '/categories/gaming',
      linkText: 'Build Setup',
      target: '_self',
      isActive: true,
      order: 3,
      backgroundColor: '#7c3aed',
      textColor: '#ffffff',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]

  const activeBanners = banners.length > 0 ? banners : defaultBanners

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying || activeBanners.length <= 1) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeBanners.length)
    }, autoplayInterval)

    return () => clearInterval(interval)
  }, [isPlaying, activeBanners.length, autoplayInterval])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + activeBanners.length) % activeBanners.length)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % activeBanners.length)
  }

  const togglePlayback = () => {
    setIsPlaying(!isPlaying)
  }

  if (activeBanners.length === 0) {
    return null
  }

  const _currentBanner = activeBanners[currentSlide]
  // Use the current banner for future implementation
  _currentBanner;

  return (
    <section className={`relative overflow-hidden ${className}`}>
      {/* Banner Slides */}
      <div className="relative h-[500px] md:h-[600px] lg:h-[700px]">
        {activeBanners.map((banner, index) => (
          <div
            key={banner._id}
            className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : 
              index < currentSlide ? '-translate-x-full' : 'translate-x-full'
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(${banner.imageUrl})`,
                backgroundColor: banner.backgroundColor || '#1e40af'
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40" />
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl">
                  <h1 
                    className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
                    style={{ color: banner.textColor || '#ffffff' }}
                  >
                    {banner.title}
                  </h1>
                  
                  {banner.description && (
                    <p 
                      className="text-lg md:text-xl mb-8 opacity-90 max-w-xl"
                      style={{ color: banner.textColor || '#ffffff' }}
                    >
                      {banner.description}
                    </p>
                  )}
                  
                  {banner.linkText && banner.linkUrl && (
                    <Link to={banner.linkUrl}>
                      <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                        {banner.linkText}
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      {showControls && activeBanners.length > 1 && (
        <>
          {/* Previous/Next Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {activeBanners.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide 
                    ? 'bg-white' 
                    : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Play/Pause Button */}
          {autoplay && (
            <button
              onClick={togglePlayback}
              className="absolute bottom-4 right-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              <Play className={`h-4 w-4 ${isPlaying ? 'opacity-50' : 'opacity-100'}`} />
            </button>
          )}
        </>
      )}
    </section>
  )
}