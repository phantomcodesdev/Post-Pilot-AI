import { useState } from 'react';
import { DashboardShell } from '../../components/layout/DashboardShell';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { usePostsQuery, useDeletePostMutation, useToggleFavoriteMutation } from '../../hooks/usePosts';
import { formatDate, platformMeta } from '../../lib/utils';
import { Search, Heart, Copy, Trash2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useUIStore } from '../../stores/uiStore';

export function HistoryPage() {
  const { openConfirmModal } = useUIStore();
  const [search, setSearch] = useState('');
  const [platform, setPlatform] = useState('all');
  
  const { data: posts, isLoading } = usePostsQuery({ search, platform });
  const { mutate: deletePost } = useDeletePostMutation();
  const { mutate: toggleFavorite } = useToggleFavoriteMutation();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <DashboardShell>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Content History</h1>
          <p className="text-white/50 mt-1">View and manage your generated content.</p>
        </div>
      </div>

      {/* Filters */}
      <Card className="mb-8 p-4 sm:p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <Input 
              placeholder="Search content or topics..." 
              className="pl-10 bg-white/[0.02]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select 
            className="h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white min-w-[160px] focus:outline-none focus:ring-2 focus:ring-primary-500/50"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            <option value="all">All Platforms</option>
            <option value="instagram">Instagram</option>
            <option value="linkedin">LinkedIn</option>
            <option value="twitter">Twitter</option>
            <option value="tiktok">TikTok</option>
          </select>
        </div>
      </Card>

      {/* Content List */}
      <div className="space-y-6">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <Card key={i} className="h-40 animate-pulse bg-white/[0.02]" />
            ))}
          </div>
        ) : posts?.length === 0 ? (
          <Card className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-white/20" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No content found</h3>
            <p className="text-white/50 max-w-sm">
              We couldn't find any generated posts matching your filters.
            </p>
          </Card>
        ) : (
          posts?.map((post) => {
            const meta = platformMeta[post.platform] || { label: post.platform, emoji: '📝', color: 'from-gray-500 to-gray-400' };
            
            return (
              <Card key={post.id} className="flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${meta.color} flex items-center justify-center text-lg shadow-lg`}>
                      {meta.emoji}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white capitalize">{post.topic}</h3>
                      <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
                        <span>{meta.label}</span>
                        <span>·</span>
                        <span className="capitalize">{post.tone}</span>
                        <span>·</span>
                        <span>{formatDate(post.created_at)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleFavorite({ postId: post.id, isFavorite: !post.is_favorite })}
                      className={`p-2 rounded-lg transition-colors ${post.is_favorite ? 'text-red-400 bg-red-400/10' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
                    >
                      <Heart className={`w-4 h-4 ${post.is_favorite ? 'fill-current' : ''}`} />
                    </button>
                    <button 
                      onClick={() => copyToClipboard(post.content, post.id)}
                      className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {copiedId === post.id ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button 
                      onClick={() => {
                        openConfirmModal(
                          'Delete Post',
                          'Are you sure you want to delete this post?',
                          () => deletePost(post.id)
                        );
                      }}
                      className="p-2 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5 text-white/80 whitespace-pre-wrap text-sm leading-relaxed">
                  {post.content}
                </div>
              </Card>
            );
          })
        )}
      </div>
    </DashboardShell>
  );
}
