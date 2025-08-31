import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '@/utils';

const NewArrivalsPage: React.FC = () => {
  // Mock new arrivals data - replace with actual API call
  const newArrivals = [
    {
      id: '1',
      name: 'Latest Smartphone Pro Max',
      price: 1299,
      salePrice: 1199,
      image: '/api/placeholder/300/300',
      category: 'Electronics',
      isNew: true,
      rating: 4.8,
      reviews: 124,
      arrivalDate: '2024-01-15',
    },
    {
      id: '2',
      name: 'Designer Wireless Earbuds',
      price: 299,
      salePrice: null,
      image: '/api/placeholder/300/300',
      category: 'Electronics',
      isNew: true,
      rating: 4.6,
      reviews: 89,
      arrivalDate: '2024-01-12',
    },
    {
      id: '3',
      name: 'Premium Leather Jacket',
      price: 599,
      salePrice: 499,
      image: '/api/placeholder/300/300',
      category: 'Fashion',
      isNew: true,
      rating: 4.9,
      reviews: 67,
      arrivalDate: '2024-01-10',
    },
    {
      id: '4',
      name: 'Smart Fitness Tracker',
      price: 199,
      salePrice: null,
      image: '/api/placeholder/300/300',
      category: 'Electronics',
      isNew: true,
      rating: 4.7,
      reviews: 156,
      arrivalDate: '2024-01-08',
    },
    {
      id: '5',
      name: 'Organic Cotton T-Shirt',
      price: 49,
      salePrice: 39,
      image: '/api/placeholder/300/300',
      category: 'Fashion',
      isNew: true,
      rating: 4.5,
      reviews: 203,
      arrivalDate: '2024-01-05',
    },
    {
      id: '6',
      name: 'Smart Home Hub',
      price: 149,
      salePrice: null,
      image: '/api/placeholder/300/300',
      category: 'Electronics',
      isNew: true,
      rating: 4.4,
      reviews: 78,
      arrivalDate: '2024-01-03',
    },
  ];

  const categories = [
    { name: 'Electronics', count: 25, icon: '📱' },
    { name: 'Fashion', count: 45, icon: '👕' },
    { name: 'Home & Living', count: 18, icon: '🏠' },
    { name: 'Sports', count: 12, icon: '⚽' },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ✨ New Arrivals
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the latest products just added to our collection. Be the first to get your hands on the newest trends and innovations.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/products?category=${category.name.toLowerCase().replace(' & ', '-').replace(' ', '-')}&sort=-createdAt`}
                className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-shadow duration-300 border border-gray-200"
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <h3 className="font-medium text-gray-900">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} new items</p>
              </Link>
            ))}
          </div>
        </div>

        {/* New Arrivals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    NEW
                  </span>
                </div>
                {product.salePrice && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      SALE
                    </span>
                  </div>
                )}
                <div className="absolute bottom-4 right-4">
                  <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                    Added {formatDate(product.arrivalDate)}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-2">
                  <span className="text-xs text-blue-600 font-medium uppercase tracking-wide">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 ml-2">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    {product.salePrice ? (
                      <>
                        <span className="text-xl font-bold text-red-600">
                          {formatPrice(product.salePrice)}
                        </span>
                        <span className="text-sm text-gray-500 line-through ml-2">
                          {formatPrice(product.price)}
                        </span>
                      </>
                    ) : (
                      <span className="text-xl font-bold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Link
                    to={`/products/${product.id}`}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-300 text-center"
                  >
                    View Details
                  </Link>
                  <button className="bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors duration-300">
                    ♡
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors duration-300">
            Load More Products
          </button>
        </div>

        {/* Newsletter Signup */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white mt-16">
          <h2 className="text-2xl font-bold mb-4">Stay Updated with New Arrivals!</h2>
          <p className="mb-6">Be the first to know when we add new products to our collection.</p>
          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 rounded-md text-gray-900"
            />
            <button className="bg-white text-blue-600 px-6 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default NewArrivalsPage;