import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'react-hot-toast';
import type { Wishlist } from '@/types';

interface WishlistState {
  // Wishlist state
  wishlist: Wishlist | null;
  isLoading: boolean;
  error: string | null;
  
  // Wishlist items
  products: string[]; // Array of product IDs
  totalItems: number;

  // Actions
  addItem: (productId: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  clearWishlist: () => Promise<void>;
  moveToCart: (productId: string) => Promise<void>;
  
  // Utility functions
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  
  // API integration placeholders
  loadWishlist: () => Promise<void>;
  syncWishlist: () => Promise<void>;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      // Initial state
      wishlist: null,
      isLoading: false,
      error: null,
      products: [],
      totalItems: 0,

      // Add item to wishlist
      addItem: async (productId: string) => {
        try {
          set({ isLoading: true, error: null });
          
          const { products } = get();
          
          if (!products.includes(productId)) {
            const updatedProducts = [...products, productId];
            set({ 
              products: updatedProducts, 
              totalItems: updatedProducts.length,
              isLoading: false 
            });
            
            toast.success('Added to wishlist');
            
            // TODO: Sync with API
            // await wishlistAPI.addItem({ productId });
          } else {
            set({ isLoading: false });
            toast('Item already in wishlist');
          }
        } catch (error) {
          set({ error: 'Failed to add item to wishlist', isLoading: false });
          toast.error('Failed to add to wishlist');
        }
      },

      // Remove item from wishlist
      removeItem: async (productId: string) => {
        try {
          set({ isLoading: true, error: null });
          
          const { products } = get();
          const updatedProducts = products.filter(id => id !== productId);
          
          set({ 
            products: updatedProducts, 
            totalItems: updatedProducts.length,
            isLoading: false 
          });
          
          toast.success('Removed from wishlist');
          
          // TODO: Sync with API
          // await wishlistAPI.removeItem(productId);
        } catch (error) {
          set({ error: 'Failed to remove item from wishlist', isLoading: false });
          toast.error('Failed to remove from wishlist');
        }
      },

      // Clear entire wishlist
      clearWishlist: async () => {
        try {
          set({ 
            isLoading: true, 
            error: null, 
            products: [], 
            totalItems: 0 
          });
          set({ isLoading: false });
          
          toast.success('Wishlist cleared');
          
          // TODO: Sync with API
          // await wishlistAPI.clearWishlist();
        } catch (error) {
          set({ error: 'Failed to clear wishlist', isLoading: false });
          toast.error('Failed to clear wishlist');
        }
      },

      // Move item to cart
      moveToCart: async (productId: string) => {
        try {
          // Remove from wishlist
          await get().removeItem(productId);
          
          // Add to cart (integration with cart store)
          // TODO: Integrate with cart store
          // const cartStore = useCartStore.getState();
          // await cartStore.addItem({ productId, quantity: 1 }, defaultPrice);
          
          toast.success('Item moved to cart');
        } catch (error) {
          toast.error('Failed to move item to cart');
        }
      },

      // Check if product is in wishlist
      isInWishlist: (productId: string) => {
        const { products } = get();
        return products.includes(productId);
      },

      // Toggle wishlist status
      toggleWishlist: async (productId: string) => {
        const { isInWishlist, addItem, removeItem } = get();
        
        if (isInWishlist(productId)) {
          await removeItem(productId);
        } else {
          await addItem(productId);
        }
      },

      // Load wishlist from API
      loadWishlist: async () => {
        try {
          set({ isLoading: true, error: null });
          
          // TODO: Load from API
          // const wishlist = await wishlistAPI.getWishlist();
          // set({ 
          //   wishlist, 
          //   products: wishlist.products.map(p => typeof p === 'string' ? p : p._id),
          //   totalItems: wishlist.totalItems 
          // });
          
          set({ isLoading: false });
        } catch (error) {
          set({ error: 'Failed to load wishlist', isLoading: false });
        }
      },

      // Sync wishlist with API
      syncWishlist: async () => {
        try {
          // TODO: Sync with API
          // const { products } = get();
          // await wishlistAPI.syncWishlist({ products });
        } catch (error) {
          console.error('Failed to sync wishlist:', error);
        }
      },
    }),
    {
      name: 'wishlist-storage',
      partialize: (state) => ({
        products: state.products,
        totalItems: state.totalItems,
      }),
    }
  )
);