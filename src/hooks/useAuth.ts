import { useEffect, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { ensureProfile, updateLastLogin } from '../lib/services/profile.service';
import * as authService from '../lib/services/auth.service';
import type { User, Session, AuthChangeEvent, Provider } from '@supabase/supabase-js';

// ─── Query Keys ───
export const authKeys = {
  session: ['auth', 'session'] as const,
};

// ─── Session Query ───
/**
 * Primary auth state hook using React Query as the single source of truth.
 * Subscribes to Supabase's onAuthStateChange to keep the cache in sync.
 */
export function useAuth() {
  const queryClient = useQueryClient();

  // Query: fetch the current session from Supabase
  const {
    data: sessionData,
    isLoading,
  } = useQuery({
    queryKey: authKeys.session,
    queryFn: async (): Promise<{ user: User | null; session: Session | null }> => {
      const session = await authService.getSession();
      return { user: session?.user ?? null, session };
    },
    staleTime: Infinity, // session is kept fresh via onAuthStateChange listener
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });

  // Subscribe to auth state changes and sync with React Query cache
  useEffect(() => {
    const { data: { subscription } } = authService.onAuthStateChange(
      async (event: AuthChangeEvent, session: Session | null) => {
        // Update React Query cache immediately
        queryClient.setQueryData(authKeys.session, {
          user: session?.user ?? null,
          session,
        });

        // Auto-create profile for new OAuth users and update last login
        if (event === 'SIGNED_IN' && session?.user) {
          const user = session.user;
          const provider = user.app_metadata?.provider || 'email';
          
          // Always update last login
          try {
            await updateLastLogin(user.id);
          } catch (err) {
            console.error('Failed to update last login:', err);
          }

          // Only auto-create for OAuth providers (email signups use the DB trigger)
          if (provider !== 'email') {
            try {
              const displayName = user.user_metadata?.display_name || user.user_metadata?.name || user.email?.split('@')[0] || 'User';
              const fullName = user.user_metadata?.full_name || user.user_metadata?.name || null;
              const preferredUsername = user.user_metadata?.preferred_username || user.user_metadata?.user_name || null;
              
              await ensureProfile({
                id: user.id,
                displayName,
                fullName,
                username: preferredUsername,
                email: user.email || '',
                provider,
                avatarUrl: user.user_metadata?.avatar_url || null,
                emailVerified: !!user.email_confirmed_at,
              });

              // Invalidate profile cache so it picks up the new/existing profile
              queryClient.invalidateQueries({ queryKey: ['profile'] });
            } catch (err) {
              console.error('Failed to ensure profile for OAuth user:', err);
            }
          }
        }

        // Clear all cached data on sign out
        if (event === 'SIGNED_OUT') {
          queryClient.removeQueries({ queryKey: ['profile'] });
          queryClient.removeQueries({ queryKey: ['posts'] });
          queryClient.removeQueries({ queryKey: ['dashboard'] });
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [queryClient]);

  const user = sessionData?.user ?? null;
  const session = sessionData?.session ?? null;

  // ─── Mutations ───

  const signUpMutation = useMutation({
    mutationFn: authService.signUpWithEmail,
  });

  const signInMutation = useMutation({
    mutationFn: authService.signInWithEmail,
  });

  const signInWithOAuthMutation = useMutation({
    mutationFn: authService.signInWithOAuth,
  });

  const signOutMutation = useMutation({
    mutationFn: authService.signOut,
    onSuccess: () => {
      queryClient.setQueryData(authKeys.session, { user: null, session: null });
      queryClient.clear();
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: authService.sendPasswordResetEmail,
  });

  const updatePasswordMutation = useMutation({
    mutationFn: authService.updateUserPassword,
  });

  // ─── Convenience wrappers (throw-on-error for form handlers) ───

  const signUp = useCallback(
    async (email: string, password: string, displayName?: string) => {
      return signUpMutation.mutateAsync({ email, password, displayName });
    },
    [signUpMutation]
  );

  const signIn = useCallback(
    async (email: string, password: string) => {
      return signInMutation.mutateAsync({ email, password });
    },
    [signInMutation]
  );

  const signInWithOAuth = useCallback(
    async (provider: Provider) => {
      return signInWithOAuthMutation.mutateAsync(provider);
    },
    [signInWithOAuthMutation]
  );

  const signOut = useCallback(async () => {
    return signOutMutation.mutateAsync();
  }, [signOutMutation]);

  const resetPasswordForEmail = useCallback(
    async (email: string) => {
      return resetPasswordMutation.mutateAsync(email);
    },
    [resetPasswordMutation]
  );

  const updatePassword = useCallback(
    async (newPassword: string) => {
      return updatePasswordMutation.mutateAsync(newPassword);
    },
    [updatePasswordMutation]
  );

  return {
    // State
    user,
    session,
    isLoading,
    isAuthenticated: !!session,

    // Actions
    signUp,
    signIn,
    signInWithOAuth,
    signOut,
    resetPasswordForEmail,
    updatePassword,
  };
}
