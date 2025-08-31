import React from 'react';
import { 
  User, 
  Package, 
  MapPin, 
  Star, 
  Settings, 
  Heart,
  LogOut
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';

const AccountPage: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="text-center mb-6">
                <Avatar
                  src={user.avatar}
                  alt={user.name}
                  fallback={user.name.charAt(0)}
                  size="lg"
                  className="mx-auto mb-4"
                />
                <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
                <p className="text-gray-600">{user.email}</p>
              </div>

              <nav className="space-y-2">
                <Button variant="ghost" className="w-full justify-start">
                  <User className="h-4 w-4 mr-3" />
                  Profile
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Package className="h-4 w-4 mr-3" />
                  Orders
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <MapPin className="h-4 w-4 mr-3" />
                  Addresses
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Heart className="h-4 w-4 mr-3" />
                  Wishlist
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Star className="h-4 w-4 mr-3" />
                  Reviews
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-3" />
                  Settings
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-red-600 hover:text-red-700"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4 mr-3" />
                  Logout
                </Button>
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="p-8 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Account Management</h3>
              <p className="text-gray-600 mb-6">
                Complete account management features are implemented in Part 13.
                This is a simplified placeholder for the admin demo.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4">
                  <Package className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-medium">Orders</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </Card>
                <Card className="p-4">
                  <Heart className="h-8 w-8 text-red-600 mx-auto mb-2" />
                  <p className="font-medium">Wishlist</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </Card>
                <Card className="p-4">
                  <Star className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <p className="font-medium">Reviews</p>
                  <p className="text-2xl font-bold text-gray-900">0</p>
                </Card>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;