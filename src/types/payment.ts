// Frontend Payment Method interfaces for checkout
export interface CardPaymentMethod {
  type: 'card';
  provider: 'visa' | 'mastercard' | 'amex' | 'discover';
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  cardholderName?: string;
  isDefault?: boolean;
}

export interface DigitalWalletPaymentMethod {
  type: 'paypal' | 'apple_pay' | 'google_pay';
  email?: string;
  isDefault?: boolean;
}

export interface BankTransferPaymentMethod {
  type: 'bank_transfer';
  bankName?: string;
  accountLast4?: string;
  isDefault?: boolean;
}

export interface CashOnDeliveryPaymentMethod {
  type: 'cod';
  isDefault?: boolean;
}

export interface RazorpayPaymentMethod {
  type: 'razorpay';
  isDefault?: boolean;
}

// Union type for all frontend payment methods
export type FrontendPaymentMethod = 
  | CardPaymentMethod 
  | DigitalWalletPaymentMethod 
  | BankTransferPaymentMethod 
  | CashOnDeliveryPaymentMethod 
  | RazorpayPaymentMethod;

// Payment form data
export interface PaymentFormData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

// Payment method validation
export interface PaymentValidation {
  isValid: boolean;
  errors: string[];
}