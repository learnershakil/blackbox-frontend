import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';

// Skeleton variant types
type SkeletonVariant = 'text' | 'circular' | 'rectangular' | 'rounded';
type SkeletonAnimation = 'pulse' | 'wave' | 'none';

// Skeleton props interface
interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  width?: string | number;
  height?: string | number;
  lines?: number;
}

// Skeleton animation styles
const skeletonAnimations = {
  pulse: 'animate-pulse',
  wave: 'animate-pulse', // Can be enhanced with custom wave animation
  none: ''
};

export const SkeletonLoader = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      className,
      variant = 'rectangular',
      animation = 'pulse',
      width,
      height,
      lines = 1,
      style,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'bg-gray-200';
    const animationClass = skeletonAnimations[animation];

    // For text variant with multiple lines
    if (variant === 'text' && lines > 1) {
      return (
        <div ref={ref} className={clsx('space-y-2', className)} {...props}>
          {Array.from({ length: lines }).map((_, index) => (
            <div
              key={index}
              className={clsx(
                baseStyles,
                animationClass,
                'h-4 rounded',
                // Make last line shorter for more realistic look
                index === lines - 1 && 'w-3/4'
              )}
              style={{
                width: index === lines - 1 ? undefined : width,
                ...style
              }}
            />
          ))}
        </div>
      );
    }

    // Single skeleton element
    const variantStyles = {
      text: 'h-4 rounded',
      circular: 'rounded-full',
      rectangular: 'rounded-none',
      rounded: 'rounded-md'
    };

    return (
      <div
        ref={ref}
        className={clsx(
          baseStyles,
          animationClass,
          variantStyles[variant],
          className
        )}
        style={{
          width: width || (variant === 'circular' ? height : '100%'),
          height: height || (variant === 'text' ? '1rem' : variant === 'circular' ? width : '1rem'),
          ...style
        }}
        {...props}
      />
    );
  }
);

SkeletonLoader.displayName = 'SkeletonLoader';

// Pre-built skeleton components for common use cases

// Card Skeleton
interface CardSkeletonProps {
  showAvatar?: boolean;
  showImage?: boolean;
  lines?: number;
  className?: string;
}

export const CardSkeleton = ({ 
  showAvatar = false, 
  showImage = false, 
  lines = 3,
  className 
}: CardSkeletonProps) => (
  <div className={clsx('p-6 space-y-4', className)}>
    {/* Header with avatar */}
    {showAvatar && (
      <div className="flex items-center space-x-3">
        <SkeletonLoader variant="circular" width={40} height={40} />
        <div className="space-y-2 flex-1">
          <SkeletonLoader variant="text" width="40%" />
          <SkeletonLoader variant="text" width="60%" />
        </div>
      </div>
    )}
    
    {/* Image */}
    {showImage && (
      <SkeletonLoader variant="rounded" height={200} />
    )}
    
    {/* Text content */}
    <div className="space-y-2">
      <SkeletonLoader variant="text" lines={lines} />
    </div>
  </div>
);

// Product Card Skeleton
export const ProductCardSkeleton = ({ className }: { className?: string }) => (
  <div className={clsx('p-4 space-y-4', className)}>
    {/* Product image */}
    <SkeletonLoader variant="rounded" height={200} />
    
    {/* Product title */}
    <SkeletonLoader variant="text" lines={2} />
    
    {/* Price and rating */}
    <div className="flex items-center justify-between">
      <SkeletonLoader variant="text" width="30%" />
      <SkeletonLoader variant="text" width="40%" />
    </div>
    
    {/* Button */}
    <SkeletonLoader variant="rounded" height={40} />
  </div>
);

// List Item Skeleton
export const ListItemSkeleton = ({ 
  showAvatar = true, 
  className 
}: { 
  showAvatar?: boolean; 
  className?: string; 
}) => (
  <div className={clsx('flex items-center space-x-3 p-4', className)}>
    {showAvatar && (
      <SkeletonLoader variant="circular" width={40} height={40} />
    )}
    <div className="flex-1 space-y-2">
      <SkeletonLoader variant="text" width="80%" />
      <SkeletonLoader variant="text" width="60%" />
    </div>
  </div>
);

// Table Row Skeleton
export const TableRowSkeleton = ({ 
  columns = 4, 
  className 
}: { 
  columns?: number; 
  className?: string; 
}) => (
  <div className={clsx('flex space-x-4 p-4', className)}>
    {Array.from({ length: columns }).map((_, index) => (
      <div key={index} className="flex-1">
        <SkeletonLoader variant="text" />
      </div>
    ))}
  </div>
);