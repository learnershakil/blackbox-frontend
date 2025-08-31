import { Link } from 'react-router-dom'
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Shield,
  Truck,
  RotateCcw
} from 'lucide-react'
import { Button } from '@/components/ui'
import { Input } from '@/components/ui'
import { useState } from 'react'

interface FooterProps {
  className?: string
}

export const Footer = ({ className = '' }: FooterProps) => {
  const [email, setEmail] = useState('')

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      // Handle newsletter subscription
      console.log('Newsletter subscription:', email)
      setEmail('')
      // Add toast notification here
    }
  }

  const footerSections = {
    company: {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Press', href: '/press' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' }
      ]
    },
    customer: {
      title: 'Customer Service',
      links: [
        { label: 'Help Center', href: '/help' },
        { label: 'Track Your Order', href: '/track-order' },
        { label: 'Returns & Exchanges', href: '/returns' },
        { label: 'Shipping Info', href: '/shipping' },
        { label: 'Size Guide', href: '/size-guide' }
      ]
    },
    policies: {
      title: 'Policies',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Refund Policy', href: '/refund-policy' },
        { label: 'Cookie Policy', href: '/cookies' },
        { label: 'Accessibility', href: '/accessibility' }
      ]
    },
    categories: {
      title: 'Categories',
      links: [
        { label: 'Electronics', href: '/categories/electronics' },
        { label: 'Clothing', href: '/categories/clothing' },
        { label: 'Home & Garden', href: '/categories/home-garden' },
        { label: 'Sports', href: '/categories/sports' },
        { label: 'Beauty', href: '/categories/beauty' }
      ]
    }
  }

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' }
  ]

  const features = [
    { icon: Truck, title: 'Free Shipping', description: 'Orders over $50' },
    { icon: RotateCcw, title: 'Easy Returns', description: '30-day return policy' },
    { icon: Shield, title: 'Secure Payment', description: '100% secure checkout' },
    { icon: CreditCard, title: 'Multiple Payment', description: 'Various payment options' }
  ]

  return (
    <footer className={`bg-gray-900 text-white ${className}`}>
      {/* Features Section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-3">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <feature.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{feature.title}</h3>
                  <p className="text-gray-400 text-xs">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info & Newsletter */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="bg-blue-600 text-white px-3 py-2 rounded-lg font-bold text-xl">
                  BB
                </div>
                <span className="font-bold text-xl">BlackBox</span>
              </Link>
              <p className="text-gray-400 text-sm mb-4">
                Your trusted partner for quality electronics and lifestyle products. 
                We bring you the latest technology and trends at competitive prices.
              </p>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-semibold mb-3">Stay Updated</h3>
              <p className="text-gray-400 text-sm mb-3">
                Subscribe to get special offers and updates
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400"
                  required
                />
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  <Mail className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Footer Links */}
          {Object.values(footerSections).map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>Customer Service: (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>support@blackbox.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>123 Commerce St, City, State 12345</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © 2025 BlackBox Commerce. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>We accept:</span>
              <div className="flex gap-1">
                <div className="bg-gray-800 px-2 py-1 rounded text-xs">VISA</div>
                <div className="bg-gray-800 px-2 py-1 rounded text-xs">MC</div>
                <div className="bg-gray-800 px-2 py-1 rounded text-xs">AMEX</div>
                <div className="bg-gray-800 px-2 py-1 rounded text-xs">PP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}