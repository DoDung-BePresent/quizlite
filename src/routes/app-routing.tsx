/**
 * Node modules
 */
import { Spin } from 'antd';
import { createBrowserRouter, RouterProvider } from 'react-router';

/**
 * Hooks
 */
import { useAuth } from '@/hooks/use-auth';

/**
 * Components
 */
import { ProtectedRoute } from './components/protected-route';

/**
 * Pages
 */
import HomePage from '@/pages/home-page';
import LoginPage from '@/pages/auth/login-page';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <HomePage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
]);

const AppRouting = () => {
  const { isLoadingUser } = useAuth();

  if (isLoadingUser) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <Spin size='large' />
      </div>
    );
  }

  return <RouterProvider router={router} />;
};

export default AppRouting;
