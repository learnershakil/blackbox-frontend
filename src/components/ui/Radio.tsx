import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';

// Radio option type
interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

// Radio size types
type RadioSize = 'sm' | 'md' | 'lg';

// Radio props interface
interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  radioSize?: RadioSize;
  label?: string;
  description?: string;
  error?: string;
}

// Radio group props interface
interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  radioSize?: RadioSize;
  error?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

// Radio size styles
const radioSizes = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6'
};

const radioTextSizes = {
  sm: 'text-sm',
  md: 'text-sm',
  lg: 'text-base'
};

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      className,
      radioSize = 'md',
      label,
      description,
      error,
      id,
      ...props
    },
    ref
  ) => {
    const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className="flex flex-col">
        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              ref={ref}
              id={radioId}
              type="radio"
              className={clsx(
                // Base styles
                'border-gray-300 text-blue-600 shadow-sm transition-colors',
                'focus:border-blue-500 focus:ring-blue-500 focus:ring-offset-0',
                'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400',
                // Size styles
                radioSizes[radioSize],
                // Custom className
                className
              )}
              {...props}
            />
          </div>
          
          {(label || description) && (
            <div className="ml-3 flex-1">
              {label && (
                <label
                  htmlFor={radioId}
                  className={clsx(
                    'block font-medium text-gray-900 cursor-pointer',
                    radioTextSizes[radioSize]
                  )}
                >
                  {label}
                </label>
              )}
              {description && (
                <p className={clsx(
                  'text-gray-500 mt-1',
                  radioSize === 'lg' ? 'text-sm' : 'text-xs'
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

Radio.displayName = 'Radio';

// Radio Group Component
export const RadioGroup = ({
  name,
  options,
  value,
  onChange,
  radioSize = 'md',
  error,
  className,
  orientation = 'vertical'
}: RadioGroupProps) => {
  return (
    <div className={clsx('flex flex-col', className)}>
      <div
        className={clsx(
          'flex gap-4',
          orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
        )}
      >
        {options.map((option) => (
          <Radio
            key={option.value}
            name={name}
            value={option.value}
            radioSize={radioSize}
            label={option.label}
            description={option.description}
            disabled={option.disabled}
            checked={value === option.value}
            onChange={(e) => onChange?.(e.target.value)}
          />
        ))}
      </div>
      
      {error && (
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};