import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  Save,
  Upload,
  X,
  Plus,
  Image as ImageIcon,
  Package,
  DollarSign,
  Tag
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

// Form validation schema
const productSchema = z.object({
  name: z.string().min(1, 'Product name is required').max(200, 'Name too long'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Invalid slug format'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  shortDescription: z.string().max(500, 'Short description too long'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  originalPrice: z.number().optional(),
  categoryId: z.string().min(1, 'Category is required'),
  brand: z.string().min(1, 'Brand is required'),
  sku: z.string().min(1, 'SKU is required'),
  stock: z.number().min(0, 'Stock cannot be negative'),
  lowStockThreshold: z.number().min(0, 'Threshold cannot be negative'),
  weight: z.number().min(0, 'Weight cannot be negative'),
  status: z.enum(['active', 'inactive', 'out-of-stock', 'discontinued']),
  featured: z.boolean(),
  tags: z.array(z.string()).min(1, 'At least one tag is required')
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProductFormData) => void;
  initialData?: Partial<ProductFormData>;
  mode: 'create' | 'edit';
}

const ProductForm: React.FC<ProductFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  mode
}) => {
  const [images, setImages] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [currentTags, setCurrentTags] = useState<string[]>(initialData?.tags || []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
    reset
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      slug: '',
      description: '',
      shortDescription: '',
      price: 0,
      originalPrice: undefined,
      categoryId: '',
      brand: '',
      sku: '',
      stock: 0,
      lowStockThreshold: 10,
      weight: 0,
      status: 'active',
      featured: false,
      tags: [],
      ...initialData
    }
  });

  const watchName = watch('name');

  // Auto-generate slug from name
  React.useEffect(() => {
    if (watchName && mode === 'create') {
      const slug = watchName
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim();
      setValue('slug', slug);
    }
  }, [watchName, setValue, mode]);

  const categories = [
    { value: '1', label: 'Audio & Headphones' },
    { value: '2', label: 'Smart Watches' },
    { value: '3', label: 'Gaming Accessories' },
    { value: '4', label: 'Mobile Accessories' }
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'out-of-stock', label: 'Out of Stock' },
    { value: 'discontinued', label: 'Discontinued' }
  ];

  const handleAddTag = () => {
    if (newTag.trim() && !currentTags.includes(newTag.trim())) {
      const updatedTags = [...currentTags, newTag.trim()];
      setCurrentTags(updatedTags);
      setValue('tags', updatedTags);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const updatedTags = currentTags.filter(tag => tag !== tagToRemove);
    setCurrentTags(updatedTags);
    setValue('tags', updatedTags);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImageUrls = Array.from(files).map(file => URL.createObjectURL(file));
      setImages(prev => [...prev, ...newImageUrls]);
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const onFormSubmit = (data: ProductFormData) => {
    onSubmit({ ...data, tags: currentTags });
    reset();
    setCurrentTags([]);
    setImages([]);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'create' ? 'Add New Product' : 'Edit Product'}
      size="xl"
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Basic Information */}
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <Package className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Product Name"
                {...register('name')}
                error={errors.name?.message}
                placeholder="Enter product name"
              />
            </div>
            
            <div>
              <Input
                label="URL Slug"
                {...register('slug')}
                error={errors.slug?.message}
                placeholder="product-url-slug"
              />
            </div>

            <div className="md:col-span-2">
              <Textarea
                label="Description"
                {...register('description')}
                error={errors.description?.message}
                placeholder="Enter detailed product description"
                rows={4}
              />
            </div>

            <div className="md:col-span-2">
              <Textarea
                label="Short Description"
                {...register('shortDescription')}
                error={errors.shortDescription?.message}
                placeholder="Enter short description for listings"
                rows={2}
              />
            </div>
          </div>
        </Card>

        {/* Pricing & Inventory */}
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <DollarSign className="h-5 w-5 text-green-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Pricing & Inventory</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Input
                label="Price"
                type="number"
                step="0.01"
                {...register('price', { valueAsNumber: true })}
                error={errors.price?.message}
                placeholder="0.00"
              />
            </div>

            <div>
              <Input
                label="Original Price (Optional)"
                type="number"
                step="0.01"
                {...register('originalPrice', { valueAsNumber: true })}
                error={errors.originalPrice?.message}
                placeholder="0.00"
              />
            </div>

            <div>
              <Input
                label="Stock Quantity"
                type="number"
                {...register('stock', { valueAsNumber: true })}
                error={errors.stock?.message}
                placeholder="0"
              />
            </div>

            <div>
              <Input
                label="Low Stock Threshold"
                type="number"
                {...register('lowStockThreshold', { valueAsNumber: true })}
                error={errors.lowStockThreshold?.message}
                placeholder="10"
              />
            </div>

            <div>
              <Input
                label="Weight (kg)"
                type="number"
                step="0.01"
                {...register('weight', { valueAsNumber: true })}
                error={errors.weight?.message}
                placeholder="0.00"
              />
            </div>

            <div>
              <Select
                label="Status"
                {...register('status')}
                error={errors.status?.message}
                options={statusOptions}
              />
            </div>
          </div>
        </Card>

        {/* Product Details */}
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <Tag className="h-5 w-5 text-purple-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Product Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Select
                label="Category"
                {...register('categoryId')}
                error={errors.categoryId?.message}
                options={categories}
                placeholder="Select category"
              />
            </div>

            <div>
              <Input
                label="Brand"
                {...register('brand')}
                error={errors.brand?.message}
                placeholder="Enter brand name"
              />
            </div>

            <div>
              <Input
                label="SKU"
                {...register('sku')}
                error={errors.sku?.message}
                placeholder="Enter SKU"
              />
            </div>

            <div className="flex items-center">
              <Checkbox
                label="Featured Product"
                {...register('featured')}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tags
            </label>
            <div className="flex items-center space-x-2 mb-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add a tag"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
              />
              <Button type="button" variant="outline" onClick={handleAddTag}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentTags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="flex items-center">
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-2 text-gray-500 hover:text-gray-700"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            {errors.tags && (
              <p className="text-sm text-red-600 mt-1">{errors.tags.message}</p>
            )}
          </div>
        </Card>

        {/* Images */}
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <ImageIcon className="h-5 w-5 text-indigo-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Product Images</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-center w-full">
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-8 h-8 mb-4 text-gray-500" />
                  <p className="mb-2 text-sm text-gray-500">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PNG, JPG or GIF (MAX. 800x400px)</p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                />
              </label>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Form Actions */}
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <Save className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create Product' : 'Update Product'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export { ProductForm };