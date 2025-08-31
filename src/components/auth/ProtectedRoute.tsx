import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/stores/authStore";
import { ROUTES } from "@/constants";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  requireEmailVerified?: boolean;
  redirectTo?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  requireAdmin = false,
  requireEmailVerified = false,
  redirectTo,
}) => {
  const { isAuthenticated, user, isLoading } = useAuth();
  const location = useLocation();

  // Show loading while checking auth status
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Check authentication requirement
  if (requireAuth && !isAuthenticated) {
    // Save the attempted location for redirect after login
    return (
      <Navigate
        to={redirectTo || ROUTES.LOGIN}
        state={{ from: location }}
        replace
      />
    );
  }

  // Check admin requirement
  if (requireAdmin && (!user || user.role !== "admin")) {
    return (
      <Navigate
        to={redirectTo || ROUTES.HOME}
        replace
      />
    );
  }

  // Check email verification requirement
  if (requireEmailVerified && (!user || !user.isEmailVerified)) {
    return (
      <Navigate
        to={redirectTo || "/auth/verify-email"}
        replace
      />
    );
  }

  // If user is authenticated and trying to access auth pages, redirect to home
  if (!requireAuth && isAuthenticated && location.pathname.startsWith("/auth")) {
    return (
      <Navigate
        to={ROUTES.HOME}
        replace
      />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;