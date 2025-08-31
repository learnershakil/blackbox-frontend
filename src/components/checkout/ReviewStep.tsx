import React from 'react';
import { MapPin, CreditCard, Package, Edit, MessageSquare } from 'lucide-react';
import { useCheckoutStore } from '@/stores/checkoutStore';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Separator } from '@/components/ui/Separator';
import { Checkbox } from '@/components/ui/Checkbox';

const ReviewStep: React.FC = () => {
  const { 
    selectedAddress, 
    selectedPaymentMethod, 
    orderNotes, 
    agreeToTerms, 
    subscribeToNewsletter,
    setOrderNotes,
    setAgreeToTerms,
    setSubscribeToNewsletter,
    submitOrder,
    isSubmitting,
    setCurrentStep,
  } = useCheckoutStore();
  
  const { items, subtotal, totalItems } = useCartStore();

  const shipping = 10;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleSubmitOrder = () => {
    submitOrder();
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  if (!selectedAddress || !selectedPaymentMethod) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">Please complete all previous steps before reviewing your order.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Review Your Order</h2>
        <p className="text-gray-600 mt-1">Please review all details before placing your order</p>
      </div>

      {/* Order Items */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <Package className="h-5 w-5" />
            Order Items ({totalItems} items)
          </h3>
        </div>
        
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={`${typeof item.product === 'string' ? item.product : item.product._id}-${item.variant || ''}-${index}`} 
                 className="flex items-center gap-4 py-3 border-b border-gray-100 last:border-b-0">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                <Package className="h-6 w-6 text-gray-400" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">
                  {typeof item.product === 'string' ? 'Product' : item.product.name}
                </h4>
                {item.variant && (
                  <p className="text-sm text-gray-500">Variant: {item.variant}</p>
                )}
                <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
              </div>
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        {/* Order Summary */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="text-gray-900">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Shipping</span>
            <span className="text-gray-900">${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax</span>
            <span className="text-gray-900">${tax.toFixed(2)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between text-lg font-semibold">
            <span className="text-gray-900">Total</span>
            <span className="text-gray-900">${total.toFixed(2)}</span>
          </div>
        </div>
      </Card>

      {/* Shipping Address */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Shipping Address
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => goToStep(0)}
            className="flex items-center gap-1"
          >
            <Edit className="h-4 w-4" />
            Edit
          </Button>
        </div>
        
        <div className="text-sm text-gray-600 space-y-1">
          <p className="font-medium text-gray-900">{selectedAddress.fullName}</p>
          <p>{selectedAddress.addressLine1}</p>
          {selectedAddress.addressLine2 && <p>{selectedAddress.addressLine2}</p>}
          <p>{selectedAddress.city}, {selectedAddress.state} {selectedAddress.postalCode}</p>
          <p>{selectedAddress.country}</p>
          <p className="text-gray-500 mt-2">{selectedAddress.phoneNumber}</p>
        </div>
      </Card>

      {/* Payment Method */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Method
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => goToStep(1)}
            className="flex items-center gap-1"
          >
            <Edit className="h-4 w-4" />
            Edit
          </Button>
        </div>
        
        <div className="text-sm text-gray-600">
          <p className="font-medium text-gray-900">
            {selectedPaymentMethod.type === 'card' 
              ? `${selectedPaymentMethod.provider?.charAt(0).toUpperCase()}${selectedPaymentMethod.provider?.slice(1)} ending in ${selectedPaymentMethod.last4}`
              : `${selectedPaymentMethod.type?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}`
            }
          </p>
        </div>
      </Card>

      {/* Order Notes */}
      <Card className="p-6">
        <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2 mb-4">
          <MessageSquare className="h-5 w-5" />
          Order Notes (Optional)
        </h3>
        
        <textarea
          value={orderNotes}
          onChange={(e) => setOrderNotes(e.target.value)}
          placeholder="Add any special instructions for your order..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
        />
      </Card>

      {/* Agreement */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="agreeToTerms"
              checked={agreeToTerms}
              onChange={(e) => setAgreeToTerms(e.target.checked)}
              className="mt-1"
            />
            <label htmlFor="agreeToTerms" className="text-sm text-gray-700">
              I agree to the <span className="text-blue-600 underline cursor-pointer">Terms of Service</span> and{' '}
              <span className="text-blue-600 underline cursor-pointer">Privacy Policy</span>
            </label>
          </div>
          
          <div className="flex items-start space-x-3">
            <Checkbox
              id="subscribeToNewsletter"
              checked={subscribeToNewsletter}
              onChange={(e) => setSubscribeToNewsletter(e.target.checked)}
              className="mt-1"
            />
            <label htmlFor="subscribeToNewsletter" className="text-sm text-gray-700">
              Subscribe to our newsletter for exclusive offers and updates
            </label>
          </div>
        </div>
      </Card>

      {/* Place Order Button */}
      <div className="pt-4">
        <Button
          onClick={handleSubmitOrder}
          disabled={!agreeToTerms || isSubmitting}
          size="lg"
          className="w-full"
        >
          {isSubmitting ? (
            <div className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
              Processing Order...
            </div>
          ) : (
            `Place Order - $${total.toFixed(2)}`
          )}
        </Button>
        
        {!agreeToTerms && (
          <p className="text-sm text-red-600 mt-2 text-center">
            Please agree to the terms and conditions to continue
          </p>
        )}
      </div>
    </div>
  );
};

export { ReviewStep };