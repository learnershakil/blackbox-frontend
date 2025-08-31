import { useState, forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { StarIcon } from 'lucide-react';

// Rating props interface
interface RatingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: number;
  onChange?: (rating: number) => void;
  max?: number;
  precision?: number; // 0.5 for half stars, 1 for full stars
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
  disabled?: boolean;
  showValue?: boolean;
  showCount?: boolean;
  count?: number;
  emptyIcon?: React.ReactNode;
  filledIcon?: React.ReactNode;
  halfIcon?: React.ReactNode;
}

// Star size styles
const starSizes = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6'
};

// Text size styles
const textSizes = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg'
};

export const Rating = forwardRef<HTMLDivElement, RatingProps>(
  (
    {
      value = 0,
      onChange,
      max = 5,
      precision = 1,
      size = 'md',
      readonly = false,
      disabled = false,
      showValue = false,
      showCount = false,
      count,
      emptyIcon,
      filledIcon,
      halfIcon,
      className,
      ...props
    },
    ref
  ) => {
    const [hoverValue, setHoverValue] = useState<number | null>(null);
    const [focusValue, setFocusValue] = useState<number | null>(null);

    const isInteractive = !readonly && !disabled && onChange;
    const displayValue = hoverValue ?? focusValue ?? value;

    const handleClick = (rating: number) => {
      if (!isInteractive) return;
      onChange?.(rating);
    };

    const handleMouseEnter = (rating: number) => {
      if (!isInteractive) return;
      setHoverValue(rating);
    };

    const handleMouseLeave = () => {
      if (!isInteractive) return;
      setHoverValue(null);
    };

    const handleKeyDown = (event: React.KeyboardEvent, rating: number) => {
      if (!isInteractive) return;

      switch (event.key) {
        case 'Enter':
        case ' ':
          event.preventDefault();
          onChange?.(rating);
          break;
        case 'ArrowRight':
        case 'ArrowUp':
          event.preventDefault();
          if (rating < max) {
            setFocusValue(rating + precision);
          }
          break;
        case 'ArrowLeft':
        case 'ArrowDown':
          event.preventDefault();
          if (rating > precision) {
            setFocusValue(rating - precision);
          }
          break;
      }
    };

    const renderStar = (index: number) => {
      const rating = (index + 1) * precision;
      const isFilled = displayValue >= rating;
      const isHalf = precision === 0.5 && displayValue >= rating - 0.5 && displayValue < rating;

      let icon = emptyIcon;
      if (isFilled) {
        icon = filledIcon;
      } else if (isHalf) {
        icon = halfIcon;
      }

      // Default icons if not provided
      if (!icon) {
        icon = (
          <StarIcon
            className={clsx(
              starSizes[size],
              isFilled ? 'fill-yellow-400 text-yellow-400' : 
              isHalf ? 'fill-yellow-400/50 text-yellow-400' : 
              'fill-none text-gray-300'
            )}
          />
        );
      }

      return (
        <button
          key={index}
          type="button"
          className={clsx(
            'relative focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded',
            isInteractive ? 'cursor-pointer hover:scale-110' : 'cursor-default',
            disabled && 'opacity-50 cursor-not-allowed',
            'transition-transform duration-150'
          )}
          disabled={disabled}
          onClick={() => handleClick(rating)}
          onMouseEnter={() => handleMouseEnter(rating)}
          onMouseLeave={handleMouseLeave}
          onKeyDown={(e) => handleKeyDown(e, rating)}
          onFocus={() => setFocusValue(rating)}
          onBlur={() => setFocusValue(null)}
          aria-label={`Rate ${rating} out of ${max} stars`}
          tabIndex={isInteractive ? 0 : -1}
        >
          {icon}
        </button>
      );
    };

    // Generate array of stars based on precision
    const starCount = Math.floor(max / precision);
    const stars = Array.from({ length: starCount }, (_, index) => renderStar(index));

    return (
      <div
        ref={ref}
        className={clsx('flex items-center gap-1', className)}
        {...props}
      >
        <div
          className="flex items-center gap-0.5"
          role="radiogroup"
          aria-label={`Rating: ${value} out of ${max} stars`}
        >
          {stars}
        </div>

        {(showValue || showCount) && (
          <div className={clsx('ml-2 flex items-center gap-1', textSizes[size])}>
            {showValue && (
              <span className="text-gray-700 font-medium">
                {value.toFixed(precision === 0.5 ? 1 : 0)}
              </span>
            )}
            {showCount && count !== undefined && (
              <span className="text-gray-500">
                ({count.toLocaleString()})
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

Rating.displayName = 'Rating';

// Star rating display (readonly by default)
interface StarRatingProps extends Omit<RatingProps, 'onChange' | 'readonly'> {
  rating: number;
  reviews?: number;
}

export const StarRating = forwardRef<HTMLDivElement, StarRatingProps>(
  ({ rating, reviews, showCount = true, ...props }, ref) => {
    return (
      <Rating
        ref={ref}
        value={rating}
        readonly={true}
        showValue={true}
        showCount={showCount}
        count={reviews}
        {...props}
      />
    );
  }
);

StarRating.displayName = 'StarRating';

// Interactive rating input
interface RatingInputProps extends Omit<RatingProps, 'readonly'> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const RatingInput = forwardRef<HTMLDivElement, RatingInputProps>(
  (
    {
      label,
      error,
      helperText,
      className,
      ...props
    },
    ref
  ) => {
    const hasError = !!error;

    return (
      <div className={clsx('flex flex-col', className)}>
        {label && (
          <label className="mb-1 block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        
        <Rating
          ref={ref}
          readonly={false}
          {...props}
        />
        
        {(error || helperText) && (
          <p
            className={clsx(
              'mt-1 text-sm',
              hasError ? 'text-red-600' : 'text-gray-500'
            )}
          >
            {error || helperText}
          </p>
        )}
      </div>
    );
  }
);

RatingInput.displayName = 'RatingInput';