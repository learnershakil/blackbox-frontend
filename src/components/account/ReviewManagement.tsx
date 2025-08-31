import React, { useState, useEffect } from 'react';
import { 
  Star, 
  Edit, 
  Trash2, 
  Package, 
  Eye,
  MessageSquare,
  Image as ImageIcon,
  ThumbsUp
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { formatRelativeTime } from '@/utils/format';
import { toast } from 'react-hot-toast';

// Mock review interface
interface UserReview {
  _id: string;
  productId: string;
  productName: string;
  productImage: string;
  rating: number;
  title: string;
  comment: string;
  pros?: string[];
  cons?: string[];
  images?: string[];
  isVerifiedPurchase: boolean;
  isRecommended: boolean;
  helpfulVotes: number;
  totalVotes: number;
  createdAt: string;
  updatedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

const StarRating: React.FC<{ rating: number; size?: 'sm' | 'md' | 'lg' }> = ({ 
  rating, 
  size = 'md' 
}) => {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`${sizeClasses[size]} ${
            i < rating 
              ? 'fill-yellow-400 text-yellow-400' 
              : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

const ReviewManagement: React.FC = () => {
  const { user } = useAuthStore();
  const [reviews, setReviews] = useState<UserReview[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedReview, setSelectedReview] = useState<UserReview | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);

  // TODO: Replace with actual API call
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setIsLoading(true);
        // Simulated review data
        const mockReviews: UserReview[] = [
          {
            _id: '1',
            productId: 'prod1',
            productName: 'Wireless Bluetooth Headphones',
            productImage: '/images/headphones.jpg',
            rating: 5,
            title: 'Excellent sound quality!',
            comment: 'These headphones exceed my expectations. The sound quality is crystal clear, and the battery life is impressive. Great for workouts and daily commute.',
            pros: ['Great sound quality', 'Long battery life', 'Comfortable fit'],
            cons: ['Slightly heavy'],
            images: ['/images/review1.jpg', '/images/review2.jpg'],
            isVerifiedPurchase: true,
            isRecommended: true,
            helpfulVotes: 24,
            totalVotes: 28,
            createdAt: '2024-01-15T10:30:00Z',
            updatedAt: '2024-01-15T10:30:00Z',
            status: 'approved'
          },
          {
            _id: '2',
            productId: 'prod2',
            productName: 'Smart Fitness Watch',
            productImage: '/images/smartwatch.jpg',
            rating: 4,
            title: 'Good value for money',
            comment: 'The watch has many features and the health tracking is quite accurate. However, the battery could last longer.',
            pros: ['Feature-rich', 'Accurate tracking', 'Affordable'],
            cons: ['Battery life could be better', 'App could be improved'],
            isVerifiedPurchase: true,
            isRecommended: true,
            helpfulVotes: 12,
            totalVotes: 15,
            createdAt: '2024-01-10T15:45:00Z',
            updatedAt: '2024-01-10T15:45:00Z',
            status: 'approved'
          },
          {
            _id: '3',
            productId: 'prod3',
            productName: 'Gaming Mouse',
            productImage: '/images/mouse.jpg',
            rating: 3,
            title: 'Average performance',
            comment: 'The mouse is okay for casual gaming but lacks precision for competitive gaming.',
            isVerifiedPurchase: true,
            isRecommended: false,
            helpfulVotes: 5,
            totalVotes: 8,
            createdAt: '2024-01-05T12:20:00Z',
            updatedAt: '2024-01-05T12:20:00Z',
            status: 'pending'
          }
        ];
        
        setReviews(mockReviews);
      } catch (error) {
        console.error('Failed to fetch reviews:', error);
        toast.error('Failed to load reviews');
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchReviews();
    }
  }, [user]);

  const handleViewReview = (review: UserReview) => {
    setSelectedReview(review);
    setIsViewModalOpen(true);
  };

  const handleEditReview = (review: UserReview) => {
    setSelectedReview(review);
    setIsEditModalOpen(true);
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      // TODO: Implement API call
      setReviews(prev => prev.filter(review => review._id !== reviewId));
      setDeletingReviewId(null);
      toast.success('Review deleted successfully');
    } catch (error) {
      toast.error('Failed to delete review');
    }
  };

  const getStatusBadge = (status: UserReview['status']) => {
    const configs = {
      pending: { variant: 'warning' as const, label: 'Pending Review' },
      approved: { variant: 'success' as const, label: 'Published' },
      rejected: { variant: 'destructive' as const, label: 'Rejected' }
    };

    const config = configs[status];
    return (
      <Badge variant={config.variant} className="text-xs">
        {config.label}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }, (_, i) => (
          <Card key={i} className="p-6">
            <div className="animate-pulse">
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Reviews</h2>
        <p className="text-gray-600 mt-1">Manage your product reviews and ratings</p>
      </div>

      {reviews.length === 0 ? (
        <Card className="p-8 text-center">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No reviews yet</h3>
          <p className="text-gray-600 mb-4">
            You haven't written any reviews yet. Share your experience with products you've purchased!
          </p>
          <Button onClick={() => window.location.href = '/products'}>
            Browse Products
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review._id} className="p-6">
              <div className="flex items-start gap-4">
                <img
                  src={review.productImage}
                  alt={review.productName}
                  className="w-16 h-16 object-cover rounded-lg bg-gray-100"
                  onError={(e) => {
                    e.currentTarget.src = '/images/placeholder.jpg';
                  }}
                />
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {review.productName}
                      </h3>
                      <div className="flex items-center gap-2 mb-2">
                        <StarRating rating={review.rating} size="sm" />
                        <span className="text-sm text-gray-600">
                          {formatRelativeTime(review.createdAt)}
                        </span>
                        {review.isVerifiedPurchase && (
                          <Badge variant="secondary" className="text-xs">
                            <Package className="h-3 w-3 mr-1" />
                            Verified Purchase
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {getStatusBadge(review.status)}
                    </div>
                  </div>

                  <h4 className="font-medium text-gray-900 mb-2">{review.title}</h4>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {review.comment}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      {review.images && review.images.length > 0 && (
                        <div className="flex items-center gap-1">
                          <ImageIcon className="h-4 w-4" />
                          <span>{review.images.length} photo{review.images.length !== 1 ? 's' : ''}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{review.helpfulVotes} of {review.totalVotes} found helpful</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewReview(review)}
                        className="flex items-center gap-1"
                      >
                        <Eye className="h-3 w-3" />
                        View
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditReview(review)}
                        className="flex items-center gap-1"
                      >
                        <Edit className="h-3 w-3" />
                        Edit
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeletingReviewId(review._id)}
                        className="flex items-center gap-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* View Review Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedReview(null);
        }}
        title="Review Details"
        size="lg"
      >
        {selectedReview && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b">
              <img
                src={selectedReview.productImage}
                alt={selectedReview.productName}
                className="w-20 h-20 object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.src = '/images/placeholder.jpg';
                }}
              />
              <div>
                <h3 className="font-semibold text-lg">{selectedReview.productName}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating rating={selectedReview.rating} />
                  <span className="text-sm text-gray-600">
                    {formatRelativeTime(selectedReview.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-2">{selectedReview.title}</h4>
              <p className="text-gray-600 mb-4">{selectedReview.comment}</p>

              {selectedReview.pros && selectedReview.pros.length > 0 && (
                <div className="mb-4">
                  <h5 className="font-medium text-green-700 mb-2">Pros:</h5>
                  <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                    {selectedReview.pros.map((pro, index) => (
                      <li key={index}>{pro}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedReview.cons && selectedReview.cons.length > 0 && (
                <div className="mb-4">
                  <h5 className="font-medium text-red-700 mb-2">Cons:</h5>
                  <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                    {selectedReview.cons.map((con, index) => (
                      <li key={index}>{con}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedReview.images && selectedReview.images.length > 0 && (
                <div>
                  <h5 className="font-medium text-gray-900 mb-2">Photos:</h5>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedReview.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Review photo ${index + 1}`}
                        className="w-full h-20 object-cover rounded"
                        onError={(e) => {
                          e.currentTarget.src = '/images/placeholder.jpg';
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Review Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedReview(null);
        }}
        title="Edit Review"
        size="lg"
      >
        <div className="p-4">
          <p className="text-gray-600 mb-4">
            Review editing functionality will be implemented soon.
          </p>
          <Button onClick={() => {
            setIsEditModalOpen(false);
            setSelectedReview(null);
          }}>
            Close
          </Button>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingReviewId}
        onClose={() => setDeletingReviewId(null)}
        title="Delete Review"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete this review? This action cannot be undone.
          </p>
          
          <div className="flex gap-3 justify-end">
            <Button
              variant="outline"
              onClick={() => setDeletingReviewId(null)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => deletingReviewId && handleDeleteReview(deletingReviewId)}
            >
              Delete Review
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ReviewManagement };