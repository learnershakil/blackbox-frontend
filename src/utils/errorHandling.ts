import { AxiosError } from 'axios';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';

export interface ApiError {
  message: string;
  code: string | number;
  status: number;
  data?: any;
}

export class ApiErrorHandler {
  private static instance: ApiErrorHandler;
  private errorCallbacks: Map<string | number, (error: ApiError) => void> = new Map();

  static getInstance(): ApiErrorHandler {
    if (!ApiErrorHandler.instance) {
      ApiErrorHandler.instance = new ApiErrorHandler();
    }
    return ApiErrorHandler.instance;
  }

  // Register error callback for specific error codes
  onError(code: string | number, callback: (error: ApiError) => void) {
    this.errorCallbacks.set(code, callback);
  }

  // Remove error callback
  offError(code: string | number) {
    this.errorCallbacks.delete(code);
  }

  // Handle API errors
  handleError(error: unknown, showToast = true): ApiError {
    const apiError = this.parseError(error);

    // Call specific error callback if registered
    const callback = this.errorCallbacks.get(apiError.code) || this.errorCallbacks.get(apiError.status);
    if (callback) {
      callback(apiError);
    }

    // Show toast notification
    if (showToast) {
      this.showErrorToast(apiError);
    }

    // Log error in development
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error:', apiError);
    }

    // Report error to monitoring service in production
    if (process.env.NODE_ENV === 'production') {
      this.reportError(apiError, error);
    }

    return apiError;
  }

  private parseError(error: unknown): ApiError {
    // Axios error
    if (error instanceof AxiosError) {
      const status = error.response?.status || 0;
      const data = error.response?.data;
      
      return {
        message: data?.message || error.message || 'An unexpected error occurred',
        code: data?.code || error.code || 'NETWORK_ERROR',
        status,
        data,
      };
    }

    // Standard Error
    if (error instanceof Error) {
      return {
        message: error.message,
        code: 'UNKNOWN_ERROR',
        status: 0,
      };
    }

    // Unknown error
    return {
      message: 'An unexpected error occurred',
      code: 'UNKNOWN_ERROR',
      status: 0,
      data: error,
    };
  }

  private showErrorToast(error: ApiError) {
    const message = this.getDisplayMessage(error);
    
    switch (error.status) {
      case 401:
        toast.error('Please log in to continue');
        break;
      case 403:
        toast.error('Access denied');
        break;
      case 404:
        toast.error('Resource not found');
        break;
      case 429:
        toast.error('Too many requests. Please try again later');
        break;
      case 500:
        toast.error('Server error. Please try again later');
        break;
      default:
        toast.error(message);
    }
  }

  private getDisplayMessage(error: ApiError): string {
    // Custom error messages for common scenarios
    const errorMessages: Record<string, string> = {
      'NETWORK_ERROR': 'Please check your internet connection',
      'TIMEOUT_ERROR': 'Request timed out. Please try again',
      'VALIDATION_ERROR': 'Please check your input and try again',
      'AUTHENTICATION_ERROR': 'Please log in to continue',
      'AUTHORIZATION_ERROR': 'You do not have permission to perform this action',
      'NOT_FOUND': 'The requested resource was not found',
      'RATE_LIMIT': 'Too many requests. Please try again later',
      'SERVER_ERROR': 'Server error. Please try again later',
    };

    return errorMessages[error.code as string] || error.message;
  }

  private reportError(apiError: ApiError, originalError: unknown) {
    // In a real application, send to error monitoring service
    // e.g., Sentry, LogRocket, etc.
    console.error('Reporting error to monitoring service:', {
      apiError,
      originalError,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    });
  }
}

// Singleton instance
export const apiErrorHandler = ApiErrorHandler.getInstance();

// Retry mechanism for failed requests
export class RetryManager {
  private static retryConfig = {
    maxRetries: 3,
    baseDelay: 1000,
    maxDelay: 10000,
    retryableStatus: [408, 429, 500, 502, 503, 504],
  };

  static async withRetry<T>(
    operation: () => Promise<T>,
    options: Partial<typeof RetryManager.retryConfig> = {}
  ): Promise<T> {
    const config = { ...RetryManager.retryConfig, ...options };
    let lastError: unknown;

    for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;

        // Don't retry if not retryable
        if (!RetryManager.isRetryable(error, config.retryableStatus)) {
          throw error;
        }

        // Don't retry on last attempt
        if (attempt === config.maxRetries) {
          break;
        }

        // Calculate delay with exponential backoff and jitter
        const delay = Math.min(
          config.baseDelay * Math.pow(2, attempt) + Math.random() * 1000,
          config.maxDelay
        );

        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }

    throw lastError;
  }

  private static isRetryable(error: unknown, retryableStatus: number[]): boolean {
    if (error instanceof AxiosError) {
      const status = error.response?.status;
      return status ? retryableStatus.includes(status) : true; // Retry network errors
    }
    return false;
  }
}

// Form validation error handler
export function handleFormErrors(error: unknown): Record<string, string> {
  const apiError = apiErrorHandler.handleError(error, false);
  
  if (apiError.data?.errors && typeof apiError.data.errors === 'object') {
    return apiError.data.errors;
  }

  if (apiError.data?.fieldErrors && typeof apiError.data.fieldErrors === 'object') {
    return apiError.data.fieldErrors;
  }

  return {};
}

// Network status detector
export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}