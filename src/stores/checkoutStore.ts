import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'react-hot-toast';
import type { Address, Order } from '@/types';
import type { FrontendPaymentMethod } from '@/types/payment';

export interface CheckoutStep {
  id: string;
  title: string;
  isCompleted: boolean;
  isActive: boolean;
}

interface CheckoutState {
  // Current step
  currentStep: number;
  steps: CheckoutStep[];
  
  // Shipping information
  selectedAddress: Address | null;
  isEditingAddress: boolean;
  
  // Payment information
  selectedPaymentMethod: FrontendPaymentMethod | null;
  
  // Order information
  orderNotes: string;
  agreeToTerms: boolean;
  subscribeToNewsletter: boolean;
  
  // Loading states
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  
  // Order result
  createdOrder: Order | null;

  // Actions
  setCurrentStep: (step: number) => void;
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  completeStep: (stepIndex: number) => void;
  
  // Address actions
  selectAddress: (address: Address) => void;
  setEditingAddress: (editing: boolean) => void;
  
  // Payment actions
  selectPaymentMethod: (method: FrontendPaymentMethod) => void;
  
  // Order actions
  setOrderNotes: (notes: string) => void;
  setAgreeToTerms: (agree: boolean) => void;
  setSubscribeToNewsletter: (subscribe: boolean) => void;
  
  // Submit order
  submitOrder: () => Promise<void>;
  
  // Reset checkout
  resetCheckout: () => void;
  
  // Utility functions
  canProceedToNextStep: () => boolean;
  isStepCompleted: (stepIndex: number) => boolean;
  isStepActive: (stepIndex: number) => boolean;
}

const initialSteps: CheckoutStep[] = [
  { id: 'shipping', title: 'Shipping Address', isCompleted: false, isActive: true },
  { id: 'payment', title: 'Payment Method', isCompleted: false, isActive: false },
  { id: 'review', title: 'Review Order', isCompleted: false, isActive: false },
  { id: 'confirmation', title: 'Confirmation', isCompleted: false, isActive: false },
];

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentStep: 0,
      steps: initialSteps,
      selectedAddress: null,
      isEditingAddress: false,
      selectedPaymentMethod: null,
      orderNotes: '',
      agreeToTerms: false,
      subscribeToNewsletter: false,
      isLoading: false,
      isSubmitting: false,
      error: null,
      createdOrder: null,

      // Step navigation
      setCurrentStep: (step: number) => {
        const { steps } = get();
        if (step >= 0 && step < steps.length) {
          set((state) => ({
            currentStep: step,
            steps: state.steps.map((s, index) => ({
              ...s,
              isActive: index === step,
            })),
          }));
        }
      },

      goToNextStep: () => {
        const { currentStep, canProceedToNextStep, completeStep } = get();
        if (canProceedToNextStep()) {
          completeStep(currentStep);
          set((state) => ({
            currentStep: Math.min(state.currentStep + 1, state.steps.length - 1),
          }));
          get().setCurrentStep(get().currentStep);
        }
      },

      goToPreviousStep: () => {
        set((state) => ({
          currentStep: Math.max(state.currentStep - 1, 0),
        }));
        get().setCurrentStep(get().currentStep);
      },

      completeStep: (stepIndex: number) => {
        set((state) => ({
          steps: state.steps.map((step, index) =>
            index === stepIndex ? { ...step, isCompleted: true } : step
          ),
        }));
      },

      // Address management
      selectAddress: (address: Address) => {
        set({ selectedAddress: address, isEditingAddress: false });
      },

      setEditingAddress: (editing: boolean) => {
        set({ isEditingAddress: editing });
      },

      // Payment management
      selectPaymentMethod: (method: FrontendPaymentMethod) => {
        set({ selectedPaymentMethod: method });
      },

      // Order information
      setOrderNotes: (notes: string) => {
        set({ orderNotes: notes });
      },

      setAgreeToTerms: (agree: boolean) => {
        set({ agreeToTerms: agree });
      },

      setSubscribeToNewsletter: (subscribe: boolean) => {
        set({ subscribeToNewsletter: subscribe });
      },

      // Submit order
      submitOrder: async () => {
        try {
          set({ isSubmitting: true, error: null });
          
          const state = get();
          
          // Validate required fields
          if (!state.selectedAddress) {
            throw new Error('Please select a shipping address');
          }
          
          if (!state.selectedPaymentMethod) {
            throw new Error('Please select a payment method');
          }
          
          if (!state.agreeToTerms) {
            throw new Error('Please agree to the terms and conditions');
          }

          // TODO: Submit to API
          // const orderRequest: CreateOrderRequest = {
          //   shippingAddress: {
          //     fullName: state.selectedAddress.fullName,
          //     streetAddress: state.selectedAddress.streetAddress,
          //     city: state.selectedAddress.city,
          //     state: state.selectedAddress.state,
          //     zipCode: state.selectedAddress.zipCode,
          //     country: state.selectedAddress.country,
          //     phone: state.selectedAddress.phone,
          //   },
          //   paymentMethod: state.selectedPaymentMethod,
          //   notes: state.orderNotes,
          //   subscribeToNewsletter: state.subscribeToNewsletter,
          // };
          // const order = await orderAPI.createOrder(orderRequest);
          
          // Convert frontend payment method to backend type
          const backendPaymentMethod = state.selectedPaymentMethod.type === 'card' || 
                                     state.selectedPaymentMethod.type === 'paypal' || 
                                     state.selectedPaymentMethod.type === 'apple_pay' || 
                                     state.selectedPaymentMethod.type === 'google_pay' || 
                                     state.selectedPaymentMethod.type === 'bank_transfer' 
                                     ? 'razorpay' 
                                     : 'cod';

          // Mock successful order creation
          const mockOrder: Order = {
            _id: `order_${Date.now()}`,
            user: 'user_123',
            items: [],
            totalItems: 0,
            subtotal: 0,
            tax: 0,
            shipping: 0,
            discount: 0,
            totalAmount: 0,
            currency: 'USD',
            status: 'pending',
            paymentStatus: 'pending',
            shippingAddress: {
              fullName: state.selectedAddress.fullName,
              phoneNumber: state.selectedAddress.phoneNumber,
              addressLine1: state.selectedAddress.addressLine1,
              addressLine2: state.selectedAddress.addressLine2,
              city: state.selectedAddress.city,
              state: state.selectedAddress.state,
              postalCode: state.selectedAddress.postalCode,
              country: state.selectedAddress.country,
              isDefault: state.selectedAddress.isDefault,
            },
            paymentMethod: backendPaymentMethod,
            orderNumber: `ORD-${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

          set({ 
            createdOrder: mockOrder,
            isSubmitting: false,
            currentStep: 3, // Move to confirmation step
          });
          
          get().setCurrentStep(3);
          toast.success('Order placed successfully!');
          
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to place order';
          set({ error: errorMessage, isSubmitting: false });
          toast.error(errorMessage);
        }
      },

      // Reset checkout
      resetCheckout: () => {
        set({
          currentStep: 0,
          steps: initialSteps,
          selectedAddress: null,
          isEditingAddress: false,
          selectedPaymentMethod: null,
          orderNotes: '',
          agreeToTerms: false,
          subscribeToNewsletter: false,
          isLoading: false,
          isSubmitting: false,
          error: null,
          createdOrder: null,
        });
      },

      // Utility functions
      canProceedToNextStep: () => {
        const { currentStep, selectedAddress, selectedPaymentMethod, agreeToTerms } = get();
        
        switch (currentStep) {
          case 0: // Shipping step
            return !!selectedAddress;
          case 1: // Payment step
            return !!selectedPaymentMethod;
          case 2: // Review step
            return agreeToTerms;
          default:
            return false;
        }
      },

      isStepCompleted: (stepIndex: number) => {
        const { steps } = get();
        return steps[stepIndex]?.isCompleted || false;
      },

      isStepActive: (stepIndex: number) => {
        const { currentStep } = get();
        return currentStep === stepIndex;
      },
    }),
    {
      name: 'checkout-storage',
      partialize: (state) => ({
        selectedAddress: state.selectedAddress,
        selectedPaymentMethod: state.selectedPaymentMethod,
        orderNotes: state.orderNotes,
        subscribeToNewsletter: state.subscribeToNewsletter,
      }),
    }
  )
);