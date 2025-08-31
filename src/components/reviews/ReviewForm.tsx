import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { X, Upload, Star } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  Button,
  Input,
  Textarea,
  RatingInput,
  LoadingSpinner,
  Badge
} from '@/components/ui';
import { cn } from '@/utils';
import type { CreateReviewRequest } from '@/types';

// Review form schema
const reviewSchema = z.object({
  rating: z.number().min(1, 'Please select a rating').max(5, 'Rating must be between 1 and 5'),
  title: z.string().min(3, 'Title must be at least 3 characters').max(100, 'Title must be less than 100 characters'),
  comment: z.string().min(10, 'Review must be at least 10 characters').max(1000, 'Review must be less than 1000 characters'),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  productId: string;
  productName: string;
  onSubmit: (data: CreateReviewRequest) => Promise<void>;
  onCancel?: () => void;
  initialData?: Partial<ReviewFormData>;
  isEditing?: boolean;
  className?: string;
}

export const ReviewForm = ({
  productId,
  productName,
  onSubmit,
  onCancel,
  initialData,
  isEditing = false,
  className,
}: ReviewFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreview, setImagePreview] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: initialData?.rating || 0,
      title: initialData?.title || '',
      comment: initialData?.comment || '',
    },
  });

  const rating = watch('rating');
  const comment = watch('comment');

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const maxImages = 5;
    
    if (selectedImages.length + files.length > maxImages) {
      alert(`You can only upload up to ${maxImages} images.`);
      return;
    }

    setSelectedImages(prev => [...prev, ...files]);

    // Create preview URLs
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(prev => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setImagePreview(prev => prev.filter((_, i) => i !== index));
  };

  const onFormSubmit = async (data: ReviewFormData) => {
    setIsSubmitting(true);
    try {
      // Upload images if any
      const imageUrls: string[] = [];
      if (selectedImages.length > 0) {
        // Mock image upload - in real app, upload to cloud storage
        for (const image of selectedImages) {
          const mockUrl = URL.createObjectURL(image);
          imageUrls.push(mockUrl);
        }
      }

      await onSubmit({
        productId,
        rating: data.rating,
        title: data.title,
        comment: data.comment,
        images: imageUrls.length > 0 ? imageUrls : undefined,
      });

      if (!isEditing) {
        reset();
        setSelectedImages([]);
        setImagePreview([]);
      }
    } catch (error) {
      console.error('Failed to submit review:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRatingDescription = (rating: number) => {
    switch (rating) {
      case 1: return 'Poor';
      case 2: return 'Fair';
      case 3: return 'Good';
      case 4: return 'Very Good';
      case 5: return 'Excellent';
      default: return '';
    }
  };

  return (
    <Card className={cn('w-full max-w-2xl', className)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {isEditing ? 'Edit Your Review' : 'Write a Review'}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              {isEditing ? 'Update your review for' : 'Share your experience with'} {productName}
            </p>
          </div>
          {onCancel && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onCancel}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <CardContent className="space-y-6">
          {/* Rating */}
          <div>
            <RatingInput
              label="Overall Rating"
              value={rating}
              onChange={(newRating) => setValue('rating', newRating)}
              size="lg"
              error={errors.rating?.message}
            />
            {rating > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <Badge variant="outline">
                  {rating} {rating === 1 ? 'star' : 'stars'}
                </Badge>
                <span className="text-sm text-gray-600">
                  {getRatingDescription(rating)}
                </span>
              </div>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Review Title
            </label>
            <Input
              {...register('title')}
              placeholder="Summarize your experience..."
              error={errors.title?.message}
            />
          </div>

          {/* Comment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Your Review
            </label>
            <Textarea
              {...register('comment')}
              placeholder="Tell others about your experience with this product..."
              rows={5}
              error={errors.comment?.message}
            />
            <div className="mt-1 text-right text-sm text-gray-500">
              {comment?.length || 0}/1000 characters
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add Photos (Optional)
            </label>
            <div className="space-y-3">
              {/* Upload Button */}
              <label className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <Upload className="h-4 w-4" />
                <span className="text-sm">Choose Photos</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </label>

              {/* Image Previews */}
              {imagePreview.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {imagePreview.map((preview, index) => (
                    <div
                      key={index}
                      className="relative aspect-square rounded-lg overflow-hidden border border-gray-200"
                    >
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-gray-500">
                Upload up to 5 photos. JPG, PNG formats supported.
              </p>
            </div>
          </div>

          {/* Guidelines */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-blue-900 mb-2">
              Review Guidelines
            </h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Be honest and helpful to other customers</li>
              <li>• Focus on the product's features and quality</li>
              <li>• Avoid personal information or inappropriate content</li>
              <li>• Reviews are moderated and may take 24-48 hours to appear</li>
            </ul>
          </div>
        </CardContent>

        <CardFooter className="flex gap-3">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          )}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 sm:flex-none"
          >
            {isSubmitting ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                {isEditing ? 'Updating...' : 'Submitting...'}
              </>
            ) : (
              <>
                <Star className="h-4 w-4 mr-2" />
                {isEditing ? 'Update Review' : 'Submit Review'}
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};