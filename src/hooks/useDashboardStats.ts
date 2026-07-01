import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

interface DashboardStats {
  totalPosts: number;
  favoritesCount: number;
  thisMonthPosts: number;
  totalTokensUsed: number;
}

export function useDashboardStatsQuery() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['dashboard', 'stats', user?.id],
    queryFn: async (): Promise<DashboardStats> => {
      if (!user) return { totalPosts: 0, favoritesCount: 0, thisMonthPosts: 0, totalTokensUsed: 0 };

      // Fetch total posts count
      const { count: totalPosts } = await supabase
        .from('generated_posts')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      // Fetch favorites count
      const { count: favoritesCount } = await supabase
        .from('generated_posts')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('is_favorite', true);

      // Fetch this month's posts
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);

      const { count: thisMonthPosts } = await supabase
        .from('generated_posts')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .gte('created_at', startOfMonth.toISOString());

      // Fetch total tokens used
      const { data: usageData } = await supabase
        .from('usage_history')
        .select('tokens_used')
        .eq('user_id', user.id);

      const totalTokensUsed = usageData?.reduce((sum, row) => sum + (row.tokens_used || 0), 0) ?? 0;

      return {
        totalPosts: totalPosts ?? 0,
        favoritesCount: favoritesCount ?? 0,
        thisMonthPosts: thisMonthPosts ?? 0,
        totalTokensUsed,
      };
    },
    enabled: !!user,
  });
}

export function useRecentPostsQuery(limit = 5) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['dashboard', 'recent', user?.id, limit],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from('generated_posts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data ?? [];
    },
    enabled: !!user,
  });
}
