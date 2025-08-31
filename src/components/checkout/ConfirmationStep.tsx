import React from 'react';
import { CheckCircle, Package, Download, ArrowRight, MapPin, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCheckoutStore } from '@/stores/checkoutStore';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const ConfirmationStep: React.FC = () => {
  const navigate = useNavigate();
  const { createdOrder, resetCheckout } = useCheckoutStore();
  const { clearCart } = useCartStore();

  React.useEffect(() => {
    // Clear cart when order is confirmed
    if (createdOrder) {
      clearCart();
    }
  }, [createdOrder, clearCart]);

  const handleContinueShopping = () => {
    resetCheckout();
    navigate('/');
  };

  const handleViewOrder = () => {
    if (createdOrder) {
      navigate(`/account/orders/${createdOrder._id}`);
    }
  };

  if (!createdOrder) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Order information not available.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center py-8">
        <div className="flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mx-auto mb-6">
          <CheckCircle className="h-10 w-10" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h2>
        <p className="text-gray-600 mb-4">
          Thank you for your purchase. Your order has been confirmed and is being processed.
        </p>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg">
          <span className="font-medium">Order #{createdOrder.orderNumber}</span>
        </div>
      </div>

      {/* Order Summary */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Package className="h-5 w-5" />
          Order Details
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Order Information</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Order Number:</span>
                <span className="font-medium text-gray-900">{createdOrder.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Order Date:</span>
                <span className="text-gray-900">
                  {new Date(createdOrder.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                  {createdOrder.status.charAt(0).toUpperCase() + createdOrder.status.slice(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Status:</span>
                <span className="inline-flex items-center px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                  {createdOrder.paymentStatus.charAt(0).toUpperCase() + createdOrder.paymentStatus.slice(1)}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-2">Order Total</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span className="text-gray-900">${createdOrder.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping:</span>
                <span className="text-gray-900">${createdOrder.shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax:</span>
                <span className="text-gray-900">${createdOrder.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-gray-900">Total:</span>
                <span className="text-gray-900">${createdOrder.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Shipping Address */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Shipping Address
        </h3>
        
        <div className="text-sm text-gray-600 space-y-1">
          <p className="font-medium text-gray-900">{createdOrder.shippingAddress.fullName}</p>
          <p>{createdOrder.shippingAddress.addressLine1}</p>
          {createdOrder.shippingAddress.addressLine2 && (
            <p>{createdOrder.shippingAddress.addressLine2}</p>
          )}
          <p>
            {createdOrder.shippingAddress.city}, {createdOrder.shippingAddress.state}{' '}
            {createdOrder.shippingAddress.postalCode}
          </p>
          <p>{createdOrder.shippingAddress.country}</p>
          <p className="text-gray-500 mt-2">{createdOrder.shippingAddress.phoneNumber}</p>
        </div>
      </Card>

      {/* Payment Method */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Payment Method
        </h3>
        
        <div className="text-sm text-gray-600">
          <p className="font-medium text-gray-900 capitalize">
            {createdOrder.paymentMethod === 'razorpay' ? 'Online Payment' : 'Cash on Delivery'}
          </p>
        </div>
      </Card>

      {/* Next Steps */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">What's Next?</h3>
        
        <div className="space-y-3 text-sm text-gray-700">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
              1
            </div>
            <div>
              <p className="font-medium">Order Confirmation</p>
              <p className="text-gray-600">You'll receive an email confirmation shortly with your order details.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
              2
            </div>
            <div>
              <p className="font-medium">Processing</p>
              <p className="text-gray-600">Your order will be processed and prepared for shipment within 1-2 business days.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-medium">
              3
            </div>
            <div>
              <p className="font-medium">Shipping & Delivery</p>
              <p className="text-gray-600">You'll receive tracking information once your order ships. Estimated delivery: 3-5 business days.</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-6">
        <Button
          variant="outline"
          onClick={handleContinueShopping}
          className="flex-1 flex items-center justify-center gap-2"
        >
          Continue Shopping
          <ArrowRight className="h-4 w-4" />
        </Button>
        
        <Button
          onClick={handleViewOrder}
          className="flex-1 flex items-center justify-center gap-2"
        >
          <Package className="h-4 w-4" />
          View Order Details
        </Button>
        
        <Button
          variant="outline"
          onClick={() => window.print()}
          className="flex-1 flex items-center justify-center gap-2"
        >
          <Download className="h-4 w-4" />
          Download Receipt
        </Button>
      </div>

      {/* Support Information */}
      <Card className="p-6 text-center bg-gray-50">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Need Help?</h3>
        <p className="text-gray-600 mb-4">
          If you have any questions about your order, our customer support team is here to help.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:support@example.com"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            support@example.com
          </a>
          <a
            href="tel:+1234567890"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            +1 (234) 567-890
          </a>
        </div>
      </Card>
    </div>
  );
};

export { ConfirmationStep };