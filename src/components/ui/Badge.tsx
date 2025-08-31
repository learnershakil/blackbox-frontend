import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';

// Badge variant types
type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'outline' | 'destructive';
type BadgeSize = 'sm' | 'md' | 'lg';

// Badge props interface
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  rounded?: boolean;
  icon?: React.ReactNode;
}

// Badge variant styles
const badgeVariants = {
  default: 'bg-gray-100 text-gray-800',
  primary: 'bg-blue-100 text-blue-800',
  secondary: 'bg-gray-100 text-gray-800',
  success: 'bg-green-100 text-green-800',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-red-100 text-red-800',
  info: 'bg-cyan-100 text-cyan-800',
  outline: 'border border-gray-300 text-gray-700 bg-transparent',
  destructive: 'bg-red-500 text-white'
};

// Badge size styles
const badgeSizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-sm'
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      rounded = false,
      icon,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={clsx(
          // Base styles
          'inline-flex items-center font-medium',
          // Variant styles
          badgeVariants[variant],
          // Size styles
          badgeSizes[size],
          // Rounded styles
          rounded ? 'rounded-full' : 'rounded',
          // Custom className
          className
        )}
        {...props}
      >
        {icon && (
          <span className="mr-1 flex-shrink-0">
            {icon}
          </span>
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

// Notification Badge Component (for counts, etc.)
interface NotificationBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  count?: number;
  maxCount?: number;
  showZero?: boolean;
  dot?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'red' | 'blue' | 'green' | 'yellow' | 'gray';
}

export const NotificationBadge = forwardRef<HTMLSpanElement, NotificationBadgeProps>(
  (
    {
      className,
      count = 0,
      maxCount = 99,
      showZero = false,
      dot = false,
      size = 'md',
      color = 'red',
      children,
      ...props
    },
    ref
  ) => {
    const colorStyles = {
      red: 'bg-red-500 text-white',
      blue: 'bg-blue-500 text-white',
      green: 'bg-green-500 text-white',
      yellow: 'bg-yellow-500 text-white',
      gray: 'bg-gray-500 text-white'
    };

    const sizeStyles = {
      sm: dot ? 'w-2 h-2' : 'min-w-[16px] h-4 text-xs px-1',
      md: dot ? 'w-2.5 h-2.5' : 'min-w-[20px] h-5 text-xs px-1.5',
      lg: dot ? 'w-3 h-3' : 'min-w-[24px] h-6 text-sm px-2'
    };

    const displayCount = count > maxCount ? `${maxCount}+` : count.toString();
    const shouldShow = count > 0 || showZero;

    if (!shouldShow && !dot) return null;

    return (
      <span
        ref={ref}
        className={clsx(
          // Base styles
          'inline-flex items-center justify-center rounded-full font-medium',
          // Color styles
          colorStyles[color],
          // Size styles
          sizeStyles[size],
          // Custom className
          className
        )}
        {...props}
      >
        {!dot && displayCount}
        {children}
      </span>
    );
  }
);

NotificationBadge.displayName = 'NotificationBadge';