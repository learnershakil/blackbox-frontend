import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft } from 'lucide-react';
import { useAddressStore } from '@/stores/addressStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Checkbox } from '@/components/ui/Checkbox';
import type { CreateAddressRequest, UpdateAddressRequest } from '@/types';

// Address form validation schema
const addressSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 characters'),
  addressLine1: z.string().min(5, 'Address line 1 must be at least 5 characters'),
  addressLine2: z.string().optional(),
  city: z.string().min(2, 'City must be at least 2 characters'),
  state: z.string().min(2, 'State must be at least 2 characters'),
  postalCode: z.string().min(5, 'Postal code must be at least 5 characters'),
  country: z.string().min(2, 'Country must be at least 2 characters'),
  isDefault: z.boolean().optional(),
});

type AddressFormData = z.infer<typeof addressSchema>;

const AddressForm: React.FC = () => {
  const {
    isEditingAddress,
    editingAddressId,
    addresses,
    addAddress,
    updateAddress,
    cancelAddressForm,
    isLoading,
  } = useAddressStore();

  const isEditing = isEditingAddress && editingAddressId;
  const editingAddress = isEditing ? addresses.find(addr => addr._id === editingAddressId) : null;

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    reset,
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: isEditing && editingAddress ? {
      fullName: editingAddress.fullName,
      phoneNumber: editingAddress.phoneNumber,
      addressLine1: editingAddress.addressLine1,
      addressLine2: editingAddress.addressLine2 || '',
      city: editingAddress.city,
      state: editingAddress.state,
      postalCode: editingAddress.postalCode,
      country: editingAddress.country,
      isDefault: editingAddress.isDefault,
    } : {
      fullName: '',
      phoneNumber: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
      isDefault: false,
    },
  });

  const onSubmit = async (data: AddressFormData) => {
    try {
      if (isEditing && editingAddressId) {
        const updateData: UpdateAddressRequest = {
          ...data,
          addressLine2: data.addressLine2 || undefined,
        };
        await updateAddress(editingAddressId, updateData);
      } else {
        const createData: CreateAddressRequest = {
          ...data,
          addressLine2: data.addressLine2 || undefined,
          isDefault: data.isDefault || false,
        };
        await addAddress(createData);
      }
      reset();
    } catch (error) {
      console.error('Address form error:', error);
    }
  };

  const handleCancel = () => {
    reset();
    cancelAddressForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={handleCancel}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            {isEditing ? 'Edit Address' : 'Add New Address'}
          </h2>
          <p className="text-gray-600 mt-1">
            {isEditing ? 'Update your address details' : 'Add a new shipping address'}
          </p>
        </div>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <Input
                id="fullName"
                {...register('fullName')}
                placeholder="Enter full name"
                error={errors.fullName?.message}
              />
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <Input
                id="phoneNumber"
                {...register('phoneNumber')}
                placeholder="Enter phone number"
                error={errors.phoneNumber?.message}
              />
            </div>
          </div>

          {/* Address Line 1 */}
          <div>
            <label htmlFor="addressLine1" className="block text-sm font-medium text-gray-700 mb-2">
              Address Line 1 *
            </label>
            <Input
              id="addressLine1"
              {...register('addressLine1')}
              placeholder="Street address, P.O. box, company name, c/o"
              error={errors.addressLine1?.message}
            />
          </div>

          {/* Address Line 2 */}
          <div>
            <label htmlFor="addressLine2" className="block text-sm font-medium text-gray-700 mb-2">
              Address Line 2 (Optional)
            </label>
            <Input
              id="addressLine2"
              {...register('addressLine2')}
              placeholder="Apartment, suite, unit, building, floor, etc."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* City */}
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                City *
              </label>
              <Input
                id="city"
                {...register('city')}
                placeholder="Enter city"
                error={errors.city?.message}
              />
            </div>

            {/* State */}
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                State *
              </label>
              <Input
                id="state"
                {...register('state')}
                placeholder="Enter state"
                error={errors.state?.message}
              />
            </div>

            {/* Postal Code */}
            <div>
              <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-2">
                Postal Code *
              </label>
              <Input
                id="postalCode"
                {...register('postalCode')}
                placeholder="Enter postal code"
                error={errors.postalCode?.message}
              />
            </div>
          </div>

          {/* Country */}
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
              Country *
            </label>
            <select
              id="country"
              {...register('country')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
            >
              <option value="India">India</option>
              <option value="Canada">Canada</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Australia">Australia</option>
              <option value="Germany">Germany</option>
              <option value="France">France</option>
              <option value="Other">Other</option>
            </select>
            {errors.country && (
              <p className="mt-1 text-sm text-red-600">{errors.country.message}</p>
            )}
          </div>

          {/* Default Address Checkbox */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="isDefault"
              {...register('isDefault')}
              checked={watch('isDefault')}
            />
            <label htmlFor="isDefault" className="text-sm text-gray-700">
              Set as default address
            </label>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isValid || isLoading}
              className="flex-1"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                  {isEditing ? 'Updating...' : 'Adding...'}
                </div>
              ) : (
                isEditing ? 'Update Address' : 'Add Address'
              )}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export { AddressForm };