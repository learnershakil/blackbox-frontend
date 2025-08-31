import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';

// Progress bar props interface
interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'success' | 'warning' | 'danger';
  showValue?: boolean;
  showPercentage?: boolean;
  label?: string;
  animated?: boolean;
  striped?: boolean;
}

// Progress bar size styles
const progressSizes = {
  sm: 'h-2',
  md: 'h-3',
  lg: 'h-4'
};

// Progress bar variant styles
const progressVariants = {
  default: 'bg-blue-500',
  success: 'bg-green-500',
  warning: 'bg-yellow-500',
  danger: 'bg-red-500'
};

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      value,
      max = 100,
      size = 'md',
      variant = 'default',
      showValue = false,
      showPercentage = false,
      label,
      animated = false,
      striped = false,
      className,
      ...props
    },
    ref
  ) => {
    // Ensure value is within bounds
    const clampedValue = Math.max(0, Math.min(value, max));
    const percentage = (clampedValue / max) * 100;

    return (
      <div
        ref={ref}
        className={clsx('w-full', className)}
        {...props}
      >
        {/* Label and value */}
        {(label || showValue || showPercentage) && (
          <div className="flex justify-between items-center mb-2">
            {label && (
              <span className="text-sm font-medium text-gray-700">
                {label}
              </span>
            )}
            {(showValue || showPercentage) && (
              <span className="text-sm text-gray-500">
                {showValue && `${clampedValue}/${max}`}
                {showValue && showPercentage && ' '}
                {showPercentage && `(${Math.round(percentage)}%)`}
              </span>
            )}
          </div>
        )}

        {/* Progress bar container */}
        <div
          className={clsx(
            'w-full bg-gray-200 rounded-full overflow-hidden',
            progressSizes[size]
          )}
          role="progressbar"
          aria-valuenow={clampedValue}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label}
        >
          {/* Progress bar fill */}
          <div
            className={clsx(
              'h-full transition-all duration-300 ease-out',
              progressVariants[variant],
              striped && 'bg-striped',
              animated && striped && 'animate-stripe'
            )}
            style={{ width: `${percentage}%` }}
          >
            {/* Striped pattern */}
            {striped && (
              <div
                className="h-full w-full opacity-20"
                style={{
                  backgroundImage: 'linear-gradient(45deg, rgba(255,255,255,.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,.15) 50%, rgba(255,255,255,.15) 75%, transparent 75%, transparent)',
                  backgroundSize: '1rem 1rem'
                }}
              />
            )}
          </div>
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = 'ProgressBar';

// Circle progress component
interface CircleProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  showValue?: boolean;
  showPercentage?: boolean;
  label?: string;
}

// Circle progress variant colors
const circleVariants = {
  default: '#3B82F6', // blue-500
  success: '#10B981', // green-500
  warning: '#F59E0B', // yellow-500
  danger: '#EF4444'   // red-500
};

export const CircleProgress = forwardRef<HTMLDivElement, CircleProgressProps>(
  (
    {
      value,
      max = 100,
      size = 120,
      strokeWidth = 8,
      variant = 'default',
      showValue = false,
      showPercentage = true,
      label,
      className,
      ...props
    },
    ref
  ) => {
    const clampedValue = Math.max(0, Math.min(value, max));
    const percentage = (clampedValue / max) * 100;
    
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div
        ref={ref}
        className={clsx('relative inline-flex items-center justify-center', className)}
        style={{ width: size, height: size }}
        {...props}
      >
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="none"
            className="text-gray-200"
          />
          
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={circleVariants[variant]}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300 ease-out"
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {(showValue || showPercentage) && (
            <span className="text-lg font-semibold text-gray-900">
              {showValue && `${clampedValue}`}
              {showValue && showPercentage && '/'}
              {showPercentage && `${Math.round(percentage)}%`}
            </span>
          )}
          {label && (
            <span className="text-sm text-gray-500 mt-1">
              {label}
            </span>
          )}
        </div>
      </div>
    );
  }
);

CircleProgress.displayName = 'CircleProgress';

// Multi-step progress component
interface Step {
  label: string;
  description?: string;
  completed?: boolean;
  current?: boolean;
  disabled?: boolean;
}

interface StepProgressProps extends HTMLAttributes<HTMLDivElement> {
  steps: Step[];
  currentStep?: number;
  onStepClick?: (step: number) => void;
  variant?: 'default' | 'simple';
  size?: 'sm' | 'md' | 'lg';
}

export const StepProgress = forwardRef<HTMLDivElement, StepProgressProps>(
  (
    {
      steps,
      currentStep = 0,
      onStepClick,
      variant = 'default',
      size = 'md',
      className,
      ...props
    },
    ref
  ) => {
    const stepSizes = {
      sm: 'w-6 h-6 text-xs',
      md: 'w-8 h-8 text-sm',
      lg: 'w-10 h-10 text-base'
    };

    const textSizes = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base'
    };

    return (
      <div
        ref={ref}
        className={clsx('w-full', className)}
        {...props}
      >
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const isCompleted = step.completed || index < currentStep;
            const isCurrent = step.current || index === currentStep;
            const isDisabled = step.disabled;
            const isClickable = onStepClick && !isDisabled;

            return (
              <div key={index} className="flex items-center flex-1">
                {/* Step circle */}
                <div
                  className={clsx(
                    'relative flex items-center justify-center rounded-full border-2 transition-all',
                    stepSizes[size],
                    isCompleted
                      ? 'bg-blue-500 border-blue-500 text-white'
                      : isCurrent
                      ? 'bg-white border-blue-500 text-blue-500'
                      : 'bg-white border-gray-300 text-gray-500',
                    isClickable && 'cursor-pointer hover:border-blue-400',
                    isDisabled && 'opacity-50 cursor-not-allowed'
                  )}
                  onClick={() => isClickable && onStepClick(index)}
                >
                  {isCompleted ? (
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <span className="font-medium">{index + 1}</span>
                  )}
                </div>

                {/* Step content */}
                {variant === 'default' && (
                  <div className="ml-3 min-w-0 flex-1">
                    <p className={clsx('font-medium leading-tight', textSizes[size])}>
                      {step.label}
                    </p>
                    {step.description && (
                      <p className={clsx('text-gray-500', 
                        size === 'sm' ? 'text-xs' : 'text-xs'
                      )}>
                        {step.description}
                      </p>
                    )}
                  </div>
                )}

                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="flex-1 mx-4">
                    <div className={clsx(
                      'h-0.5 w-full transition-colors',
                      isCompleted ? 'bg-blue-500' : 'bg-gray-300'
                    )} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

StepProgress.displayName = 'StepProgress';