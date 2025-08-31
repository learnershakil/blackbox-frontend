import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { Sidebar } from './Sidebar'
import { MobileNavigation } from './MobileNavigation'
import { NavigationBreadcrumbs } from './NavigationBreadcrumbs'
import { useState } from 'react'
import type { Category } from '@/types'

interface SidebarLayoutProps {
  showBreadcrumbs?: boolean
  categories?: Category[]
  filters?: any
  onFiltersChange?: (filters: any) => void
  className?: string
}

export const SidebarLayout = ({ 
  showBreadcrumbs = true,
  categories = [],
  filters = {},
  onFiltersChange,
  className = '' 
}: SidebarLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Breadcrumbs */}
        {showBreadcrumbs && (
          <div className="bg-gray-50 border-b border-gray-200">
            <div className="container mx-auto px-4 py-3">
              <NavigationBreadcrumbs />
            </div>
          </div>
        )}

        {/* Content with Sidebar */}
        <div className="flex-1 flex">
          {/* Sidebar - Desktop */}
          <div className="hidden lg:block">
            <Sidebar
              categories={categories}
              filters={filters}
              onFiltersChange={onFiltersChange}
            />
          </div>

          {/* Mobile Sidebar */}
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            categories={categories}
            filters={filters}
            onFiltersChange={onFiltersChange}
            className="lg:hidden"
          />

          {/* Page Content */}
          <div className="flex-1 pb-16 lg:pb-0">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Navigation */}
      <MobileNavigation />

      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="lg:hidden fixed bottom-20 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg z-30"
        aria-label="Open filters"
      >
        <svg 
          className="h-6 w-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" 
          />
        </svg>
      </button>
    </div>
  )
}