import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileNavigation } from './MobileNavigation'
import { NavigationBreadcrumbs } from './NavigationBreadcrumbs'

interface LayoutProps {
  showBreadcrumbs?: boolean
  showSidebar?: boolean
  className?: string
}

const Layout = ({ 
  showBreadcrumbs = true,
  showSidebar = false,
  className = '' 
}: LayoutProps = {}) => {
  // Cart and wishlist counts now come from stores in Header component
  // Suppress unused variable warning for now
  void showSidebar;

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

        {/* Page Content */}
        <div className="flex-1 pb-16 md:pb-0">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Navigation */}
      <MobileNavigation />
    </div>
  )
}

export default Layout