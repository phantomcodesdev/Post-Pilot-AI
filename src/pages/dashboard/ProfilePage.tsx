import { DashboardShell } from '../../components/layout/DashboardShell';
import { Card } from '../../components/ui/Card';
import { useProfileQuery } from '../../hooks/useProfile';
import { useDashboardStatsQuery } from '../../hooks/useDashboardStats';
import { useAuth } from '../../hooks/useAuth';
import { formatDate, getInitials } from '../../lib/utils';
import { Sparkles, Clock, ShieldCheck, CheckCircle, XCircle, Key } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ProfilePage() {
  const { data: profile, isLoading: isProfileLoading } = useProfileQuery();
  const { data: stats, isLoading: isStatsLoading } = useDashboardStatsQuery();
  const { user } = useAuth();

  if (isProfileLoading || isStatsLoading) {
    return (
      <DashboardShell>
        <div className="animate-pulse space-y-8">
          <div className="h-40 bg-white/[0.02] rounded-xl border border-white/5"></div>
          <div className="h-64 bg-white/[0.02] rounded-xl border border-white/5"></div>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Profile</h1>
          <p className="text-white/50 mt-1">View your profile and usage details.</p>
        </div>
        <Link
          to="/dashboard/settings"
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-colors"
        >
          Edit Settings
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 flex flex-col items-center text-center p-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary-500 to-indigo-500 flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-lg shadow-primary-500/20">
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="Avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              getInitials(profile?.display_name)
            )}
          </div>
          <h2 className="text-xl font-bold text-white">{profile?.display_name || 'User'}</h2>
          <p className="text-white/50 text-sm mt-1">{user?.email}</p>
          {profile?.username && <p className="text-primary-400 font-medium text-sm mt-1">@{profile.username}</p>}
          
          <div className="mt-6 flex flex-col w-full gap-2 text-sm">
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5">
              <span className="text-white/50 flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> Plan</span>
              <span className="font-semibold text-primary-400 capitalize">{profile?.plan}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5">
              <span className="text-white/50 flex items-center gap-2"><Key className="w-4 h-4"/> Provider</span>
              <span className="text-white/90 capitalize">{profile?.provider}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5">
              <span className="text-white/50 flex items-center gap-2">
                {profile?.email_verified ? <CheckCircle className="w-4 h-4 text-emerald-400"/> : <XCircle className="w-4 h-4 text-red-400"/>} 
                Email
              </span>
              <span className="text-white/90">{profile?.email_verified ? 'Verified' : 'Unverified'}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5">
              <span className="text-white/50 flex items-center gap-2"><Clock className="w-4 h-4"/> Member Since</span>
              <span className="text-white/90">{formatDate(profile?.created_at || new Date())}</span>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <div className="flex items-center gap-2 border-b border-white/5 pb-4 mb-6">
            <Sparkles className="w-5 h-5 text-white/50" />
            <h3 className="font-semibold text-white">Lifetime Usage</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-sm text-white/40 mb-1">Total Posts Generated</div>
              <div className="text-3xl font-bold text-white">{stats?.totalPosts || 0}</div>
            </div>
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-sm text-white/40 mb-1">Total Tokens Used</div>
              <div className="text-3xl font-bold text-white">{stats?.totalTokensUsed?.toLocaleString() || 0}</div>
            </div>
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-sm text-white/40 mb-1">Posts This Month</div>
              <div className="text-3xl font-bold text-white">{stats?.thisMonthPosts || 0}</div>
            </div>
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5">
              <div className="text-sm text-white/40 mb-1">Favorited Posts</div>
              <div className="text-3xl font-bold text-white">{stats?.favoritesCount || 0}</div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardShell>
  );
}
