import React, { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  Menu, 
  X, 
  Bell, 
  Search,
  LogOut,
  User,
  HelpCircle,
  Ticket,
  Image
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Dropdown } from '@/components/ui/Dropdown';
import { cn } from '@/utils/cn';

interface SidebarItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  path: string;
  badge?: string;
  children?: Omit<SidebarItem, 'icon' | 'children'>[];
}

const sidebarItems: SidebarItem[] = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    path: '/admin'
  },
  {
    icon: Package,
    label: 'Products',
    path: '/admin/products',
    badge: 'new',
    children: [
      { label: 'All Products', path: '/admin/products' },
      { label: 'Add Product', path: '/admin/products/add' },
      { label: 'Categories', path: '/admin/products/categories' },
      { label: 'Inventory', path: '/admin/products/inventory' }
    ]
  },
  {
    icon: ShoppingCart,
    label: 'Orders',
    path: '/admin/orders',
    badge: '12',
    children: [
      { label: 'All Orders', path: '/admin/orders' },
      { label: 'Pending', path: '/admin/orders/pending' },
      { label: 'Processing', path: '/admin/orders/processing' },
      { label: 'Shipped', path: '/admin/orders/shipped' },
      { label: 'Returns', path: '/admin/orders/returns' }
    ]
  },
  {
    icon: Users,
    label: 'Users',
    path: '/admin/users',
    children: [
      { label: 'All Users', path: '/admin/users' },
      { label: 'Customer Groups', path: '/admin/users/groups' },
      { label: 'Reviews', path: '/admin/users/reviews' }
    ]
  },
  {
    icon: BarChart3,
    label: 'Analytics',
    path: '/admin/analytics',
    children: [
      { label: 'Overview', path: '/admin/analytics' },
      { label: 'Sales Report', path: '/admin/sales-report' },
      { label: 'Product Report', path: '/admin/product-report' },
      { label: 'Customer Report', path: '/admin/customer-report' }
    ]
  },
  {
    icon: Ticket,
    label: 'Coupons',
    path: '/admin/coupons',
    children: [
      { label: 'All Coupons', path: '/admin/coupons' },
      { label: 'Create Coupon', path: '/admin/coupons/create' }
    ]
  },
  {
    icon: Image,
    label: 'Banners',
    path: '/admin/banners',
    children: [
      { label: 'All Banners', path: '/admin/banners' },
      { label: 'Create Banner', path: '/admin/banners/create' }
    ]
  },
  {
    icon: Settings,
    label: 'Settings',
    path: '/admin/settings',
    children: [
      { label: 'General', path: '/admin/settings' },
      { label: 'Store Settings', path: '/admin/settings/store' },
      { label: 'Payment', path: '/admin/settings/payment' },
      { label: 'Shipping', path: '/admin/settings/shipping' },
      { label: 'Taxes', path: '/admin/settings/taxes' }
    ]
  }
];

const AdminLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleExpandedItem = (path: string) => {
    setExpandedItems(prev => 
      prev.includes(path) 
        ? prev.filter(item => item !== path)
        : [...prev, path]
    );
  };

  const isItemActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  const isItemExpanded = (path: string) => {
    return expandedItems.includes(path) || location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const userMenuItems = [
    {
      key: 'profile',
      value: 'profile',
      label: 'View Profile',
      icon: <User className="h-4 w-4" />
    },
    {
      key: 'help',
      value: 'help',
      label: 'Help & Support',
      icon: <HelpCircle className="h-4 w-4" />
    },
    {
      key: 'logout',
      value: 'logout',
      label: 'Logout',
      icon: <LogOut className="h-4 w-4" />
    }
  ];

  const handleUserMenuSelect = (item: { key: string; value: string; label: string }) => {
    switch (item.key) {
      case 'profile':
        navigate('/account');
        break;
      case 'help':
        navigate('/help');
        break;
      case 'logout':
        handleLogout();
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={cn(
          'bg-white shadow-lg transition-all duration-300 flex flex-col',
          isSidebarOpen ? 'w-64' : 'w-16'
        )}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {isSidebarOpen && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">BB</span>
                </div>
                <span className="font-bold text-gray-900">BlackBox Admin</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className="p-1.5"
            >
              {isSidebarOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {sidebarItems.map((item) => (
            <div key={item.path}>
              <button
                onClick={() => {
                  if (item.children) {
                    toggleExpandedItem(item.path);
                  } else {
                    navigate(item.path);
                  }
                }}
                className={cn(
                  'w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors',
                  isItemActive(item.path)
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-100'
                )}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {isSidebarOpen && (
                    <span className="font-medium">{item.label}</span>
                  )}
                </div>
                {isSidebarOpen && (
                  <div className="flex items-center space-x-2">
                    {item.badge && (
                      <Badge 
                        variant={item.badge === 'new' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {item.badge}
                      </Badge>
                    )}
                    {item.children && (
                      <div
                        className={cn(
                          'transform transition-transform',
                          isItemExpanded(item.path) ? 'rotate-90' : ''
                        )}
                      >
                        ▶
                      </div>
                    )}
                  </div>
                )}
              </button>

              {/* Submenu */}
              {item.children && isItemExpanded(item.path) && isSidebarOpen && (
                <div className="ml-8 mt-2 space-y-1">
                  {item.children.map((child) => (
                    <button
                      key={child.path}
                      onClick={() => navigate(child.path)}
                      className={cn(
                        'w-full text-left p-2 rounded-md text-sm transition-colors',
                        isItemActive(child.path)
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      )}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        {isSidebarOpen && (
          <div className="p-4 border-t border-gray-200">
            <div className="text-xs text-gray-500 text-center">
              BlackBox Commerce v1.0
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">
                {location.pathname === '/admin' ? 'Dashboard' : 
                 location.pathname.split('/').pop()?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="hidden md:block w-64">
                <Input
                  placeholder="Search..."
                  leftIcon={<Search className="h-4 w-4" />}
                  className="w-full"
                />
              </div>

              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center"
                >
                  3
                </Badge>
              </Button>

              {/* User Menu */}
              <Dropdown
                trigger={
                  <Button variant="ghost" className="flex items-center space-x-2 p-2">
                    <Avatar
                      src={user?.avatar}
                      alt={user?.name}
                      fallback={user?.name?.charAt(0) || 'A'}
                      size="sm"
                    />
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                    </div>
                  </Button>
                }
                items={userMenuItems}
                onSelect={handleUserMenuSelect}
                placement="bottom-end"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export { AdminLayout };