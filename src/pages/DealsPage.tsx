import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '@/utils';

const DealsPage: React.FC = () => {
  // Mock deals data - replace with actual API call
  const deals = [
    {
      id: '1',
      title: 'Flash Sale - 50% Off Electronics',
      description: 'Limited time offer on selected electronic items',
      discount: 50,
      originalPrice: 999,
      salePrice: 499,
      image: '/api/placeholder/400/300',
      category: 'Electronics',
      timeLeft: '2 days left',
      productCount: 25,
    },
    {
      id: '2',
      title: 'Fashion Week Special',
      description: 'Up to 40% off on fashion items',
      discount: 40,
      originalPrice: 799,
      salePrice: 479,
      image: '/api/placeholder/400/300',
      category: 'Fashion',
      timeLeft: '5 days left',
      productCount: 150,
    },
    {
      id: '3',
      title: 'Home Decor Bonanza',
      description: 'Transform your space with 30% off',
      discount: 30,
      originalPrice: 1299,
      salePrice: 909,
      image: '/api/placeholder/400/300',
      category: 'Home & Living',
      timeLeft: '1 week left',
      productCount: 80,
    },
  ];

  const todayDeals = [
    { id: '1', name: 'Wireless Headphones', originalPrice: 199, salePrice: 99, discount: 50, image: '/api/placeholder/150/150' },
    { id: '2', name: 'Smart Watch', originalPrice: 299, salePrice: 199, discount: 33, image: '/api/placeholder/150/150' },
    { id: '3', name: 'Bluetooth Speaker', originalPrice: 149, salePrice: 89, discount: 40, image: '/api/placeholder/150/150' },
    { id: '4', name: 'Phone Case', originalPrice: 49, salePrice: 24, discount: 51, image: '/api/placeholder/150/150' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🔥 Amazing Deals & Offers
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't miss out on these incredible deals! Limited time offers with massive savings.
          </p>
        </div>

        {/* Featured Deals */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Deals</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {deals.map((deal) => (
              <div
                key={deal.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {deal.discount}% OFF
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                      {deal.timeLeft}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {deal.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {deal.description}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-red-600">
                        {formatPrice(deal.salePrice)}
                      </span>
                      <span className="text-lg text-gray-500 line-through ml-2">
                        {formatPrice(deal.originalPrice)}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {deal.productCount} items
                    </span>
                  </div>
                  <Link
                    to={`/products?category=${deal.category.toLowerCase().replace(' & ', '-').replace(' ', '-')}&sale=true`}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-300 inline-block text-center"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Today's Deals */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Today's Lightning Deals</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {todayDeals.map((deal) => (
              <div
                key={deal.id}
                className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative mb-3">
                  <img
                    src={deal.image}
                    alt={deal.name}
                    className="w-full h-32 object-cover rounded"
                  />
                  <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                    -{deal.discount}%
                  </span>
                </div>
                <h3 className="font-medium text-gray-900 mb-2 text-sm">
                  {deal.name}
                </h3>
                <div className="text-center">
                  <div className="text-lg font-bold text-red-600">
                    {formatPrice(deal.salePrice)}
                  </div>
                  <div className="text-sm text-gray-500 line-through">
                    {formatPrice(deal.originalPrice)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="bg-blue-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Never Miss a Deal!</h2>
          <p className="mb-6">Subscribe to our newsletter and get notified about the latest deals and offers.</p>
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

export default DealsPage;