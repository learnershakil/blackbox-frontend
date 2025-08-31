import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders, screen, userEvent, mockProduct } from '../../test/test-utils'
import { ProductCard } from './ProductCard'

// Mock the icons to avoid import issues in tests
vi.mock('lucide-react', () => ({
  Heart: () => <div data-testid="heart-icon" />,
  ShoppingCart: () => <div data-testid="cart-icon" />,
  Star: () => <div data-testid="star-icon" />,
  Eye: () => <div data-testid="eye-icon" />,
}))

describe('ProductCard Component', () => {
  it('renders product information correctly', () => {
    renderWithProviders(<ProductCard product={mockProduct} />)
    
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument()
    expect(screen.getByText('₹89.99')).toBeInTheDocument()
  })

  it('shows sale price and base price when on sale', () => {
    renderWithProviders(<ProductCard product={mockProduct} />)
    expect(screen.getByText('₹89.99')).toBeInTheDocument()
    expect(screen.getByText('₹99.99')).toBeInTheDocument()
  })

  it('calculates and displays discount percentage', () => {
    renderWithProviders(<ProductCard product={mockProduct} />)
    const discountPercent = Math.round(((mockProduct.basePrice - mockProduct.salePrice!) / mockProduct.basePrice) * 100)
    expect(screen.getByText(`-${discountPercent}%`)).toBeInTheDocument()
  })

  it('displays stock status correctly', () => {
    renderWithProviders(<ProductCard product={mockProduct} />)
    expect(screen.getByText('In Stock')).toBeInTheDocument()
  })

  it('shows out of stock when totalStock is 0', () => {
    const outOfStockProduct = { ...mockProduct, totalStock: 0 }
    renderWithProviders(<ProductCard product={outOfStockProduct} />)
    expect(screen.getByRole('button', { name: /out of stock/i })).toBeInTheDocument()
  })

  it('displays product rating', () => {
    renderWithProviders(<ProductCard product={mockProduct} />)
    expect(screen.getByText('(25)')).toBeInTheDocument()
  })

  it('handles add to cart action', async () => {
    const user = userEvent.setup()
    const handleAddToCart = vi.fn()
    renderWithProviders(
      <ProductCard product={mockProduct} onAddToCart={handleAddToCart} />
    )
    
    const addToCartButton = screen.getByText('Add to Cart')
    await user.click(addToCartButton)
    
    expect(handleAddToCart).toHaveBeenCalledWith(mockProduct)
  })

  it('handles add to wishlist action', async () => {
    const user = userEvent.setup()
    const handleAddToWishlist = vi.fn()
    renderWithProviders(
      <ProductCard product={mockProduct} onAddToWishlist={handleAddToWishlist} />
    )
    
    // Hover over the card to make the wishlist button visible
    const card = screen.getByRole('img', { name: mockProduct.name })
    await user.hover(card)
    
    const wishlistButton = screen.getByTestId('heart-icon').closest('button')!
    await user.click(wishlistButton)
    
    expect(handleAddToWishlist).toHaveBeenCalledWith(mockProduct)
  })

  it('shows brand when available', () => {
    renderWithProviders(<ProductCard product={mockProduct} />)
    expect(screen.getByText(mockProduct.brand!)).toBeInTheDocument()
  })

  it('shows quick view button on hover', async () => {
    const user = userEvent.setup()
    const handleQuickView = vi.fn()
    renderWithProviders(
      <ProductCard product={mockProduct} onQuickView={handleQuickView} />
    )
    
    // Hover over the image to make quick actions visible
    const image = screen.getByRole('img', { name: mockProduct.name })
    await user.hover(image)
    
    const quickViewButton = screen.getByTestId('eye-icon').closest('button')!
    await user.click(quickViewButton)
    
    expect(handleQuickView).toHaveBeenCalledWith(mockProduct)
  })

  it('disables add to cart when out of stock', () => {
    const outOfStockProduct = { ...mockProduct, totalStock: 0 }
    renderWithProviders(<ProductCard product={outOfStockProduct} />)
    
    const addToCartButton = screen.getByRole('button', { name: /out of stock/i })
    expect(addToCartButton).toBeDisabled()
  })
})