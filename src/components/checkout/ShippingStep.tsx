import React, { useEffect } from 'react';
import { Plus, MapPin, Edit2, Trash2, Star } from 'lucide-react';
import { useCheckoutStore } from '@/stores/checkoutStore';
import { useAddressStore } from '@/stores/addressStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AddressForm } from '@/components/checkout/AddressForm';
import type { Address } from '@/types';

const ShippingStep: React.FC = () => {
  const { selectedAddress, selectAddress } = useCheckoutStore();
  const { 
    addresses, 
    isLoading,
    isAddingAddress,
    isEditingAddress,
    fetchAddresses,
    startAddingAddress,
    startEditingAddress,
    deleteAddress,
    setDefaultAddress
  } = useAddressStore();

  useEffect(() => {
    if (addresses.length === 0) {
      fetchAddresses();
    }
  }, [addresses.length, fetchAddresses]);

  const handleSelectAddress = (address: Address) => {
    selectAddress(address);
  };

  const handleDeleteAddress = async (id: string) => {
    if (confirm('Are you sure you want to delete this address?')) {
      await deleteAddress(id);
    }
  };

  const handleSetDefault = async (id: string) => {
    await setDefaultAddress(id);
  };

  if (isAddingAddress || isEditingAddress) {
    return <AddressForm />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Shipping Address</h2>
          <p className="text-gray-600 mt-1">Choose where you'd like your order delivered</p>
        </div>
        <Button
          variant="outline"
          onClick={startAddingAddress}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Address
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <Card key={i} className="p-4 animate-pulse">
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            </Card>
          ))}
        </div>
      ) : addresses.length === 0 ? (
        <Card className="p-8 text-center">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No addresses found</h3>
          <p className="text-gray-600 mb-4">Add your first shipping address to continue</p>
          <Button onClick={startAddingAddress} className="flex items-center gap-2 mx-auto">
            <Plus className="h-4 w-4" />
            Add Address
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <Card
              key={address._id}
              className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedAddress?._id === address._id
                  ? 'ring-2 ring-blue-500 border-blue-500'
                  : 'hover:border-gray-300'
              }`}
              onClick={() => handleSelectAddress(address)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                  <span className="font-medium text-gray-900">{address.fullName}</span>
                  {address.isDefault && (
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                      <Star className="h-3 w-3" />
                      Default
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      startEditingAddress(address._id);
                    }}
                    className="p-1 text-gray-400 hover:text-gray-600"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteAddress(address._id);
                    }}
                    className="p-1 text-gray-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="text-sm text-gray-600 space-y-1">
                <p>{address.addressLine1}</p>
                {address.addressLine2 && <p>{address.addressLine2}</p>}
                <p>{address.city}, {address.state} {address.postalCode}</p>
                <p>{address.country}</p>
                <p className="text-gray-500 mt-2">{address.phoneNumber}</p>
              </div>

              {!address.isDefault && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSetDefault(address._id);
                    }}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    Set as default
                  </button>
                </div>
              )}

              {selectedAddress?._id === address._id && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Selected for delivery
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {selectedAddress && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 text-green-700">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="font-medium">Delivery Address Selected</span>
          </div>
          <p className="text-green-600 text-sm mt-1">
            Your order will be delivered to {selectedAddress.fullName} at {selectedAddress.addressLine1}
          </p>
        </div>
      )}
    </div>
  );
};

export { ShippingStep };