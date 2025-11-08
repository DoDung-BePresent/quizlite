/**
 * Node modules
 */
import { Navigate } from 'react-router';

/**
 * Hooks
 */
import { useAuth } from '@/hooks/use-auth';

export const ProtectedRoute = ({
  children,
}: {
  children: React.JSX.Element;
}) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return (
      <Navigate
        to='/login'
        replace
      />
    );
  }
  return children;
};
