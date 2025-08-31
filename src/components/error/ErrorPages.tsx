import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { AlertTriangle, Home, RefreshCw, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ErrorPageProps {
  title?: string;
  message?: string;
  showRetry?: boolean;
  showHome?: boolean;
  showBack?: boolean;
  onRetry?: () => void;
}

export function ErrorPage({
  title = 'Something went wrong',
  message = 'We encountered an unexpected error. Please try again later.',
  showRetry = true,
  showHome = true,
  showBack = false,
  onRetry,
}: ErrorPageProps) {
  const navigate = useNavigate();

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  const handleGoHome = () => {
    navigate('/');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <Card className="max-w-md w-full text-center">
        <div className="p-6">
          <div className="w-16 h-16 mx-auto mb-4 text-red-500">
            <AlertTriangle className="w-full h-full" />
          </div>
          
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {title}
          </h2>
          
          <p className="text-gray-600 mb-6">
            {message}
          </p>

          <div className="space-y-3">
            {showRetry && (
              <Button 
                onClick={handleRetry}
                className="w-full"
                leftIcon={<RefreshCw className="w-4 h-4" />}
              >
                Try Again
              </Button>
            )}
            
            {showBack && (
              <Button 
                onClick={handleGoBack}
                variant="outline"
                className="w-full"
                leftIcon={<ArrowLeft className="w-4 h-4" />}
              >
                Go Back
              </Button>
            )}
            
            {showHome && (
              <Button 
                onClick={handleGoHome}
                variant="outline"
                className="w-full"
                leftIcon={<Home className="w-4 h-4" />}
              >
                Go to Homepage
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}

// 404 Not Found Page
export function NotFoundPage() {
  return (
    <ErrorPage
      title="Page Not Found"
      message="The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL."
      showRetry={false}
      showBack={true}
      showHome={true}
    />
  );
}

// 500 Internal Server Error Page
export function ServerErrorPage() {
  return (
    <ErrorPage
      title="Server Error"
      message="We're experiencing technical difficulties. Our team has been notified and is working to fix the issue."
      showRetry={true}
      showHome={true}
    />
  );
}

// Network Error Page
export function NetworkErrorPage({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorPage
      title="Connection Problem"
      message="Unable to connect to our servers. Please check your internet connection and try again."
      showRetry={true}
      showHome={true}
      onRetry={onRetry}
    />
  );
}

// Unauthorized Page
export function UnauthorizedPage() {
  return (
    <ErrorPage
      title="Access Denied"
      message="You don't have permission to access this page. Please contact support if you believe this is an error."
      showRetry={false}
      showBack={true}
      showHome={true}
    />
  );
}

// Maintenance Page
export function MaintenancePage() {
  return (
    <ErrorPage
      title="Under Maintenance"
      message="We're currently performing scheduled maintenance. Please check back in a few minutes."
      showRetry={true}
      showHome={false}
    />
  );
}