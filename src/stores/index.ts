// Auth Store
export { useAuthStore, useAuth } from "./authStore";

// Re-export for convenience
import { useAuthStore } from "./authStore";

export const stores = {
  auth: useAuthStore,
} as const;

export default stores;