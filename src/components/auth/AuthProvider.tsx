import React, { createContext, useContext } from "react";
import { useAuth } from "@/stores/authStore";
import { useAuthPersistence } from "@/hooks/useAuthPersistence";

// Create Auth Context
const AuthContext = createContext<ReturnType<typeof useAuth> | null>(null);

// Auth Provider Component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const auth = useAuth();
  
  // Initialize auth persistence
  useAuthPersistence();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

// Auth Hook
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  return context;
};

export default AuthProvider;