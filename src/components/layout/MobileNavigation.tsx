import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Home,
  Grid3X3,
  Package,
  User,
  Search,
  Menu,
  X
} from 'lucide-react'
import { Button } from '@/components/ui'
import { useAuthStore } from '@/stores/authStore'

interface MobileNavigationProps {
  className?: string
}

export const MobileNavigation = ({ className = '' }: MobileNavigationProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()

  const navigationItems = [
    { 
      icon: Home, 
      label: 'Home', 
      href: '/',
      active: true 
    },
    { 
      icon: Grid3X3, 
      label: 'Categories', 
      href: '/categories' 
    },
    { 
      icon: Search, 
      label: 'Search', 
      href: '/search' 
    },
    { 
      icon: Package, 
      label: 'Orders', 
      href: isAuthenticated ? '/orders' : '/login' 
    },
    { 
      icon: User, 
      label: 'Account', 
      href: isAuthenticated ? '/profile' : '/login' 
    }
  ]

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    { label: 'Deals & Offers', href: '/deals' },
    { label: 'New Arrivals', href: '/new-arrivals' },
    { label: 'Best Sellers', href: '/best-sellers' },
    { label: 'Sale', href: '/sale' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Help & Support', href: '/help' },
    { label: 'Track Order', href: '/track-order' }
  ]

  const handleNavigation = (href: string) => {
    navigate(href)
    setIsOpen(false)
  }

  return (
    <>
      {/* Bottom Navigation Bar - Mobile */}
      <nav className={`md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 ${className}`}>
        <div className="grid grid-cols-5 h-16">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="flex flex-col items-center justify-center gap-1 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <item.icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Hamburger Menu Overlay */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Slide-out Menu */}
          <div className="fixed top-0 left-0 h-full w-80 bg-white z-50 md:hidden transform transition-transform duration-300 ease-in-out">
            {/* Menu Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 text-white px-3 py-2 rounded-lg font-bold text-xl">
                  BB
                </div>
                <span className="font-bold text-xl text-gray-900">BlackBox</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Menu Items */}
            <div className="p-4">
              <div className="space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavigation(item.href)}
                    className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors font-medium"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Account Section */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <button
                      onClick={() => handleNavigation('/profile')}
                      className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors font-medium"
                    >
                      My Profile
                    </button>
                    <button
                      onClick={() => handleNavigation('/orders')}
                      className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors font-medium"
                    >
                      My Orders
                    </button>
                    <button
                      onClick={() => handleNavigation('/wishlist')}
                      className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors font-medium"
                    >
                      Wishlist
                    </button>
                    <button
                      onClick={() => handleNavigation('/settings')}
                      className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600 rounded-lg transition-colors font-medium"
                    >
                      Settings
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button 
                      className="w-full"
                      onClick={() => handleNavigation('/login')}
                    >
                      Sign In
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => handleNavigation('/register')}
                    >
                      Create Account
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Menu Toggle Button (if needed for header integration) */}
      <Button
        variant="ghost"
        size="sm"
        className="md:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>
    </>
  )
}