import { useState } from 'react';
import { ChevronDown, Filter, SortAsc, MessageSquare } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardContent,
  Button,
  Badge,
  LoadingSpinner,
  EmptyState,
  Pagination,
  SelectDropdown,
  StarRating
} from '@/components/ui';
import { ReviewCard } from './ReviewCard';
import { cn } from '@/utils';
import type { Review, ReviewFilters, ReviewStats } from '@/types';

interface ReviewListProps {
  reviews: Review[];
  stats: ReviewStats;
  loading?: boolean;
  error?: string | null;
  filters: ReviewFilters;
  totalPages?: number;
  onFiltersChange: (filters: Partial<ReviewFilters>) => void;
  onHelpful?: (reviewId: string, isHelpful: boolean) => void;
  onReport?: (reviewId: string) => void;
  onEdit?: (reviewId: string) => void;
  onDelete?: (reviewId: string) => void;
  currentUserId?: string;
  className?: string;
}

const sortOptions = [
  { key: 'newest', label: 'Most Recent', value: 'newest' },
  { key: 'oldest', label: 'Oldest First', value: 'oldest' },
  { key: 'rating_high', label: 'Highest Rating', value: 'rating_high' },
  { key: 'rating_low', label: 'Lowest Rating', value: 'rating_low' },
  { key: 'helpful', label: 'Most Helpful', value: 'helpful' },
];

const ratingFilterOptions = [
  { key: 'all', label: 'All Ratings', value: undefined },
  { key: '5', label: '5 Stars', value: 5 },
  { key: '4', label: '4 Stars', value: 4 },
  { key: '3', label: '3 Stars', value: 3 },
  { key: '2', label: '2 Stars', value: 2 },
  { key: '1', label: '1 Star', value: 1 },
];

export const ReviewList = ({
  reviews,
  stats,
  loading = false,
  error = null,
  filters,
  totalPages,
  onFiltersChange,
  onHelpful,
  onReport,
  onEdit,
  onDelete,
  currentUserId,
  className,
}: ReviewListProps) => {
  const [showFilters, setShowFilters] = useState(false);

  const handleSortChange = (option: any) => {
    onFiltersChange({ sortBy: option.value });
  };

  const handleRatingFilter = (option: any) => {
    onFiltersChange({ rating: option.value });
  };

  const handleVerifiedFilter = () => {
    onFiltersChange({ 
      isVerifiedPurchase: filters.isVerifiedPurchase ? undefined : true 
    });
  };

  const handlePageChange = (page: number) => {
    onFiltersChange({ page });
  };

  const getRatingPercentage = (rating: number) => {
    if (stats.totalReviews === 0) return 0;
    return Math.round((stats.ratingDistribution[rating as keyof typeof stats.ratingDistribution] / stats.totalReviews) * 100);
  };

  if (loading) {
    return (
      <div className={cn('flex justify-center py-8', className)}>
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className={cn('text-center py-8', className)}>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Review Statistics */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Customer Reviews
            </h3>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                {stats.totalReviews} {stats.totalReviews === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Overall Rating */}
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stats.averageRating.toFixed(1)}
              </div>
              <StarRating 
                rating={stats.averageRating} 
                size="lg" 
                showValue={false}
                showCount={false}
              />
              <p className="text-sm text-gray-600 mt-2">
                Based on {stats.totalReviews} {stats.totalReviews === 1 ? 'review' : 'reviews'}
              </p>
            </div>

            {/* Rating Breakdown */}
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-3">
                  <span className="text-sm text-gray-600 w-8">
                    {rating}★
                  </span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all"
                      style={{ width: `${getRatingPercentage(rating)}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-10 text-right">
                    {getRatingPercentage(rating)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters and Sorting */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
            <ChevronDown className={cn(
              'h-4 w-4 ml-2 transition-transform',
              showFilters && 'rotate-180'
            )} />
          </Button>

          {filters.rating && (
            <Badge variant="secondary" className="gap-1">
              {filters.rating} Star{filters.rating !== 1 ? 's' : ''}
              <button
                onClick={() => onFiltersChange({ rating: undefined })}
                className="ml-1 hover:text-red-600"
              >
                ×
              </button>
            </Badge>
          )}

          {filters.isVerifiedPurchase && (
            <Badge variant="secondary" className="gap-1">
              Verified Purchase
              <button
                onClick={() => onFiltersChange({ isVerifiedPurchase: undefined })}
                className="ml-1 hover:text-red-600"
              >
                ×
              </button>
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <SortAsc className="h-4 w-4 text-gray-400" />
          <SelectDropdown
            items={sortOptions}
            value={filters.sortBy}
            onSelect={handleSortChange}
            placeholder="Sort by..."
            buttonClassName="min-w-[140px]"
          />
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filter by Rating
                </label>
                <SelectDropdown
                  items={ratingFilterOptions}
                  value={filters.rating}
                  onSelect={handleRatingFilter}
                  placeholder="All Ratings"
                  buttonClassName="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Type
                </label>
                <Button
                  variant={filters.isVerifiedPurchase ? 'default' : 'outline'}
                  onClick={handleVerifiedFilter}
                  className="w-full justify-start"
                >
                  Verified Purchases Only
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard
              key={review._id}
              review={review}
              onHelpful={onHelpful}
              onReport={onReport}
              onEdit={onEdit}
              onDelete={onDelete}
              isOwnReview={currentUserId === (typeof review.user === 'object' ? review.user._id : review.user)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Reviews Yet"
          description="Be the first to share your experience with this product."
          action={{
            label: "Write a Review",
            onClick: () => {
              // Scroll to review form or open modal
              const reviewForm = document.getElementById('review-form');
              reviewForm?.scrollIntoView({ behavior: 'smooth' });
            },
            variant: "primary"
          }}
        />
      )}

      {/* Pagination */}
      {reviews.length > 0 && totalPages && totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            currentPage={filters.page || 1}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            showNumbers={true}
            siblingCount={1}
          />
        </div>
      )}
    </div>
  );
};