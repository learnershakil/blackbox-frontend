import { describe, it, expect } from 'vitest'
import { renderWithProviders, screen } from '../../test/test-utils'
import NotFoundPage from '../../pages/NotFoundPage'

describe('NotFoundPage Integration', () => {
  it('renders 404 error page correctly', () => {
    renderWithProviders(<NotFoundPage />)
    
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Page Not Found')).toBeInTheDocument()
    expect(screen.getByText("The page you're looking for doesn't exist.")).toBeInTheDocument()
  })

  it('displays a link to home page', () => {
    renderWithProviders(<NotFoundPage />)
    
    const homeLink = screen.getByRole('link', { name: /go back home/i })
    expect(homeLink).toBeInTheDocument()
    expect(homeLink).toHaveAttribute('href', '/')
  })

  it('has proper accessibility structure', () => {
    renderWithProviders(<NotFoundPage />)
    
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Page Not Found')
  })

  it('applies correct styling classes', () => {
    renderWithProviders(<NotFoundPage />)
    
    const container = screen.getByText('404').closest('div')
    expect(container?.parentElement?.parentElement).toHaveClass('min-h-screen', 'flex', 'items-center', 'justify-center')
  })
})