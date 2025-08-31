import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle, Lock, Package, CreditCard, FileCheck } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useCheckoutStore } from '@/stores/checkoutStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Separator } from '@/components/ui/Separator';
import { CheckoutSteps } from '@/components/checkout/CheckoutSteps';
import { ShippingStep } from '@/components/checkout/ShippingStep';
import { PaymentStep } from '@/components/checkout/PaymentStep';
import { ReviewStep } from '@/components/checkout/ReviewStep';
import { ConfirmationStep } from '@/components/checkout/ConfirmationStep';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
    const { items, subtotal, totalItems } = useCartStore();
  const { 
    currentStep, 
    steps,
    goToPreviousStep,
    goToNextStep,
    canProceedToNextStep,
    isSubmitting,
    error 
  } = useCheckoutStore();

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart');
    }
  }, [items.length, navigate]);

  // Don't render if cart is empty
  if (items.length === 0) {
    return null;
  }

  const stepIcons = [Package, CreditCard, FileCheck, CheckCircle];
  const currentStepTitle = steps[currentStep]?.title || 'Checkout';
  const StepIcon = stepIcons[currentStep] || Package;

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <ShippingStep />;
      case 1:
        return <PaymentStep />;
      case 2:
        return <ReviewStep />;
      case 3:
        return <ConfirmationStep />;
      default:
        return <ShippingStep />;
    }
  };

  const handleContinue = () => {
    goToNextStep();
  };

  const handleBack = () => {
    if (currentStep === 0) {
      navigate('/cart');
    } else {
      goToPreviousStep();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/cart')}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Cart
          </button>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-600 rounded-lg">
              <StepIcon className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
              <p className="text-gray-600">{currentStepTitle}</p>
            </div>
          </div>

          {/* Progress Steps */}
          <CheckoutSteps />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}
              
              {renderStepContent()}
            </Card>

            {/* Navigation Buttons */}
            {currentStep < 3 && (
              <div className="flex justify-between mt-6">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {currentStep === 0 ? 'Back to Cart' : 'Previous'}
                </Button>

                <Button
                  onClick={handleContinue}
                  disabled={!canProceedToNextStep() || isSubmitting}
                  className="flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {currentStep === 2 ? 'Place Order' : 'Continue'}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <Card className="p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="space-y-4">
                {/* Items */}
                <div className="space-y-3">
                  {items.map((item, index) => (
                    <div key={`${typeof item.product === 'string' ? item.product : item.product._id}-${item.variant || ''}-${index}`} 
                         className="flex justify-between text-sm">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {typeof item.product === 'string' ? 'Product' : item.product.name}
                        </p>
                        {item.variant && (
                          <p className="text-gray-500">
                            Variant: {item.variant}
                          </p>
                        )}
                        <p className="text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Totals */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({totalItems} items)</span>
                    <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-gray-900">$10.00</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax</span>
                    <span className="text-gray-900">${(subtotal * 0.08).toFixed(2)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-gray-900">Total</span>
                    <span className="text-gray-900">
                      ${(subtotal + 10 + (subtotal * 0.08)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Security Badge */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-gray-600">
                  <Lock className="h-4 w-4" />
                  <span className="text-sm">Secure checkout with SSL encryption</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;