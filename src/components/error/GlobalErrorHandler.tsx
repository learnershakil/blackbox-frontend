import { useEffect, useRef } from 'react';
import { apiErrorHandler, useNetworkStatus } from '@/utils/errorHandling';
import toast from 'react-hot-toast';

interface GlobalErrorHandlerProps {
  children: React.ReactNode;
}

export function GlobalErrorHandler({ children }: GlobalErrorHandlerProps) {
  const isOnline = useNetworkStatus();
  const hasInitialized = useRef(false);

  useEffect(() => {
    // Handle unhandled promise rejections
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      console.error('Unhandled promise rejection:', event.reason);
      apiErrorHandler.handleError(event.reason);
      event.preventDefault();
    };

    // Handle JavaScript errors
    const handleError = (event: ErrorEvent) => {
      console.error('JavaScript error:', event.error);
      apiErrorHandler.handleError(event.error);
    };

    // Register global error handlers
    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    window.addEventListener('error', handleError);

    // Setup specific error handlers
    setupApiErrorHandlers();

    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      window.removeEventListener('error', handleError);
      cleanupApiErrorHandlers();
    };
  }, []);

  // Network status notifications
  useEffect(() => {
    // Don't show notifications on initial load
    if (!hasInitialized.current) {
      hasInitialized.current = true;
      return;
    }

    if (!isOnline) {
      toast.error('You are offline. Some features may not work correctly.', {
        duration: 5000,
        id: 'offline-toast',
      });
    } else {
      toast.dismiss('offline-toast');
      toast.success('Connection restored', {
        duration: 2000,
        id: 'connection-restored-toast',
      });
    }
  }, [isOnline]);

  return <>{children}</>;
}

function setupApiErrorHandlers() {
  // Handle authentication errors
  apiErrorHandler.onError(401, () => {
    // Redirect to login page
    setTimeout(() => {
      window.location.href = '/login';
    }, 2000);
  });

  // Handle authorization errors
  apiErrorHandler.onError(403, () => {
    // Optionally redirect to unauthorized page
    console.warn('Access denied - user does not have permission');
  });

  // Handle rate limiting
  apiErrorHandler.onError(429, () => {
    console.warn('Rate limit exceeded');
  });

  // Handle server errors
  apiErrorHandler.onError(500, () => {
    console.error('Server error occurred');
  });
}

function cleanupApiErrorHandlers() {
  apiErrorHandler.offError(401);
  apiErrorHandler.offError(403);
  apiErrorHandler.offError(429);
  apiErrorHandler.offError(500);
}