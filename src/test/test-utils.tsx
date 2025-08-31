import { render } from '@testing-library/react'
import type { RenderOptions } from '@testing-library/react'
import type { ReactElement } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'

// Mock data for testing
export const mockUser = {
  _id: 'user-123',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  role: 'customer' as const,
  isEmailVerified: true,
  avatar: '',
  addresses: [],
  preferences: {
    newsletter: true,
    notifications: true,
  },
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
}

export const mockAdminUser = {
  ...mockUser,
  _id: 'admin-123',
  email: 'admin@example.com',
  role: 'admin' as const,
}

export const mockProduct = {
  _id: 'product-123',
  name: 'Test Product',
  description: 'A test product for unit testing',
  shortDescription: 'Test product',
  slug: 'test-product',
  basePrice: 99.99,
  salePrice: 89.99,
  currency: 'USD',
  totalStock: 100,
  isActive: true,
  isFeatured: false,
  isBestseller: false,
  averageRating: 4.5,
  totalReviews: 25,
  category: 'category-123',
  images: [
    {
      public_id: 'test-image-1',
      url: 'https://example.com/image1.jpg',
      alt: 'Test product image',
      width: 800,
      height: 600,
    }
  ],
  tags: ['test', 'electronics'],
  weight: 1.5,
  dimensions: {
    length: 10,
    width: 5,
    height: 3,
  },
  brand: 'Test Brand',
  sku: 'TEST-123',
  status: 'published' as const,
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
}

// Custom render function that includes providers
interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  initialEntries?: string[]
  queryClient?: QueryClient
}

export function renderWithProviders(
  ui: ReactElement,
  {
    initialEntries = ['/'],
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    }),
    ...renderOptions
  }: CustomRenderOptions = {}
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          {children}
          <Toaster />
        </BrowserRouter>
      </QueryClientProvider>
    )
  }

  return {
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
    queryClient,
  }
}

// Re-export everything from testing library
export * from '@testing-library/react'
export { default as userEvent } from '@testing-library/user-event'

// Mock API responses
export const mockApiResponse = (data: any, delay = 100) => {
  return new Promise<{ data: any }>((resolve) => {
    setTimeout(() => {
      resolve({ data })
    }, delay)
  })
}

export const mockApiError = (message = 'API Error', status = 500, delay = 100) => {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject({
        response: {
          status,
          data: { message },
        },
      })
    }, delay)
  })
}