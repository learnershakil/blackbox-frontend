import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { 
  ThumbsUp, 
  ThumbsDown, 
  Flag, 
  MoreHorizontal,
  Verified,
  User
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  Avatar, 
  Button, 
  Badge,
  Dropdown,
  StarRating
} from '@/components/ui';
import { cn } from '@/utils';
import type { Review } from '@/types';

interface ReviewCardProps {
  review: Review;
  onHelpful?: (reviewId: string, isHelpful: boolean) => void;
  onReport?: (reviewId: string) => void;
  onEdit?: (reviewId: string) => void;
  onDelete?: (reviewId: string) => void;
  isOwnReview?: boolean;
  className?: string;
}

export const ReviewCard = ({
  review,
  onHelpful,
  onReport,
  onEdit,
  onDelete,
  isOwnReview = false,
  className,
}: ReviewCardProps) => {
  const [helpfulAction, setHelpfulAction] = useState<'helpful' | 'not-helpful' | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleHelpful = (isHelpful: boolean) => {
    if (helpfulAction === (isHelpful ? 'helpful' : 'not-helpful')) {
      setHelpfulAction(null);
    } else {
      setHelpfulAction(isHelpful ? 'helpful' : 'not-helpful');
    }
    onHelpful?.(review._id, isHelpful);
  };

  const isLongReview = review.comment.length > 300;
  const displayComment = isExpanded ? review.comment : 
    isLongReview ? `${review.comment.substring(0, 300)}...` : review.comment;

  // Type guard for user object
  const user = typeof review.user === 'object' ? review.user : null;

  const dropdownItems = isOwnReview ? [
    {
      key: 'edit',
      label: 'Edit Review',
      value: 'edit',
      icon: undefined,
    },
    {
      key: 'delete',
      label: 'Delete Review',
      value: 'delete',
      icon: undefined,
    }
  ] : [
    {
      key: 'report',
      label: 'Report Review',
      value: 'report',
      icon: <Flag className="w-4 h-4" />,
    }
  ];

  const handleDropdownSelect = (item: any) => {
    switch (item.value) {
      case 'edit':
        onEdit?.(review._id);
        break;
      case 'delete':
        onDelete?.(review._id);
        break;
      case 'report':
        onReport?.(review._id);
        break;
    }
  };

  return (
    <Card className={cn('border border-gray-200', className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              {user?.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-500" />
                </div>
              )}
            </Avatar>
            
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-gray-900">
                  {user?.name || 'Anonymous User'}
                </h4>
                {user?.isEmailVerified && (
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    <Verified className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1">
                <StarRating 
                  rating={review.rating} 
                  size="sm" 
                  showValue={false}
                  showCount={false}
                />
                <span className="text-sm text-gray-500">
                  {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {review.isApproved && (
              <Badge variant="outline" className="text-green-600 border-green-600">
                Approved
              </Badge>
            )}
            
            <Dropdown
              trigger={
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              }
              items={dropdownItems}
              onSelect={handleDropdownSelect}
              placement="bottom-end"
            />
          </div>
        </div>

        {/* Review Title */}
        {review.title && (
          <h5 className="font-medium text-gray-900 mb-2">
            {review.title}
          </h5>
        )}

        {/* Review Comment */}
        <div className="mb-4">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {displayComment}
          </p>
          {isLongReview && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-2"
            >
              {isExpanded ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {/* Review Images */}
        {review.images && review.images.length > 0 && (
          <div className="mb-4">
            <div className="flex gap-2 flex-wrap">
              {review.images.slice(0, 4).map((image, index) => (
                <div 
                  key={`review-image-${index}`}
                  className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200"
                >
                  <img
                    src={typeof image === 'string' ? image : image}
                    alt={`Review image ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                  />
                  {index === 3 && review.images && review.images.length > 4 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white text-sm font-medium">
                      +{review.images.length - 4}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Helpful Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleHelpful(true)}
              className={cn(
                'flex items-center gap-1 text-sm hover:text-blue-600 transition-colors',
                helpfulAction === 'helpful' ? 'text-blue-600' : 'text-gray-500'
              )}
            >
              <ThumbsUp className={cn(
                'w-4 h-4',
                helpfulAction === 'helpful' && 'fill-current'
              )} />
              Helpful ({review.helpfulCount || 0})
            </button>
            
            <button
              onClick={() => handleHelpful(false)}
              className={cn(
                'flex items-center gap-1 text-sm hover:text-red-600 transition-colors',
                helpfulAction === 'not-helpful' ? 'text-red-600' : 'text-gray-500'
              )}
            >
              <ThumbsDown className={cn(
                'w-4 h-4',
                helpfulAction === 'not-helpful' && 'fill-current'
              )} />
              Not helpful
            </button>
          </div>

          {review.isVerifiedPurchase && (
            <Badge variant="outline" className="text-purple-600 border-purple-600">
              Verified Purchase
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
};