import { describe, it, expect, vi } from 'vitest'
import { renderWithProviders, screen, userEvent } from '../../test/test-utils'
import { Input } from './Input'

describe('Input Component', () => {
  it('renders input with placeholder', () => {
    renderWithProviders(<Input placeholder="Enter text" />)
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument()
  })

  it('renders input with label', () => {
    renderWithProviders(<Input label="Email" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('renders input with error state', () => {
    renderWithProviders(<Input error="This field is required" />)
    expect(screen.getByText('This field is required')).toBeInTheDocument()
    const input = screen.getByRole('textbox')
    expect(input).toHaveClass('border-red-300')
  })

  it('renders input with helper text', () => {
    renderWithProviders(<Input helperText="Enter your email address" />)
    expect(screen.getByText('Enter your email address')).toBeInTheDocument()
  })

  it('renders disabled input', () => {
    renderWithProviders(<Input disabled />)
    const input = screen.getByRole('textbox')
    expect(input).toBeDisabled()
    expect(input).toHaveClass('disabled:bg-gray-50')
  })

  it('handles input changes', async () => {
    const handleChange = vi.fn()
    const user = userEvent.setup()
    renderWithProviders(<Input onChange={handleChange} />)
    
    const input = screen.getByRole('textbox')
    await user.type(input, 'test input')
    
    expect(handleChange).toHaveBeenCalled()
    expect(input).toHaveValue('test input')
  })

  it('renders input with left icon', () => {
    const Icon = () => <span data-testid="left-icon">📧</span>
    renderWithProviders(<Input leftIcon={<Icon />} />)
    expect(screen.getByTestId('left-icon')).toBeInTheDocument()
  })

  it('renders input with right icon', () => {
    const Icon = () => <span data-testid="right-icon">👁️</span>
    renderWithProviders(<Input rightIcon={<Icon />} />)
    expect(screen.getByTestId('right-icon')).toBeInTheDocument()
  })

  it('supports different input types', () => {
    const { rerender } = renderWithProviders(<Input type="email" />)
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email')

    rerender(<Input type="password" />)
    const passwordInput = document.querySelector('input[type="password"]')
    expect(passwordInput).toHaveAttribute('type', 'password')
  })
})