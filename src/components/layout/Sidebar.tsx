import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ChevronRight, 
  ChevronDown,
  X,
  Filter,
  Star,
  Grid3X3
} from 'lucide-react'
import { Button } from '@/components/ui'
import { Checkbox } from '@/components/ui'
import type { Category } from '@/types'

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
  categories?: Category[]
  filters?: {
    priceRange?: [number, number]
    selectedCategories?: string[]
    selectedBrands?: string[]
    rating?: number
    inStock?: boolean
  }
  onFiltersChange?: (filters: any) => void
  className?: string
}

export const Sidebar = ({
  isOpen = true,
  onClose,
  categories = [],
  filters = {},
  onFiltersChange,
  className = ''
}: SidebarProps) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>(filters.priceRange || [0, 1000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>(filters.selectedCategories || [])
  const [selectedBrands, setSelectedBrands] = useState<string[]>(filters.selectedBrands || [])
  const [selectedRating, setSelectedRating] = useState<number>(filters.rating || 0)
  const [inStockOnly, setInStockOnly] = useState<boolean>(filters.inStock || false)

  // Sample brands data - in real app, this would come from API
  const brands = [
    'Apple', 'Samsung', 'Sony', 'LG', 'Dell', 'HP', 'Lenovo', 'Asus', 'MSI', 'Acer'
  ]

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const handleCategoryFilter = (categoryId: string, checked: boolean) => {
    const newCategories = checked 
      ? [...selectedCategories, categoryId]
      : selectedCategories.filter(id => id !== categoryId)
    
    setSelectedCategories(newCategories)
    onFiltersChange?.({ 
      ...filters, 
      selectedCategories: newCategories 
    })
  }

  const handleBrandFilter = (brand: string, checked: boolean) => {
    const newBrands = checked 
      ? [...selectedBrands, brand]
      : selectedBrands.filter(b => b !== brand)
    
    setSelectedBrands(newBrands)
    onFiltersChange?.({ 
      ...filters, 
      selectedBrands: newBrands 
    })
  }

  const handlePriceChange = (newPriceRange: [number, number]) => {
    setPriceRange(newPriceRange)
    onFiltersChange?.({ 
      ...filters, 
      priceRange: newPriceRange 
    })
  }

  const handleRatingFilter = (rating: number) => {
    const newRating = selectedRating === rating ? 0 : rating
    setSelectedRating(newRating)
    onFiltersChange?.({ 
      ...filters, 
      rating: newRating 
    })
  }

  const handleStockFilter = (checked: boolean) => {
    setInStockOnly(checked)
    onFiltersChange?.({ 
      ...filters, 
      inStock: checked 
    })
  }

  const clearAllFilters = () => {
    setPriceRange([0, 1000])
    setSelectedCategories([])
    setSelectedBrands([])
    setSelectedRating(0)
    setInStockOnly(false)
    onFiltersChange?.({
      priceRange: [0, 1000],
      selectedCategories: [],
      selectedBrands: [],
      rating: 0,
      inStock: false
    })
  }

  const renderCategory = (category: Category, level = 0) => (
    <div key={category._id} className={`${level > 0 ? 'ml-4' : ''}`}>
      <div className="flex items-center justify-between py-2 group">
        <div className="flex items-center gap-2 flex-1">
          <Checkbox
            checked={selectedCategories.includes(category._id)}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleCategoryFilter(category._id, e.target.checked)}
          />
          <Link
            to={`/categories/${category.slug}`}
            className="text-gray-700 hover:text-blue-600 transition-colors text-sm flex-1"
          >
            {category.name}
          </Link>
          <span className="text-xs text-gray-500">
            ({category.productCount || 0})
          </span>
        </div>
        
        {category.children && category.children.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="p-1 h-6 w-6"
            onClick={() => toggleCategory(category._id)}
          >
            {expandedCategories.includes(category._id) ? (
              <ChevronDown className="h-3 w-3" />
            ) : (
              <ChevronRight className="h-3 w-3" />
            )}
          </Button>
        )}
      </div>
      
      {category.children && 
       expandedCategories.includes(category._id) && (
        <div className="ml-2">
          {category.children.map(child => renderCategory(child, level + 1))}
        </div>
      )}
    </div>
  )

  const sidebarContent = (
    <div className="h-full bg-white border-r border-gray-200 overflow-y-auto">
      {/* Mobile Header */}
      {onClose && (
        <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            <span className="font-semibold">Filters</span>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>
      )}

      <div className="p-4 space-y-6">
        {/* Filter Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Filters</h3>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={clearAllFilters}
            className="text-blue-600 hover:text-blue-700"
          >
            Clear All
          </Button>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <Grid3X3 className="h-4 w-4" />
              Categories
            </h4>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {categories.map(category => renderCategory(category))}
            </div>
          </div>
        )}

        {/* Price Range */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
          <div className="space-y-3">
            <SliderComponent
              min={0}
              max={1000}
              step={10}
              value={priceRange}
              onValueChange={handlePriceChange}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Brands */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Brands</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map(brand => (
              <div key={brand} className="flex items-center gap-2">
                <Checkbox
                  checked={selectedBrands.includes(brand)}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleBrandFilter(brand, e.target.checked)}
                />
                <span className="text-sm text-gray-700">{brand}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Customer Rating</h4>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map(rating => (
              <button
                key={rating}
                onClick={() => handleRatingFilter(rating)}
                className={`flex items-center gap-2 w-full text-left p-2 rounded-lg transition-colors ${
                  selectedRating === rating 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < rating 
                          ? 'fill-yellow-400 text-yellow-400' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">& up</span>
              </button>
            ))}
          </div>
        </div>

        {/* Stock Status */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Availability</h4>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={inStockOnly}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleStockFilter(e.target.checked)}
            />
            <span className="text-sm text-gray-700">In Stock Only</span>
          </div>
        </div>
      </div>
    </div>
  )

  // Mobile overlay
  if (onClose && isOpen) {
    return (
      <>
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
        {/* Sidebar */}
        <div className={`fixed left-0 top-0 h-full w-80 z-50 lg:hidden ${className}`}>
          {sidebarContent}
        </div>
      </>
    )
  }

  // Desktop sidebar
  return (
    <div className={`w-80 ${className}`}>
      {sidebarContent}
    </div>
  )
}

// Create a Slider component if it doesn't exist
// This is a simple implementation - you might want to use a more sophisticated one
const SliderComponent = ({ 
  min, 
  max, 
  step, 
  value, 
  onValueChange, 
  className 
}: {
  min: number
  max: number
  step: number
  value: [number, number]
  onValueChange: (value: [number, number]) => void
  className?: string
}) => {
  return (
    <div className={`relative ${className}`}>
      <div className="flex gap-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value[0]}
          onChange={(e) => onValueChange([parseInt(e.target.value), value[1]])}
          className="flex-1"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value[1]}
          onChange={(e) => onValueChange([value[0], parseInt(e.target.value)])}
          className="flex-1"
        />
      </div>
    </div>
  )
}

// Add to UI exports if Slider doesn't exist
export { SliderComponent as Slider }