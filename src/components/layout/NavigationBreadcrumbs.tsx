import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { useMemo } from 'react'

interface BreadcrumbItem {
  label: string
  href?: string
  current?: boolean
}

interface NavigationBreadcrumbsProps {
  items?: BreadcrumbItem[]
  className?: string
  showHome?: boolean
}

export const NavigationBreadcrumbs = ({ 
  items,
  className = '',
  showHome = true
}: NavigationBreadcrumbsProps) => {
  const location = useLocation()

  // Auto-generate breadcrumbs from URL if items not provided
  const autoBreadcrumbs = useMemo(() => {
    if (items) return items

    const pathSegments = location.pathname.split('/').filter(Boolean)
    const breadcrumbs: BreadcrumbItem[] = []

    if (showHome) {
      breadcrumbs.push({
        label: 'Home',
        href: '/'
      })
    }

    // Build breadcrumbs from path segments
    let currentPath = ''
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`
      
      // Format segment label (remove hyphens, capitalize words)
      const label = segment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')

      breadcrumbs.push({
        label,
        href: index === pathSegments.length - 1 ? undefined : currentPath,
        current: index === pathSegments.length - 1
      })
    })

    return breadcrumbs
  }, [location.pathname, items, showHome])

  // Don't show breadcrumbs on home page unless explicitly provided
  if (!items && location.pathname === '/') {
    return null
  }

  return (
    <nav 
      className={`flex items-center space-x-1 text-sm text-gray-600 ${className}`}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center space-x-1">
        {autoBreadcrumbs.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <ChevronRight className="h-4 w-4 text-gray-400 mx-1" />
            )}
            
            {item.href ? (
              <Link
                to={item.href}
                className="hover:text-blue-600 transition-colors flex items-center gap-1"
              >
                {index === 0 && showHome && <Home className="h-4 w-4" />}
                {item.label}
              </Link>
            ) : (
              <span 
                className="text-gray-900 font-medium flex items-center gap-1"
                aria-current="page"
              >
                {index === 0 && showHome && <Home className="h-4 w-4" />}
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

// Predefined breadcrumb configurations for common pages
export const breadcrumbConfigs = {
  products: (categoryName?: string, productName?: string): BreadcrumbItem[] => [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    ...(categoryName ? [{ label: categoryName, href: `/categories/${categoryName.toLowerCase()}` }] : []),
    ...(productName ? [{ label: productName, current: true }] : [])
  ],
  
  categories: (categoryName?: string): BreadcrumbItem[] => [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    ...(categoryName ? [{ label: categoryName, current: true }] : [])
  ],
  
  account: (pageName: string): BreadcrumbItem[] => [
    { label: 'Home', href: '/' },
    { label: 'My Account', href: '/profile' },
    { label: pageName, current: true }
  ],
  
  admin: (pageName: string, subPage?: string): BreadcrumbItem[] => [
    { label: 'Home', href: '/' },
    { label: 'Admin', href: '/admin' },
    { label: pageName, href: subPage ? `/admin/${pageName.toLowerCase()}` : undefined },
    ...(subPage ? [{ label: subPage, current: true }] : [])
  ]
}