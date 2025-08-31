import React, { useState } from 'react';
import { Smartphone, Building, Plus, Edit2, Trash2, Check } from 'lucide-react';
import { useCheckoutStore } from '@/stores/checkoutStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import type { FrontendPaymentMethod, CardPaymentMethod } from '@/types/payment';

// Mock payment methods
const mockPaymentMethods: FrontendPaymentMethod[] = [
  {
    type: 'card',
    provider: 'visa',
    last4: '4242',
    expiryMonth: 12,
    expiryYear: 2025,
    cardholderName: 'John Doe',
    isDefault: true,
  } as CardPaymentMethod,
  {
    type: 'card',
    provider: 'mastercard',
    last4: '5555',
    expiryMonth: 10,
    expiryYear: 2026,
    cardholderName: 'John Doe',
    isDefault: false,
  } as CardPaymentMethod,
];

const PaymentStep: React.FC = () => {
  const { selectedPaymentMethod, selectPaymentMethod } = useCheckoutStore();
  const [paymentMethods] = useState<FrontendPaymentMethod[]>(mockPaymentMethods);
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCard, setNewCard] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  });

  const handleSelectPayment = (method: FrontendPaymentMethod) => {
    selectPaymentMethod(method);
  };

  const getCardIcon = (method: FrontendPaymentMethod) => {
    if (method.type === 'card') {
      switch (method.provider.toLowerCase()) {
        case 'visa':
          return '💳';
        case 'mastercard':
          return '💳';
        case 'amex':
          return '💳';
        default:
          return '💳';
      }
    }
    return '💳';
  };

  const formatCardNumber = (number: string) => {
    return number.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '');
    if (value.length <= 16) {
      setNewCard(prev => ({
        ...prev,
        cardNumber: formatCardNumber(value)
      }));
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setNewCard(prev => ({ ...prev, expiryDate: value }));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setNewCard(prev => ({ ...prev, cvv: value }));
    }
  };

  const handleAddCard = () => {
    // TODO: Implement add card functionality
    console.log('Adding card:', newCard);
    setShowAddCard(false);
    setNewCard({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
    });
  };

  if (showAddCard) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Add Payment Method</h2>
            <p className="text-gray-600 mt-1">Add a new credit or debit card</p>
          </div>
          <Button
            variant="outline"
            onClick={() => setShowAddCard(false)}
          >
            Cancel
          </Button>
        </div>

        <Card className="p-6">
          <div className="space-y-6">
            {/* Card Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number *
              </label>
              <Input
                value={newCard.cardNumber}
                onChange={handleCardNumberChange}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
              />
            </div>

            {/* Cardholder Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cardholder Name *
              </label>
              <Input
                value={newCard.cardholderName}
                onChange={(e) => setNewCard(prev => ({ ...prev, cardholderName: e.target.value }))}
                placeholder="John Doe"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Expiry Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date *
                </label>
                <Input
                  value={newCard.expiryDate}
                  onChange={handleExpiryChange}
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>

              {/* CVV */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV *
                </label>
                <Input
                  value={newCard.cvv}
                  onChange={handleCvvChange}
                  placeholder="123"
                  maxLength={4}
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowAddCard(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddCard}
                className="flex-1"
                disabled={!newCard.cardNumber || !newCard.cardholderName || !newCard.expiryDate || !newCard.cvv}
              >
                Add Card
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Payment Method</h2>
          <p className="text-gray-600 mt-1">Choose how you'd like to pay for your order</p>
        </div>
        <Button
          variant="outline"
          onClick={() => setShowAddCard(true)}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Card
        </Button>
      </div>

      {/* Payment Methods */}
      <div className="space-y-3">
        {paymentMethods.map((method, index) => (
          <Card
            key={index}
            className={`p-4 cursor-pointer transition-all hover:shadow-md ${
              selectedPaymentMethod === method
                ? 'ring-2 ring-blue-500 border-blue-500'
                : 'hover:border-gray-300'
            }`}
            onClick={() => handleSelectPayment(method)}
          >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-lg">
                    <span className="text-lg">{getCardIcon(method)}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900 capitalize">
                        {method.type === 'card' ? method.provider : method.type}
                      </span>
                      {method.type === 'card' && (
                        <span className="text-gray-600">
                          •••• {method.last4}
                        </span>
                      )}
                      {method.isDefault && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                          Default
                        </span>
                      )}
                    </div>
                    {method.type === 'card' && (
                      <p className="text-sm text-gray-500">
                        Expires {method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear}
                      </p>
                    )}
                  </div>
                </div>              <div className="flex items-center gap-2">
                {selectedPaymentMethod === method && (
                  <div className="flex items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full">
                    <Check className="h-4 w-4" />
                  </div>
                )}
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <Edit2 className="h-4 w-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Alternative Payment Methods */}
      <div className="space-y-3">
        <h3 className="text-lg font-medium text-gray-900">Other Payment Options</h3>
        
        {/* PayPal */}
        <Card
          className="p-4 cursor-pointer transition-all hover:shadow-md hover:border-gray-300"
          onClick={() => handleSelectPayment({ type: 'paypal' } as FrontendPaymentMethod)}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 text-blue-600 rounded-lg">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <span className="font-medium text-gray-900">PayPal</span>
              <p className="text-sm text-gray-500">Pay with your PayPal account</p>
            </div>
          </div>
        </Card>

        {/* Apple Pay */}
        <Card
          className="p-4 cursor-pointer transition-all hover:shadow-md hover:border-gray-300"
          onClick={() => handleSelectPayment({ type: 'apple_pay' } as FrontendPaymentMethod)}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gray-100 text-gray-600 rounded-lg">
              <Smartphone className="h-5 w-5" />
            </div>
            <div>
              <span className="font-medium text-gray-900">Apple Pay</span>
              <p className="text-sm text-gray-500">Pay with Touch ID or Face ID</p>
            </div>
          </div>
        </Card>

        {/* Bank Transfer */}
        <Card
          className="p-4 cursor-pointer transition-all hover:shadow-md hover:border-gray-300"
          onClick={() => handleSelectPayment({ type: 'bank_transfer' } as FrontendPaymentMethod)}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-green-100 text-green-600 rounded-lg">
              <Building className="h-5 w-5" />
            </div>
            <div>
              <span className="font-medium text-gray-900">Bank Transfer</span>
              <p className="text-sm text-gray-500">Direct bank transfer (3-5 business days)</p>
            </div>
          </div>
        </Card>
      </div>

      {selectedPaymentMethod && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 text-green-700">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="font-medium">Payment Method Selected</span>
          </div>
          <p className="text-green-600 text-sm mt-1">
            {selectedPaymentMethod.type === 'card' 
              ? `${selectedPaymentMethod.provider?.charAt(0).toUpperCase()}${selectedPaymentMethod.provider?.slice(1)} ending in ${selectedPaymentMethod.last4}`
              : `${selectedPaymentMethod.type?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}`
            }
          </p>
        </div>
      )}
    </div>
  );
};

export { PaymentStep };