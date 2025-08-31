import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { 
  SearchIcon, 
  ShoppingBagIcon, 
  HeartIcon, 
  FileTextIcon,
  AlertCircleIcon,
  WifiOffIcon
} from 'lucide-react';
import { Button } from './Button';

// Empty state props interface
interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'error' | 'warning' | 'info';
}

// Empty state size styles
const emptySizes = {
  sm: {
    container: 'py-8',
    icon: 'w-12 h-12',
    title: 'text-lg',
    description: 'text-sm',
    spacing: 'space-y-3'
  },
  md: {
    container: 'py-12',
    icon: 'w-16 h-16',
    title: 'text-xl',
    description: 'text-base',
    spacing: 'space-y-4'
  },
  lg: {
    container: 'py-16',
    icon: 'w-20 h-20',
    title: 'text-2xl',
    description: 'text-lg',
    spacing: 'space-y-6'
  }
};

// Empty state variant styles
const emptyVariants = {
  default: {
    icon: 'text-gray-400',
    title: 'text-gray-900',
    description: 'text-gray-500'
  },
  error: {
    icon: 'text-red-400',
    title: 'text-red-900',
    description: 'text-red-600'
  },
  warning: {
    icon: 'text-yellow-400',
    title: 'text-yellow-900',
    description: 'text-yellow-600'
  },
  info: {
    icon: 'text-blue-400',
    title: 'text-blue-900',
    description: 'text-blue-600'
  }
};

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      icon,
      title,
      description,
      action,
      secondaryAction,
      size = 'md',
      variant = 'default',
      className,
      ...props
    },
    ref
  ) => {
    const sizeStyles = emptySizes[size];
    const variantStyles = emptyVariants[variant];

    return (
      <div
        ref={ref}
        className={clsx(
          'flex flex-col items-center justify-center text-center',
          sizeStyles.container,
          sizeStyles.spacing,
          className
        )}
        {...props}
      >
        {/* Icon */}
        {icon && (
          <div className={clsx(sizeStyles.icon, variantStyles.icon)}>
            {icon}
          </div>
        )}

        {/* Title */}
        <h3 className={clsx(
          'font-semibold',
          sizeStyles.title,
          variantStyles.title
        )}>
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className={clsx(
            'max-w-md',
            sizeStyles.description,
            variantStyles.description
          )}>
            {description}
          </p>
        )}

        {/* Actions */}
        {(action || secondaryAction) && (
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            {action && (
              <Button
                variant={action.variant || 'primary'}
                onClick={action.onClick}
              >
                {action.label}
              </Button>
            )}
            {secondaryAction && (
              <Button
                variant="outline"
                onClick={secondaryAction.onClick}
              >
                {secondaryAction.label}
              </Button>
            )}
          </div>
        )}
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';

// Pre-built empty state components
interface NoResultsProps extends Omit<EmptyStateProps, 'icon' | 'title'> {
  searchTerm?: string;
  onClearSearch?: () => void;
}

export const NoResults = forwardRef<HTMLDivElement, NoResultsProps>(
  ({ searchTerm, onClearSearch, ...props }, ref) => (
    <EmptyState
      ref={ref}
      icon={<SearchIcon className="w-full h-full" />}
      title={searchTerm ? `No results for "${searchTerm}"` : 'No results found'}
      description="Try adjusting your search or filter criteria to find what you're looking for."
      action={onClearSearch ? {
        label: 'Clear search',
        onClick: onClearSearch,
        variant: 'outline'
      } : undefined}
      {...props}
    />
  )
);

NoResults.displayName = 'NoResults';

interface EmptyCartProps extends Omit<EmptyStateProps, 'icon' | 'title'> {
  onStartShopping?: () => void;
}

export const EmptyCart = forwardRef<HTMLDivElement, EmptyCartProps>(
  ({ onStartShopping, ...props }, ref) => (
    <EmptyState
      ref={ref}
      icon={<ShoppingBagIcon className="w-full h-full" />}
      title="Your cart is empty"
      description="Looks like you haven't added any items to your cart yet. Start shopping to fill it up!"
      action={onStartShopping ? {
        label: 'Start shopping',
        onClick: onStartShopping
      } : undefined}
      {...props}
    />
  )
);

EmptyCart.displayName = 'EmptyCart';

interface EmptyWishlistProps extends Omit<EmptyStateProps, 'icon' | 'title'> {
  onBrowseProducts?: () => void;
}

export const EmptyWishlist = forwardRef<HTMLDivElement, EmptyWishlistProps>(
  ({ onBrowseProducts, ...props }, ref) => (
    <EmptyState
      ref={ref}
      icon={<HeartIcon className="w-full h-full" />}
      title="Your wishlist is empty"
      description="Save items you love by clicking the heart icon. You can view them here anytime!"
      action={onBrowseProducts ? {
        label: 'Browse products',
        onClick: onBrowseProducts
      } : undefined}
      {...props}
    />
  )
);

EmptyWishlist.displayName = 'EmptyWishlist';

interface NoOrdersProps extends Omit<EmptyStateProps, 'icon' | 'title'> {
  onStartShopping?: () => void;
}

export const NoOrders = forwardRef<HTMLDivElement, NoOrdersProps>(
  ({ onStartShopping, ...props }, ref) => (
    <EmptyState
      ref={ref}
      icon={<FileTextIcon className="w-full h-full" />}
      title="No orders yet"
      description="You haven't placed any orders yet. Start shopping to see your orders here!"
      action={onStartShopping ? {
        label: 'Start shopping',
        onClick: onStartShopping
      } : undefined}
      {...props}
    />
  )
);

NoOrders.displayName = 'NoOrders';

interface ErrorStateProps extends Omit<EmptyStateProps, 'icon' | 'variant'> {
  onRetry?: () => void;
}

export const ErrorState = forwardRef<HTMLDivElement, ErrorStateProps>(
  ({ onRetry, title = "Something went wrong", ...props }, ref) => (
    <EmptyState
      ref={ref}
      icon={<AlertCircleIcon className="w-full h-full" />}
      title={title}
      variant="error"
      action={onRetry ? {
        label: 'Try again',
        onClick: onRetry,
        variant: 'outline'
      } : undefined}
      {...props}
    />
  )
);

ErrorState.displayName = 'ErrorState';

interface OfflineStateProps extends Omit<EmptyStateProps, 'icon' | 'title' | 'variant'> {
  onRetry?: () => void;
}

export const OfflineState = forwardRef<HTMLDivElement, OfflineStateProps>(
  ({ onRetry, ...props }, ref) => (
    <EmptyState
      ref={ref}
      icon={<WifiOffIcon className="w-full h-full" />}
      title="You're offline"
      description="Check your internet connection and try again."
      variant="warning"
      action={onRetry ? {
        label: 'Retry',
        onClick: onRetry,
        variant: 'outline'
      } : undefined}
      {...props}
    />
  )
);

OfflineState.displayName = 'OfflineState';