import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";
import { ROUTES } from "@/constants";

// Error Handling Components
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { GlobalErrorHandler } from "@/components/error/GlobalErrorHandler";
import { NotFoundPage } from "@/components/error/ErrorPages";

// Auth Components
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { AdminRoute } from "@/components/auth/AdminRoute";
import { useAuthPersistence } from "@/hooks/useAuthPersistence";

// Layout Components
import Layout from "@/components/layout/Layout";
import { AdminLayout } from "@/layouts/AdminLayout";

// Pages
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import ProductsPage from "@/pages/ProductsPage";
import ProductDetailPage from "@/pages/ProductDetailPage";
import SearchResultsPage from "@/pages/SearchResultsPage";
import CategoriesPage from "@/pages/CategoriesPage";
import DealsPage from "@/pages/DealsPage";
import NewArrivalsPage from "@/pages/NewArrivalsPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import CartPage from "@/pages/CartPage";
import WishlistPage from "@/pages/WishlistPage";
import CheckoutPage from "@/pages/CheckoutPage";
import AccountPage from "@/pages/AccountPage";
import { UnauthorizedPage } from "@/pages/UnauthorizedPage";

// Admin Pages
import { AdminDashboard, AdminProducts, AdminOrders, AdminUsers, AdminCoupons, AdminBanners } from "@/pages/admin";
import { AdminAnalytics } from "@/pages/admin/AdminAnalytics";
import { SalesReport } from "@/pages/admin/SalesReport";
import { ProductReport } from "@/pages/admin/ProductReport";
import { CustomerReport } from "@/pages/admin/CustomerReport";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: (failureCount, error: any) => {
        if (error?.status === 404) return false;
        return failureCount < 3;
      },
    },
  },
});

// App Component with Auth Persistence
const AppContent = () => {
  // Initialize auth persistence
  useAuthPersistence();

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Public Auth Routes */}
        <Route
          path={ROUTES.LOGIN}
          element={
            <ProtectedRoute requireAuth={false}>
              <LoginPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.REGISTER}
          element={
            <ProtectedRoute requireAuth={false}>
              <RegisterPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.FORGOT_PASSWORD}
          element={
            <ProtectedRoute requireAuth={false}>
              <ForgotPasswordPage />
            </ProtectedRoute>
          }
        />
        
        {/* Main App Routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path={ROUTES.PRODUCTS} element={<ProductsPage />} />
          <Route path={ROUTES.PRODUCT_DETAIL} element={<ProductDetailPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path={ROUTES.CATEGORIES} element={<CategoriesPage />} />
          <Route path={ROUTES.DEALS} element={<DealsPage />} />
          <Route path={ROUTES.NEW_ARRIVALS} element={<NewArrivalsPage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          
          {/* Protected Routes */}
          <Route path={ROUTES.CART} element={<CartPage />} />
          <Route path={ROUTES.WISHLIST} element={<WishlistPage />} />
          <Route
            path={ROUTES.CHECKOUT}
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account/*"
            element={
              <ProtectedRoute>
                <AccountPage />
              </ProtectedRoute>
            }
          />
          
          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="sales-report" element={<SalesReport />} />
            <Route path="product-report" element={<ProductReport />} />
            <Route path="customer-report" element={<CustomerReport />} />
            <Route path="products/*" element={<AdminProducts />} />
            <Route path="orders/*" element={<AdminOrders />} />
            <Route path="users/*" element={<AdminUsers />} />
            <Route path="coupons/*" element={<AdminCoupons />} />
            <Route path="banners/*" element={<AdminBanners />} />
          </Route>
        </Route>
        
        {/* Unauthorized page */}
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        
        {/* 404 Route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
};

const App = () => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <GlobalErrorHandler>
            <AppContent />
          </GlobalErrorHandler>
          
          {/* Global Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "#363636",
                color: "#fff",
              },
            }}
          />
        </Router>
        
        {/* React Query Devtools */}
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;