import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders, screen, userEvent } from '../../test/test-utils'
import { Button } from './Button'

describe('Button Component', () => {
  it('renders button with text', () => {
    renderWithProviders(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
  })

  it('renders button with primary variant by default', () => {
    renderWithProviders(<Button>Primary</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-blue-600')
  })

  it('renders button with secondary variant', () => {
    renderWithProviders(<Button variant="secondary">Secondary</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-gray-600')
  })

  it('renders button with outline variant', () => {
    renderWithProviders(<Button variant="outline">Outline</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('border', 'border-gray-300')
  })

  it('renders disabled button', () => {
    renderWithProviders(<Button disabled>Disabled</Button>)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).toHaveClass('disabled:opacity-60')
  })

  it('renders loading button', () => {
    renderWithProviders(<Button loading>Loading</Button>)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(document.querySelector('svg')).toBeInTheDocument()
  })

  it('renders button with left icon', () => {
    const Icon = () => <span data-testid="test-icon">📧</span>
    renderWithProviders(<Button leftIcon={<Icon />}>With Icon</Button>)
    expect(screen.getByTestId('test-icon')).toBeInTheDocument()
  })

  it('renders button with different sizes', () => {
    const { rerender } = renderWithProviders(<Button size="sm">Small</Button>)
    expect(screen.getByRole('button')).toHaveClass('px-3', 'py-2', 'text-sm')

    rerender(<Button size="lg">Large</Button>)
    expect(screen.getByRole('button')).toHaveClass('px-6', 'py-3', 'text-base')
  })

  it('handles click events', async () => {
    const handleClick = vi.fn()
    const user = userEvent.setup()
    renderWithProviders(<Button onClick={handleClick}>Click</Button>)
    
    await user.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not handle click when disabled', async () => {
    const handleClick = vi.fn()
    const user = userEvent.setup()
    renderWithProviders(
      <Button onClick={handleClick} disabled>
        Disabled
      </Button>
    )
    
    await user.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })
})