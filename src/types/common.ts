// Form validation types
export interface ValidationError {
  field: string;
  message: string;
}

export interface FormState<T = any> {
  data: T;
  errors: ValidationError[];
  isSubmitting: boolean;
  isValid: boolean;
  isDirty: boolean;
  touched: Record<string, boolean>;
}

// Loading states
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
  lastUpdated?: string;
}

export interface AsyncState<T = any> extends LoadingState {
  data: T | null;
}

// Search types
export interface SearchState {
  query: string;
  results: any[];
  isSearching: boolean;
  hasSearched: boolean;
  suggestions: string[];
  filters: Record<string, any>;
  sort: string;
  pagination: {
    page: number;
    limit: number;
    total: number;
  };
}

// Modal types
export interface ModalState {
  isOpen: boolean;
  type?: string;
  data?: any;
  title?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

// Toast notification types
export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastNotification {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
  persistent?: boolean;
  actions?: Array<{
    label: string;
    action: () => void;
  }>;
}

// Theme types
export type ThemeMode = "light" | "dark" | "system";

export interface ThemeState {
  mode: ThemeMode;
  primaryColor: string;
  fontSize: "sm" | "md" | "lg";
  reduced_motion: boolean;
}

// User preferences
export interface UserPreferences {
  theme: ThemeState;
  language: string;
  currency: string;
  timezone: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    marketing: boolean;
  };
  privacy: {
    profileVisibility: "public" | "private";
    showOnlineStatus: boolean;
    allowDataCollection: boolean;
  };
}

// File upload types
export interface FileUpload {
  file: File;
  progress: number;
  status: "pending" | "uploading" | "success" | "error";
  url?: string;
  error?: string;
}

export interface ImageUploadResponse {
  public_id: string;
  url: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
}

// Component props types
export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}

export interface ButtonProps extends ComponentProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

export interface InputProps extends ComponentProps {
  type?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  label?: string;
  helperText?: string;
  onChange?: (value: string) => void;
}

// Utility types
export type Nullable<T> = T | null;
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Status types
export type Status = "idle" | "loading" | "success" | "error";

// Generic response wrapper
export interface ResponseWrapper<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  meta?: {
    timestamp: string;
    requestId: string;
    version: string;
  };
}

// Navigation types
export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
  badge?: string | number;
  children?: NavigationItem[];
  isActive?: boolean;
  isExpanded?: boolean;
  permissions?: string[];
}

// Filter types
export interface FilterOption {
  label: string;
  value: string | number;
  count?: number;
  disabled?: boolean;
}

export interface FilterGroup {
  id: string;
  label: string;
  type: "checkbox" | "radio" | "range" | "select" | "search";
  options?: FilterOption[];
  min?: number;
  max?: number;
  step?: number;
  value?: any;
  multiple?: boolean;
  collapsible?: boolean;
  defaultExpanded?: boolean;
}