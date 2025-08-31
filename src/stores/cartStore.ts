import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'react-hot-toast';
import type { CartItem, Cart, AddToCartRequest, UpdateCartItemRequest } from '@/types';

interface CartState {
  // Cart state
  cart: Cart | null;
  isLoading: boolean;
  error: string | null;
  
  // Cart items
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  
  // Applied coupon
  appliedCoupon: string | null;
  discount: number;

  // Actions
  addItem: (item: AddToCartRequest, price: number) => Promise<void>;
  updateItem: (productId: string, updates: UpdateCartItemRequest) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  applyCoupon: (couponCode: string) => Promise<void>;
  removeCoupon: () => Promise<void>;
  moveToWishlist: (productId: string) => Promise<void>;
  saveForLater: (productId: string) => Promise<void>;
  
  // Utility functions
  getItemQuantity: (productId: string) => number;
  isInCart: (productId: string) => boolean;
  calculateTotals: () => void;
  
  // API integration placeholders
  loadCart: () => Promise<void>;
  syncCart: () => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Initial state
      cart: null,
      isLoading: false,
      error: null,
      items: [],
      totalItems: 0,
      subtotal: 0,
      tax: 0,
      shipping: 0,
      total: 0,
      appliedCoupon: null,
      discount: 0,

      // Add item to cart
      addItem: async (item: AddToCartRequest, price: number) => {
        try {
          set({ isLoading: true, error: null });
          
          const { items } = get();
          const existingItemIndex = items.findIndex(
            cartItem => cartItem.product === item.productId
          );

          let updatedItems: CartItem[];
          
          if (existingItemIndex >= 0) {
            // Update existing item quantity
            updatedItems = items.map((cartItem, index) => 
              index === existingItemIndex 
                ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                : cartItem
            );
          } else {
            // Add new item
            const newItem: CartItem = {
              product: item.productId,
              quantity: item.quantity,
              price: price,
              variant: item.variantId,
              selectedVariants: item.selectedVariants,
            };
            updatedItems = [...items, newItem];
          }

          set({ items: updatedItems, isLoading: false });
          get().calculateTotals();
          
          toast.success('Item added to cart');
          
          // TODO: Sync with API
          // await cartAPI.addItem(item);
        } catch (error) {
          set({ error: 'Failed to add item to cart', isLoading: false });
          toast.error('Failed to add item to cart');
        }
      },

      // Update item quantity
      updateItem: async (productId: string, updates: UpdateCartItemRequest) => {
        try {
          set({ isLoading: true, error: null });
          
          const { items } = get();
          const updatedItems = items.map(item =>
            item.product === productId
              ? { 
                  ...item, 
                  quantity: updates.quantity
                }
              : item
          );

          set({ items: updatedItems, isLoading: false });
          get().calculateTotals();
          
          // TODO: Sync with API
          // await cartAPI.updateItem(productId, updates);
        } catch (error) {
          set({ error: 'Failed to update item', isLoading: false });
          toast.error('Failed to update item');
        }
      },

      // Remove item from cart
      removeItem: async (productId: string) => {
        try {
          set({ isLoading: true, error: null });
          
          const { items } = get();
          const updatedItems = items.filter(item => item.product !== productId);

          set({ items: updatedItems, isLoading: false });
          get().calculateTotals();
          
          toast.success('Item removed from cart');
          
          // TODO: Sync with API
          // await cartAPI.removeItem(productId);
        } catch (error) {
          set({ error: 'Failed to remove item', isLoading: false });
          toast.error('Failed to remove item');
        }
      },

      // Clear entire cart
      clearCart: async () => {
        try {
          set({ 
            isLoading: true, 
            error: null, 
            items: [], 
            appliedCoupon: null, 
            discount: 0 
          });
          get().calculateTotals();
          set({ isLoading: false });
          
          toast.success('Cart cleared');
          
          // TODO: Sync with API
          // await cartAPI.clearCart();
        } catch (error) {
          set({ error: 'Failed to clear cart', isLoading: false });
          toast.error('Failed to clear cart');
        }
      },

      // Apply coupon code
      applyCoupon: async (couponCode: string) => {
        try {
          set({ isLoading: true, error: null });
          
          // Mock coupon validation
          const mockDiscount = couponCode === 'SAVE10' ? 10 : 
                              couponCode === 'SAVE20' ? 20 : 0;
          
          if (mockDiscount > 0) {
            set({ 
              appliedCoupon: couponCode, 
              discount: mockDiscount,
              isLoading: false 
            });
            get().calculateTotals();
            toast.success(`Coupon applied! ${mockDiscount}% discount`);
          } else {
            set({ isLoading: false });
            toast.error('Invalid coupon code');
          }
          
          // TODO: Validate with API
          // const result = await cartAPI.applyCoupon(couponCode);
        } catch (error) {
          set({ error: 'Failed to apply coupon', isLoading: false });
          toast.error('Failed to apply coupon');
        }
      },

      // Remove coupon
      removeCoupon: async () => {
        try {
          set({ appliedCoupon: null, discount: 0 });
          get().calculateTotals();
          toast.success('Coupon removed');
          
          // TODO: Sync with API
          // await cartAPI.removeCoupon();
        } catch (error) {
          toast.error('Failed to remove coupon');
        }
      },

      // Move item to wishlist
      moveToWishlist: async (productId: string) => {
        try {
          const { items } = get();
          const item = items.find(item => item.product === productId);
          
          if (item) {
            // Add to wishlist (using wishlist store)
            // TODO: Integrate with wishlist store
            // useWishlistStore.getState().addItem(item.product);
            
            // Remove from cart
            await get().removeItem(productId);
            toast.success('Item moved to wishlist');
          }
        } catch (error) {
          toast.error('Failed to move item to wishlist');
        }
      },

      // Save item for later
      saveForLater: async (_productId: string) => {
        try {
          // Implementation depends on business logic
          // Could move to a separate "saved for later" list
          toast.success('Item saved for later');
        } catch (error) {
          toast.error('Failed to save item');
        }
      },

      // Get quantity of specific product in cart
      getItemQuantity: (productId: string) => {
        const { items } = get();
        const item = items.find(item => item.product === productId);
        return item?.quantity || 0;
      },

      // Check if product is in cart
      isInCart: (productId: string) => {
        const { items } = get();
        return items.some(item => item.product === productId);
      },

      // Calculate cart totals
      calculateTotals: () => {
        const { items, discount } = get();
        
        const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
        
        // Calculate tax (10% for example)
        const tax = subtotal * 0.1;
        
        // Calculate shipping (free over $50, otherwise $5)
        const shipping = subtotal > 50 ? 0 : 5;
        
        // Apply discount
        const discountAmount = (subtotal * discount) / 100;
        const total = subtotal + tax + shipping - discountAmount;

        set({
          subtotal,
          totalItems,
          tax,
          shipping,
          total: Math.max(0, total), // Ensure total is never negative
        });
      },

      // Load cart from API
      loadCart: async () => {
        try {
          set({ isLoading: true, error: null });
          
          // TODO: Load from API
          // const cart = await cartAPI.getCart();
          // set({ cart, items: cart.items });
          
          get().calculateTotals();
          set({ isLoading: false });
        } catch (error) {
          set({ error: 'Failed to load cart', isLoading: false });
        }
      },

      // Sync cart with API
      syncCart: async () => {
        try {
          // TODO: Sync with API
          // const { items } = get();
          // await cartAPI.syncCart({ items });
        } catch (error) {
          console.error('Failed to sync cart:', error);
        }
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({
        items: state.items,
        appliedCoupon: state.appliedCoupon,
        discount: state.discount,
      }),
    }
  )
);