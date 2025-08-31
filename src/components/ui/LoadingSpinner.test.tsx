import { describe, it, expect } from 'vitest'
import { renderWithProviders } from '../../test/test-utils'
import { LoadingSpinner } from './LoadingSpinner'

describe('LoadingSpinner Component', () => {
  it('renders spinner by default', () => {
    renderWithProviders(<LoadingSpinner />)
    
    const spinner = document.querySelector('svg')
    expect(spinner).toBeInTheDocument()
    expect(spinner).toHaveClass('animate-spin')
  })

  it('applies default medium size', () => {
    renderWithProviders(<LoadingSpinner />)
    
    const spinner = document.querySelector('svg')
    expect(spinner).toHaveClass('w-6', 'h-6')
  })

  it('applies different sizes correctly', () => {
    const { rerender } = renderWithProviders(<LoadingSpinner size="xs" />)
    
    let spinner = document.querySelector('svg')
    expect(spinner).toHaveClass('w-3', 'h-3')

    rerender(<LoadingSpinner size="sm" />)
    spinner = document.querySelector('svg')
    expect(spinner).toHaveClass('w-4', 'h-4')

    rerender(<LoadingSpinner size="lg" />)
    spinner = document.querySelector('svg')
    expect(spinner).toHaveClass('w-8', 'h-8')

    rerender(<LoadingSpinner size="xl" />)
    spinner = document.querySelector('svg')
    expect(spinner).toHaveClass('w-12', 'h-12')
  })

  it('applies custom className', () => {
    renderWithProviders(<LoadingSpinner className="custom-spinner" />)
    
    const spinner = document.querySelector('svg')
    expect(spinner).toHaveClass('custom-spinner')
  })

  it('applies custom color', () => {
    renderWithProviders(<LoadingSpinner color="#ff0000" />)
    
    const circle = document.querySelector('circle')
    const path = document.querySelector('path')
    expect(circle).toHaveAttribute('stroke', '#ff0000')
    expect(path).toHaveAttribute('fill', '#ff0000')
  })

  it('maintains accessibility attributes', () => {
    renderWithProviders(<LoadingSpinner />)
    
    const spinner = document.querySelector('svg')
    expect(spinner).toHaveAttribute('aria-hidden', 'true')
  })
})