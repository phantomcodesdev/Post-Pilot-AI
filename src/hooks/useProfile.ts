import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';
import type { Profile } from '../lib/database.types';

export function useProfileQuery() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async (): Promise<Profile | null> => {
      if (!user) return null;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) {
        // PGRST116 = no rows found
        if (error.code === 'PGRST116') {
          // Check if this is a new user (within the last 60 seconds) to handle the signup race condition
          const isNewUser = new Date().getTime() - new Date(user.created_at || '').getTime() < 60000;
          
          if (isNewUser) {
            return {
              id: user.id,
              display_name: user.user_metadata?.display_name || user.email?.split('@')[0] || 'User',
              full_name: user.user_metadata?.full_name || null,
              username: user.user_metadata?.preferred_username || null,
              email: user.email || null,
              avatar_url: null,
              provider: user.app_metadata?.provider || 'email',
              email_verified: !!user.email_confirmed_at,
              last_login_at: new Date().toISOString(),
              plan: 'starter' as const,
              created_at: user.created_at || new Date().toISOString(),
              updated_at: new Date().toISOString(),
            };
          } else {
            // Profile is missing and user is not new -> Account was deleted from database
            // Force a sign out to clear the stale local session. Catch errors (like 'user not found') 
            // so we guarantee the redirect happens.
            await supabase.auth.signOut().catch(() => {});
            
            // Clear any local storage auth items just in case
            for (const key of Object.keys(localStorage)) {
              if (key.startsWith('sb-') && key.endsWith('-auth-token')) {
                localStorage.removeItem(key);
              }
            }
            
            window.location.href = '/login';
            throw new Error('Account no longer exists');
          }
        }
        throw error;
      }
      return data;
    },
    enabled: !!user,
  });
}

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (updates: { display_name?: string; username?: string; avatar_url?: string }) => {
      if (!user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['profile', user?.id], data);
    },
  });
}

export function useDeleteAccountMutation() {
  const { signOut } = useAuth();

  return useMutation({
    mutationFn: async () => {
      // Sign out first — full account deletion would require a server-side function
      // with service role key. For now, sign out and clear local data.
      await signOut();
    },
  });
}
