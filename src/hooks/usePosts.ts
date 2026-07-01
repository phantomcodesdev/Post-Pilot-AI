import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';
import type { GeneratedPost, InsertPost } from '../lib/database.types';

// ─── Query Keys ───
const postKeys = {
  all: ['posts'] as const,
  list: (filters?: { platform?: string; search?: string; favoritesOnly?: boolean }) =>
    [...postKeys.all, 'list', filters] as const,
  detail: (id: string) => [...postKeys.all, 'detail', id] as const,
};

// ─── Fetch Posts ───
interface PostFilters {
  platform?: string;
  search?: string;
  favoritesOnly?: boolean;
}

export function usePostsQuery(filters?: PostFilters) {
  const { user } = useAuth();

  return useQuery({
    queryKey: postKeys.list(filters),
    queryFn: async (): Promise<GeneratedPost[]> => {
      if (!user) return [];

      let query = supabase
        .from('generated_posts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (filters?.platform && filters.platform !== 'all') {
        query = query.eq('platform', filters.platform as 'instagram' | 'linkedin' | 'twitter' | 'tiktok');
      }

      if (filters?.favoritesOnly) {
        query = query.eq('is_favorite', true);
      }

      if (filters?.search) {
        query = query.or(`topic.ilike.%${filters.search}%,content.ilike.%${filters.search}%`);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data ?? [];
    },
    enabled: !!user,
  });
}

// ─── Save Post ───
export function useSavePostMutation() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (post: Omit<InsertPost, 'user_id'>) => {
      if (!user) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('generated_posts')
        .insert({ ...post, user_id: user.id })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

// ─── Delete Post ───
export function useDeletePostMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: string) => {
      const { error } = await supabase.from('generated_posts').delete().eq('id', postId);
      if (error) throw error;
    },
    onMutate: async (postId) => {
      // Optimistic update — remove from cache immediately
      await queryClient.cancelQueries({ queryKey: postKeys.all });

      const previousPosts = queryClient.getQueriesData<GeneratedPost[]>({ queryKey: postKeys.all });

      queryClient.setQueriesData<GeneratedPost[]>({ queryKey: postKeys.all }, (old) =>
        old?.filter((p) => p.id !== postId)
      );

      return { previousPosts };
    },
    onError: (_err, _postId, context) => {
      // Rollback on error
      if (context?.previousPosts) {
        for (const [key, data] of context.previousPosts) {
          queryClient.setQueryData(key, data);
        }
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

// ─── Toggle Favorite ───
export function useToggleFavoriteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, isFavorite }: { postId: string; isFavorite: boolean }) => {
      const { error } = await supabase
        .from('generated_posts')
        .update({ is_favorite: isFavorite })
        .eq('id', postId);
      if (error) throw error;
    },
    onMutate: async ({ postId, isFavorite }) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: postKeys.all });

      queryClient.setQueriesData<GeneratedPost[]>({ queryKey: postKeys.all }, (old) =>
        old?.map((p) => (p.id === postId ? { ...p, is_favorite: isFavorite } : p))
      );
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

// ─── Track Usage ───
export function useTrackUsageMutation() {
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (params: { action: string; tokensUsed: number; platform: string }) => {
      if (!user) throw new Error('Not authenticated');

      const { error } = await supabase.from('usage_history').insert({
        user_id: user.id,
        action: params.action,
        tokens_used: params.tokensUsed,
        platform: params.platform,
      });
      if (error) throw error;
    },
  });
}
