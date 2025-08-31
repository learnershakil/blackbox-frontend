import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

const WishlistManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Wishlist</h2>
        <p className="text-gray-600 mt-1">Save your favorite products for later</p>
      </div>

      <Card className="p-8 text-center">
        <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Wishlist functionality coming soon</h3>
        <p className="text-gray-600 mb-4">
          Advanced wishlist management features will be implemented in a future update.
        </p>
        <Button 
          onClick={() => window.location.href = '/products'}
          className="flex items-center gap-2"
        >
          <ShoppingCart className="h-4 w-4" />
          Browse Products
        </Button>
      </Card>
    </div>
  );
};

export { WishlistManagement };