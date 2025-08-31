import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  const teamMembers = [
    {
      name: 'Shakil Ahmad',
      role: 'CEO & Founder',
      image: '/api/placeholder/200/200',
      bio: 'With over 8 years of experience in e-commerce, Shakil founded our company with a vision to revolutionize online shopping.',
    },
    {
      name: 'Aditya Dutt Pandey',
      role: 'CTO',
      image: '/api/placeholder/200/200',
      bio: 'Adityaleads our technology team and ensures our platform delivers the best user experience.',
    },
    {
      name: 'Rohit Singh',
      role: 'Head of Customer Success',
      image: '/api/placeholder/200/200',
      bio: 'Rohitis passionate about customer satisfaction and leads our support and success teams.',
    },
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We carefully curate every product to ensure the highest quality standards.',
      icon: '⭐',
    },
    {
      title: 'Customer Centric',
      description: 'Our customers are at the heart of everything we do. Your satisfaction is our priority.',
      icon: '❤️',
    },
    {
      title: 'Innovation',
      description: 'We continuously innovate to provide you with the latest trends and technologies.',
      icon: '🚀',
    },
    {
      title: 'Sustainability',
      description: 'We are committed to sustainable practices and eco-friendly products.',
      icon: '🌱',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '10K+', label: 'Products' },
    { number: '5+', label: 'Years of Experience' },
    { number: '24/7', label: 'Customer Support' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About Our Company</h1>
          <p className="text-xl max-w-3xl mx-auto">
            We're passionate about connecting people with amazing products and creating exceptional shopping experiences that delight our customers every day.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6">
                Founded in 2025, our company started with a simple mission: to make high-quality products accessible to everyone. What began as a small startup has grown into a trusted platform serving thousands of customers worldwide.
              </p>
              <p className="text-gray-600 mb-6">
                We believe that shopping should be convenient, enjoyable, and trustworthy. That's why we've built a platform that combines cutting-edge technology with personal touch, ensuring every customer feels valued and supported.
              </p>
              <p className="text-gray-600">
                Today, we're proud to offer a carefully curated selection of products from trusted brands and emerging innovators, all backed by our commitment to quality and customer satisfaction.
              </p>
            </div>
            <div>
              <img
                src="/api/placeholder/600/400"
                alt="Our team at work"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and help us create meaningful connections with our customers and community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our dedicated team works tirelessly to ensure you have the best shopping experience possible.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-xl text-gray-600 mb-8">
            "To empower people through exceptional products and experiences, making quality and innovation accessible to all while building a sustainable future for our community and planet."
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors duration-300"
            >
              Shop Now
            </Link>
            <Link
              to="/contact"
              className="border border-blue-600 text-blue-600 px-8 py-3 rounded-md hover:bg-blue-50 transition-colors duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;