import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders, screen, userEvent } from '../../test/test-utils'
import { Checkbox } from './Checkbox'

// Mock the CheckIcon
vi.mock('lucide-react', () => ({
  CheckIcon: () => <div data-testid="check-icon" />,
}))

describe('Checkbox Component', () => {
  it('renders with label', () => {
    renderWithProviders(
      <Checkbox label="Accept terms and conditions" />
    )
    
    expect(screen.getByText('Accept terms and conditions')).toBeInTheDocument()
    expect(screen.getByRole('checkbox')).toBeInTheDocument()
  })

  it('renders without label', () => {
    renderWithProviders(<Checkbox />)
    
    expect(screen.getByRole('checkbox')).toBeInTheDocument()
  })

  it('can be checked and unchecked', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()
    
    renderWithProviders(
      <Checkbox label="Test checkbox" onChange={handleChange} />
    )
    
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
    
    await user.click(checkbox)
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('shows as checked when checked prop is true', () => {
    renderWithProviders(
      <Checkbox label="Test checkbox" checked={true} readOnly />
    )
    
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeChecked()
  })

  it('shows description when provided', () => {
    renderWithProviders(
      <Checkbox 
        label="Test checkbox" 
        description="This is a helpful description"
      />
    )
    
    expect(screen.getByText('This is a helpful description')).toBeInTheDocument()
  })

  it('shows error message when provided', () => {
    renderWithProviders(
      <Checkbox 
        label="Test checkbox" 
        error="This field is required"
      />
    )
    
    expect(screen.getByText('This field is required')).toBeInTheDocument()
  })

  it('is disabled when disabled prop is true', () => {
    renderWithProviders(
      <Checkbox label="Test checkbox" disabled />
    )
    
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toBeDisabled()
  })

  it('applies custom className', () => {
    renderWithProviders(
      <Checkbox label="Test checkbox" className="custom-class" />
    )
    
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveClass('custom-class')
  })

  it('handles different sizes', () => {
    const { rerender } = renderWithProviders(
      <Checkbox label="Small checkbox" checkboxSize="sm" />
    )
    
    let checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveClass('w-4', 'h-4')

    rerender(
      <Checkbox label="Large checkbox" checkboxSize="lg" />
    )
    
    checkbox = screen.getByRole('checkbox')
    expect(checkbox).toHaveClass('w-6', 'h-6')
  })
})