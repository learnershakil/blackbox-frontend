import axios from "axios";
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from "axios";
import type { ApiResponse, ApiError } from "@/types";
import { API_BASE_URL } from "@/constants";
import { apiErrorHandler, RetryManager } from "@/utils/errorHandling";

// Create axios instance
const createApiClient = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true, // For HTTP-only cookies
  });

  // Request interceptor
  instance.interceptors.request.use(
    (config) => {
      // Add auth token if available
      const token = localStorage.getItem("auth_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      // Add request timestamp for debugging
      config.metadata = { startTime: new Date() };

      // Log request in development
      if (import.meta.env.DEV) {
        console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`, {
          params: config.params,
          data: config.data,
        });
      }

      return config;
    },
    (error) => {
      if (import.meta.env.DEV) {
        console.error("❌ Request Error:", error);
      }
      return Promise.reject(error);
    }
  );

  // Response interceptor
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // Calculate request duration
      const startTime = response.config.metadata?.startTime?.getTime() || 0;
      const duration = startTime ? new Date().getTime() - startTime : 0;

      // Log response in development
      if (import.meta.env.DEV) {
        console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, {
          status: response.status,
          duration: `${duration}ms`,
          data: response.data,
        });
      }

      return response;
    },
    (error: AxiosError<ApiError>) => {
      const startTime = error.config?.metadata?.startTime?.getTime() || 0;
      const duration = startTime ? new Date().getTime() - startTime : 0;

      // Log error in development
      if (import.meta.env.DEV) {
        console.error(`❌ API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url}`, {
          status: error.response?.status,
          duration: `${duration}ms`,
          error: error.response?.data,
        });
      }

      // Use the centralized error handler
      const apiError = apiErrorHandler.handleError(error);
      return Promise.reject(apiError);
    }
  );

  return instance;
};

// Create the API client instance
export const apiClient = createApiClient();

// Helper functions for making requests
export const api = {
  get: <T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    apiClient.get(url, config).then((response) => response.data),

  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    apiClient.post(url, data, config).then((response) => response.data),

  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    apiClient.put(url, data, config).then((response) => response.data),

  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    apiClient.patch(url, data, config).then((response) => response.data),

  delete: <T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    apiClient.delete(url, config).then((response) => response.data),
};

// Enhanced API methods with retry functionality
export const apiWithRetry = {
  get: <T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    RetryManager.withRetry(() => api.get<T>(url, config)),

  post: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    RetryManager.withRetry(() => api.post<T>(url, data, config)),

  put: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    RetryManager.withRetry(() => api.put<T>(url, data, config)),

  patch: <T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    RetryManager.withRetry(() => api.patch<T>(url, data, config)),

  delete: <T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> =>
    RetryManager.withRetry(() => api.delete<T>(url, config)),
};

// Utility functions
export const setAuthToken = (token: string) => {
  localStorage.setItem("auth_token", token);
  apiClient.defaults.headers.Authorization = `Bearer ${token}`;
};

export const clearAuthToken = () => {
  localStorage.removeItem("auth_token");
  delete apiClient.defaults.headers.Authorization;
};

export const getAuthToken = (): string | null => {
  return localStorage.getItem("auth_token");
};

// File upload helper
export const uploadFile = async (file: File, uploadUrl?: string): Promise<ApiResponse<any>> => {
  const formData = new FormData();
  formData.append("file", file);

  return apiClient.post(uploadUrl || "/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: (progressEvent) => {
      const percentCompleted = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
      // You can emit progress events here if needed
      console.log(`Upload Progress: ${percentCompleted}%`);
    },
  }).then((response) => response.data);
};

// Health check
export const healthCheck = async (): Promise<boolean> => {
  try {
    await api.get("/health");
    return true;
  } catch {
    return false;
  }
};

// Type declaration for axios config metadata
declare module "axios" {
  interface AxiosRequestConfig {
    metadata?: {
      startTime: Date;
    };
  }
}