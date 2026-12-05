'use client';
import { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import type { ReactNode } from 'react';
import { checkSession } from './lib/api/auth';
import getCurrentUser from './lib/api/currentUser';
import { useAuthStore } from './store/authStore';
export interface ProvidersProps {
  children: ReactNode;
}
export default function Providers({ children }: ProvidersProps) {
  const setUser = useAuthStore(state => state.setUser);
  const finishLoading = useAuthStore(state => state.finishLoading);
  const clearUser = useAuthStore(state => state.clearUser);
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: false,
          },
        },
      })
  );
  useEffect(() => {
    const initAuth = async () => {
      try {
        const { isSessionActive } = await checkSession();
        if (isSessionActive) {
          const user = await getCurrentUser();
          setUser(user);
        } else {
          clearUser();
        }
      } catch (error) {
        console.error(error);
        clearUser();
      } finally {
        finishLoading();
      }
    };
    initAuth();
  }, [setUser, finishLoading, clearUser]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="top-left" />
    </QueryClientProvider>
  );
}
