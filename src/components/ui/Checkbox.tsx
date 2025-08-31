import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { CheckIcon } from 'lucide-react';

// Checkbox size types
type CheckboxSize = 'sm' | 'md' | 'lg';

// Checkbox props interface
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  checkboxSize?: CheckboxSize;
  label?: string;
  description?: string;
  error?: string;
  indeterminate?: boolean;
}

// Checkbox size styles
const checkboxSizes = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6'
};

const checkboxTextSizes = {
  sm: 'text-sm',
  md: 'text-sm',
  lg: 'text-base'
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      checkboxSize = 'md',
      label,
      description,
      error,
      indeterminate = false,
      id,
      checked,
      ...props
    },
    ref
  ) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="flex flex-col">
        <div className="flex items-start">
          <div className="flex items-center h-5">
            <div className="relative">
              <input
                ref={ref}
                id={checkboxId}
                type="checkbox"
                className={clsx(
                  // Base styles
                  'rounded border-gray-300 text-blue-600 shadow-sm transition-colors',
                  'focus:border-blue-500 focus:ring-blue-500 focus:ring-offset-0',
                  'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400',
                  // Size styles
                  checkboxSizes[checkboxSize],
                  // Custom className
                  className
                )}
                checked={checked}
                {...props}
              />
              
              {/* Custom checkmark for better control */}
              {(checked || indeterminate) && (
                <div
                  className={clsx(
                    'absolute inset-0 flex items-center justify-center pointer-events-none',
                    checkboxSizes[checkboxSize]
                  )}
                >
                  {indeterminate ? (
                    <div className="w-2 h-0.5 bg-white rounded-full" />
                  ) : (
                    <CheckIcon className="w-3 h-3 text-white" strokeWidth={3} />
                  )}
                </div>
              )}
            </div>
          </div>
          
          {(label || description) && (
            <div className="ml-3 flex-1">
              {label && (
                <label
                  htmlFor={checkboxId}
                  className={clsx(
                    'block font-medium text-gray-900 cursor-pointer',
                    checkboxTextSizes[checkboxSize]
                  )}
                >
                  {label}
                </label>
              )}
              {description && (
                <p className={clsx(
                  'text-gray-500 mt-1',
                  checkboxSize === 'lg' ? 'text-sm' : 'text-xs'
                )}>
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
        
        {error && (
          <p className="mt-1 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';