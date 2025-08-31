import { Suspense, lazy, useState, useEffect } from 'react';
import type { ComponentType } from 'react';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorBoundary } from '@/components/error/ErrorBoundary';
import { useIntersectionObserver } from '@/hooks/usePerformance';

interface LazyComponentWrapperProps {
  loading?: React.ComponentType;
  error?: React.ComponentType<{ error: Error; retry: () => void }>;
  children: React.ReactNode;
}

// HOC for lazy loading components with error handling
export function withLazyLoading<P extends object>(
  importFn: () => Promise<{ default: ComponentType<P> }>,
  options: {
    loading?: React.ComponentType;
    error?: React.ComponentType<{ error: Error; retry: () => void }>;
  } = {}
) {
  const LazyComponent = lazy(importFn);

  return function LazyComponentWrapper(props: P) {
    const LoadingComponent = options.loading || DefaultLoadingComponent;
    const ErrorComponent = options.error || DefaultErrorComponent;

    return (
      <ErrorBoundary
        fallback={<ErrorComponent error={new Error('Component failed to load')} retry={() => window.location.reload()} />}
      >
        <Suspense fallback={<LoadingComponent />}>
          <LazyComponent {...props} />
        </Suspense>
      </ErrorBoundary>
    );
  };
}

// Default loading component
function DefaultLoadingComponent() {
  return (
    <div className="flex items-center justify-center p-8">
      <LoadingSpinner size="md" />
    </div>
  );
}

// Default error component
function DefaultErrorComponent({ retry }: { error: Error; retry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <p className="text-red-600 mb-4">Failed to load component</p>
      <button
        onClick={retry}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Try Again
      </button>
    </div>
  );
}

// Progressive loading wrapper
export function ProgressiveLoadingWrapper({ 
  loading, 
  error, 
  children 
}: LazyComponentWrapperProps) {
  const LoadingComponent = loading || DefaultLoadingComponent;
  const ErrorComponent = error || DefaultErrorComponent;

  return (
    <ErrorBoundary
      fallback={<ErrorComponent error={new Error('Component error')} retry={() => window.location.reload()} />}
    >
      <Suspense fallback={<LoadingComponent />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

// Image with progressive loading
interface ProgressiveImageProps {
  src: string;
  alt: string;
  placeholder?: string;
  className?: string;
  onLoad?: () => void;
  onError?: () => void;
}

export function ProgressiveImage({
  src,
  alt,
  placeholder,
  className = '',
  onLoad,
  onError,
}: ProgressiveImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={`transition-opacity duration-300 ${className}`}
      loading="lazy"
      onLoad={onLoad}
      onError={onError}
      style={{
        backgroundImage: placeholder ? `url(${placeholder})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
  );
}

// Intersection Observer based lazy loading
interface LazyLoadProps {
  children: React.ReactNode;
  placeholder?: React.ReactNode;
  rootMargin?: string;
  threshold?: number;
  onVisible?: () => void;
}

export function LazyLoad({
  children,
  placeholder,
  rootMargin = '50px',
  threshold = 0.1,
  onVisible,
}: LazyLoadProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [ref, isIntersecting] = useIntersectionObserver({
    rootMargin,
    threshold,
  });

  useEffect(() => {
    if (isIntersecting && !isVisible) {
      setIsVisible(true);
      onVisible?.();
    }
  }, [isIntersecting, isVisible, onVisible]);

  return (
    <div ref={ref}>
      {isVisible ? children : placeholder}
    </div>
  );
}

// Performance monitoring wrapper
export function withPerformanceMonitoring<P extends object>(
  Component: ComponentType<P>,
  componentName?: string
) {
  return function PerformanceWrapper(props: P) {
    useEffect(() => {
      const name = componentName || Component.displayName || Component.name || 'Anonymous';
      const startTime = performance.now();

      return () => {
        const endTime = performance.now();
        const renderTime = endTime - startTime;

        if (process.env.NODE_ENV === 'development') {
          console.log(`Component ${name} render time: ${renderTime.toFixed(2)}ms`);
        }

        // In production, send to analytics
        if (process.env.NODE_ENV === 'production' && renderTime > 100) {
          // Report slow renders
          console.warn(`Slow render detected: ${name} took ${renderTime.toFixed(2)}ms`);
        }
      };
    });

    return <Component {...props} />;
  };
}