import { authService } from '@/services/auth-service';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export const useAuth = () => {
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading: isLoadingUser,
    isError,
    error,
  } = useQuery({
    queryKey: ['user'],
    queryFn: authService.getUser,
    staleTime: Infinity,
    retry: false,
  });

  const { mutate: loginWithGoogle, isPending: isLoggingIn } = useMutation({
    mutationFn: authService.signInWithGoogle,
  });

  const { mutate: logout, isPending: isLoggingOut } = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.clear();
    },
  });

  return {
    user,
    isLoadingUser,
    isAuthenticated: !!user && !isLoadingUser,
    isError,
    error,
    loginWithGoogle,
    isLoggingIn,
    logout,
    isLoggingOut,
  };
};
