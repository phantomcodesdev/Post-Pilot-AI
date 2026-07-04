import { DashboardShell } from '../components/layout/DashboardShell';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Sparkles, TrendingUp, Users, Activity, ArrowUpRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDashboardStatsQuery, useRecentPostsQuery } from '../hooks/useDashboardStats';
import { useProfileQuery } from '../hooks/useProfile';
import { platformMeta, formatDate } from '../lib/utils';

export function Dashboard() {
  const { data: stats } = useDashboardStatsQuery();
  const { data: recentPosts } = useRecentPostsQuery(5);
  const { data: profile } = useProfileQuery();

  const displayStats = [
    { label: 'Total Generations', value: stats?.totalPosts || 0, trend: '+14%', icon: Sparkles, color: 'from-blue-500 to-cyan-500' },
    { label: 'Favorited Posts', value: stats?.favoritesCount || 0, trend: '—', icon: Activity, color: 'from-violet-500 to-purple-500' },
    { label: 'Tokens Used', value: stats?.totalTokensUsed?.toLocaleString() || 0, trend: '+22%', icon: TrendingUp, color: 'from-emerald-500 to-teal-500' },
    { label: 'This Month', value: stats?.thisMonthPosts || 0, trend: '—', icon: Users, color: 'from-amber-500 to-orange-500' },
  ];

  const chartData = [40, 55, 45, 70, 60, 80, 65, 90, 75, 85, 70, 95];
  const chartLabels = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  return (
    <DashboardShell>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Overview</h1>
          <p className="text-white/50 mt-1">Welcome back, {profile?.display_name?.split(' ')[0] || 'User'} 👋 Here's what's happening today.</p>
        </div>
        <Link to="/dashboard/generator">
          <Button className="gap-2">
            <Sparkles className="w-4 h-4" />
            New Generation
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {displayStats.map((stat, i) => (
          <Card key={i} className="flex flex-col relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 opacity-[0.07] group-hover:opacity-[0.12] group-hover:scale-110 transition-all duration-500">
              <stat.icon className="w-24 h-24 text-white" />
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-white/50">{stat.label}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 ${stat.trend.startsWith('+') ? 'text-green-400 bg-green-400/10' : 'text-white/40 bg-white/5'}`}>
                {stat.trend.startsWith('+') && <ArrowUpRight className="w-3 h-3" />}
                {stat.trend}
              </span>
            </div>
            <div className="text-3xl font-bold text-white relative z-10 mb-3">{stat.value}</div>
            <div className={`w-full h-1 bg-gradient-to-r ${stat.color} rounded-full opacity-50`}></div>
          </Card>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Chart Card */}
          <Card>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-white">Generation Volume</h3>
                <p className="text-sm text-white/40 mt-0.5">Monthly word generation over the past year</p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <button className="px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-400 border border-primary-500/20 font-medium">12M</button>
                <button className="px-3 py-1.5 rounded-lg text-white/40 hover:bg-white/5 transition-colors font-medium">6M</button>
                <button className="px-3 py-1.5 rounded-lg text-white/40 hover:bg-white/5 transition-colors font-medium">30D</button>
              </div>
            </div>
            {/* Simple Bar Chart */}
            <div className="flex items-end gap-2 sm:gap-3 h-56 px-1">
              {chartData.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-gradient-to-t from-primary-500/50 to-primary-400/20 rounded-t-md hover:from-primary-500/70 hover:to-primary-400/40 transition-all duration-300 cursor-pointer relative group/bar" 
                    style={{ height: `${h}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white/10 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap backdrop-blur-md">
                      {Math.round(h * 1.2)}k words
                    </div>
                  </div>
                  <span className="text-[10px] sm:text-xs text-white/30">{chartLabels[i]}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card>
            <h3 className="text-lg font-bold text-white mb-6">Quick Start Templates</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Blog Post Writer', desc: 'Generate SEO optimized long-form content.', emoji: '📝' },
                { title: 'Social Media Posts', desc: 'Create engaging content for Twitter & LinkedIn.', emoji: '📱' },
                { title: 'Product Descriptions', desc: 'Write compelling e-commerce copy.', emoji: '🛍️' },
                { title: 'Email Sequences', desc: 'High-converting sales email templates.', emoji: '✉️' }
              ].map((template, i) => (
                <Link key={i} to="/dashboard/generator">
                  <div className="p-5 rounded-xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all cursor-pointer group h-full">
                    <div className="text-2xl mb-3">{template.emoji}</div>
                    <h4 className="font-semibold text-white group-hover:text-primary-400 transition-colors">{template.title}</h4>
                    <p className="text-sm text-white/40 mt-1.5 leading-relaxed">{template.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column — Activity */}
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/40" />
                Recent Generations
              </h3>
              <Link to="/dashboard/history" className="text-sm text-primary-400 hover:text-primary-300 font-medium transition-colors">View All</Link>
            </div>
            <div className="space-y-5 flex-1">
              {!recentPosts?.length ? (
                <div className="text-sm text-white/40 text-center py-8">No recent activity</div>
              ) : (
                recentPosts.map((post) => {
                  const meta = platformMeta[post.platform] || { label: post.platform };
                  return (
                    <div key={post.id} className="flex items-start gap-3 group/item hover:bg-white/[0.02] -mx-2 px-2 py-2 rounded-xl transition-colors cursor-pointer">
                      <div className="w-2 h-2 rounded-full mt-2 shrink-0 bg-emerald-500" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white/90 truncate">{post.topic}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-white/40">{meta.label}</span>
                          <span className="text-xs text-white/20">·</span>
                          <span className="text-xs text-white/40">{formatDate(post.created_at)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
