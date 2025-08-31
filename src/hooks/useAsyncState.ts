import { useState, useCallback } from 'react';

export interface LoadingState {
  isLoading: boolean;
  error: Error | null;
  data: any;
}

export interface AsyncState<T = any> {
  isLoading: boolean;
  error: Error | null;
  data: T | null;
}

// Hook for managing async operations
export function useAsyncState<T = any>(initialData: T | null = null): {
  state: AsyncState<T>;
  setLoading: (loading: boolean) => void;
  setData: (data: T) => void;
  setError: (error: Error | null) => void;
  reset: () => void;
  execute: (asyncFn: () => Promise<T>) => Promise<T | null>;
} {
  const [state, setState] = useState<AsyncState<T>>({
    isLoading: false,
    error: null,
    data: initialData,
  });

  const setLoading = useCallback((loading: boolean) => {
    setState(prev => ({ ...prev, isLoading: loading }));
  }, []);

  const setData = useCallback((data: T) => {
    setState({ isLoading: false, error: null, data });
  }, []);

  const setError = useCallback((error: Error | null) => {
    setState(prev => ({ ...prev, isLoading: false, error }));
  }, []);

  const reset = useCallback(() => {
    setState({ isLoading: false, error: null, data: initialData });
  }, [initialData]);

  const execute = useCallback(async (asyncFn: () => Promise<T>): Promise<T | null> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const result = await asyncFn();
      setState({ isLoading: false, error: null, data: result });
      return result;
    } catch (error) {
      const errorObj = error instanceof Error ? error : new Error(String(error));
      setState(prev => ({ ...prev, isLoading: false, error: errorObj }));
      return null;
    }
  }, []);

  return {
    state,
    setLoading,
    setData,
    setError,
    reset,
    execute,
  };
}

// Hook for multiple async operations
export function useMultipleAsyncState<T extends Record<string, any>>(): {
  states: Record<keyof T, AsyncState>;
  setLoading: (key: keyof T, loading: boolean) => void;
  setData: <K extends keyof T>(key: K, data: T[K]) => void;
  setError: (key: keyof T, error: Error | null) => void;
  execute: <K extends keyof T>(key: K, asyncFn: () => Promise<T[K]>) => Promise<T[K] | null>;
  isAnyLoading: boolean;
  hasAnyError: boolean;
} {
  const [states, setStates] = useState<Record<keyof T, AsyncState>>({} as Record<keyof T, AsyncState>);

  const ensureStateExists = useCallback((key: keyof T) => {
    setStates(prev => ({
      ...prev,
      [key]: prev[key] || { isLoading: false, error: null, data: null },
    }));
  }, []);

  const setLoading = useCallback((key: keyof T, loading: boolean) => {
    ensureStateExists(key);
    setStates(prev => ({
      ...prev,
      [key]: { ...prev[key], isLoading: loading },
    }));
  }, [ensureStateExists]);

  const setData = useCallback(<K extends keyof T>(key: K, data: T[K]) => {
    setStates(prev => ({
      ...prev,
      [key]: { isLoading: false, error: null, data },
    }));
  }, []);

  const setError = useCallback((key: keyof T, error: Error | null) => {
    setStates(prev => ({
      ...prev,
      [key]: { ...prev[key], isLoading: false, error },
    }));
  }, []);

  const execute = useCallback(async <K extends keyof T>(
    key: K, 
    asyncFn: () => Promise<T[K]>
  ): Promise<T[K] | null> => {
    setLoading(key, true);
    
    try {
      const result = await asyncFn();
      setData(key, result);
      return result;
    } catch (error) {
      const errorObj = error instanceof Error ? error : new Error(String(error));
      setError(key, errorObj);
      return null;
    }
  }, [setLoading, setData, setError]);

  const isAnyLoading = Object.values(states).some(state => state?.isLoading);
  const hasAnyError = Object.values(states).some(state => state?.error);

  return {
    states,
    setLoading,
    setData,
    setError,
    execute,
    isAnyLoading,
    hasAnyError,
  };
}

// Hook for retrying failed operations
export function useRetry(maxRetries: number = 3, delay: number = 1000) {
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);

  const retry = useCallback(async <T>(
    asyncFn: () => Promise<T>,
    onError?: (error: Error, attempt: number) => void
  ): Promise<T | null> => {
    if (retryCount >= maxRetries) {
      throw new Error(`Max retries (${maxRetries}) exceeded`);
    }

    setIsRetrying(true);
    
    try {
      const result = await asyncFn();
      setRetryCount(0);
      setIsRetrying(false);
      return result;
    } catch (error) {
      const errorObj = error instanceof Error ? error : new Error(String(error));
      const currentAttempt = retryCount + 1;
      
      if (onError) {
        onError(errorObj, currentAttempt);
      }

      if (currentAttempt < maxRetries) {
        setRetryCount(currentAttempt);
        
        // Exponential backoff
        const retryDelay = delay * Math.pow(2, currentAttempt - 1);
        await new Promise(resolve => setTimeout(resolve, retryDelay));
        
        setIsRetrying(false);
        return retry(asyncFn, onError);
      }
      
      setIsRetrying(false);
      throw errorObj;
    }
  }, [retryCount, maxRetries, delay]);

  const reset = useCallback(() => {
    setRetryCount(0);
    setIsRetrying(false);
  }, []);

  return {
    retry,
    reset,
    retryCount,
    isRetrying,
    canRetry: retryCount < maxRetries,
  };
}