import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'react-hot-toast';
import type { Address, CreateAddressRequest, UpdateAddressRequest } from '@/types';

interface AddressState {
  // Address list
  addresses: Address[];
  isLoading: boolean;
  error: string | null;
  
  // Address form state
  isAddingAddress: boolean;
  isEditingAddress: boolean;
  editingAddressId: string | null;
  
  // Actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Address CRUD operations
  fetchAddresses: () => Promise<void>;
  addAddress: (address: CreateAddressRequest) => Promise<void>;
  updateAddress: (id: string, address: UpdateAddressRequest) => Promise<void>;
  deleteAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  
  // Form state management
  startAddingAddress: () => void;
  startEditingAddress: (id: string) => void;
  cancelAddressForm: () => void;
  
  // Utility functions
  getDefaultAddress: () => Address | null;
  getAddressById: (id: string) => Address | null;
}

// Mock addresses for development
const mockAddresses: Address[] = [
  {
    _id: 'addr_1',
    fullName: 'John Doe',
    phoneNumber: '+1 (555) 123-4567',
    addressLine1: '123 Main Street',
    addressLine2: 'Apt 4B',
    city: 'New York',
    state: 'NY',
    postalCode: '10001',
    country: 'India',
    isDefault: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    _id: 'addr_2',
    fullName: 'John Doe',
    phoneNumber: '+1 (555) 987-6543',
    addressLine1: '456 Oak Avenue',
    city: 'Brooklyn',
    state: 'NY',
    postalCode: '11201',
    country: 'India',
    isDefault: false,
    createdAt: '2024-01-20T14:30:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
  },
];

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      // Initial state
      addresses: [],
      isLoading: false,
      error: null,
      isAddingAddress: false,
      isEditingAddress: false,
      editingAddressId: null,

      // Basic state management
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setError: (error: string | null) => {
        set({ error });
      },

      // Fetch addresses
      fetchAddresses: async () => {
        try {
          set({ isLoading: true, error: null });
          
          // TODO: Replace with actual API call
          // const addresses = await addressAPI.getUserAddresses();
          
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 500));
          
          set({ 
            addresses: mockAddresses,
            isLoading: false 
          });
          
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to fetch addresses';
          set({ error: errorMessage, isLoading: false });
          toast.error(errorMessage);
        }
      },

      // Add new address
      addAddress: async (addressData: CreateAddressRequest) => {
        try {
          set({ isLoading: true, error: null });
          
          // TODO: Replace with actual API call
          // const newAddress = await addressAPI.createAddress(addressData);
          
          // Mock new address creation
          const newAddress: Address = {
            _id: `addr_${Date.now()}`,
            ...addressData,
            isDefault: addressData.isDefault || false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          
          // If this is the first address or marked as default, update other addresses
          const { addresses } = get();
          let updatedAddresses = [...addresses];
          
          if (newAddress.isDefault || addresses.length === 0) {
            updatedAddresses = addresses.map(addr => ({
              ...addr,
              isDefault: false
            }));
            newAddress.isDefault = true;
          }
          
          set({ 
            addresses: [...updatedAddresses, newAddress],
            isLoading: false,
            isAddingAddress: false
          });
          
          toast.success('Address added successfully');
          
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to add address';
          set({ error: errorMessage, isLoading: false });
          toast.error(errorMessage);
        }
      },

      // Update existing address
      updateAddress: async (id: string, addressData: UpdateAddressRequest) => {
        try {
          set({ isLoading: true, error: null });
          
          // TODO: Replace with actual API call
          // const updatedAddress = await addressAPI.updateAddress(id, addressData);
          
          const { addresses } = get();
          let updatedAddresses = addresses.map(addr => 
            addr._id === id 
              ? { ...addr, ...addressData, updatedAt: new Date().toISOString() }
              : addr
          );
          
          // If this address is being set as default, unset others
          if (addressData.isDefault) {
            updatedAddresses = updatedAddresses.map(addr => ({
              ...addr,
              isDefault: addr._id === id
            }));
          }
          
          set({ 
            addresses: updatedAddresses,
            isLoading: false,
            isEditingAddress: false,
            editingAddressId: null
          });
          
          toast.success('Address updated successfully');
          
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to update address';
          set({ error: errorMessage, isLoading: false });
          toast.error(errorMessage);
        }
      },

      // Delete address
      deleteAddress: async (id: string) => {
        try {
          set({ isLoading: true, error: null });
          
          // TODO: Replace with actual API call
          // await addressAPI.deleteAddress(id);
          
          const { addresses } = get();
          const addressToDelete = addresses.find(addr => addr._id === id);
          let updatedAddresses = addresses.filter(addr => addr._id !== id);
          
          // If the deleted address was default, set the first remaining address as default
          if (addressToDelete?.isDefault && updatedAddresses.length > 0) {
            updatedAddresses[0].isDefault = true;
          }
          
          set({ 
            addresses: updatedAddresses,
            isLoading: false
          });
          
          toast.success('Address deleted successfully');
          
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to delete address';
          set({ error: errorMessage, isLoading: false });
          toast.error(errorMessage);
        }
      },

      // Set default address
      setDefaultAddress: async (id: string) => {
        try {
          set({ isLoading: true, error: null });
          
          // TODO: Replace with actual API call
          // await addressAPI.setDefaultAddress(id);
          
          const { addresses } = get();
          const updatedAddresses = addresses.map(addr => ({
            ...addr,
            isDefault: addr._id === id,
            updatedAt: new Date().toISOString()
          }));
          
          set({ 
            addresses: updatedAddresses,
            isLoading: false
          });
          
          toast.success('Default address updated');
          
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to update default address';
          set({ error: errorMessage, isLoading: false });
          toast.error(errorMessage);
        }
      },

      // Form state management
      startAddingAddress: () => {
        set({ 
          isAddingAddress: true,
          isEditingAddress: false,
          editingAddressId: null 
        });
      },

      startEditingAddress: (id: string) => {
        set({ 
          isEditingAddress: true,
          editingAddressId: id,
          isAddingAddress: false 
        });
      },

      cancelAddressForm: () => {
        set({ 
          isAddingAddress: false,
          isEditingAddress: false,
          editingAddressId: null 
        });
      },

      // Utility functions
      getDefaultAddress: () => {
        const { addresses } = get();
        return addresses.find(addr => addr.isDefault) || null;
      },

      getAddressById: (id: string) => {
        const { addresses } = get();
        return addresses.find(addr => addr._id === id) || null;
      },
    }),
    {
      name: 'address-storage',
      partialize: (state) => ({
        addresses: state.addresses,
      }),
    }
  )
);