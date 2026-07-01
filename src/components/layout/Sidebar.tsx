import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  History, 
  Settings, 
  LogOut,
  Sparkles,
  Heart
} from 'lucide-react';
import { cn } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { useAuth } from '../../hooks/useAuth';
import { useDashboardStatsQuery } from '../../hooks/useDashboardStats';
import { useProfileQuery } from '../../hooks/useProfile';

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const { data: stats } = useDashboardStatsQuery();
  const { data: profile } = useProfileQuery();
  
  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'AI Generator', path: '/dashboard/generator', icon: Sparkles },
    { name: 'History', path: '/dashboard/history', icon: History },
    { name: 'Favorites', path: '/dashboard/favorites', icon: Heart },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const planLimits = {
    starter: 5000,
    pro: 100000,
    enterprise: 9999999
  };

  const currentPlan = profile?.plan || 'starter';
  const limit = planLimits[currentPlan];
  const wordsGenerated = stats?.totalTokensUsed ? Math.round(stats.totalTokensUsed * 0.75) : 0; // rough words approximation
  const usagePercentage = Math.min(100, Math.round((wordsGenerated / limit) * 100));

  return (
    <aside className="w-64 fixed top-0 left-0 bottom-0 border-r border-white/5 bg-[#0b0f19]/95 backdrop-blur-xl z-40 hidden md:flex flex-col">
      <div className="p-6">
        <Link to="/" className="flex items-center gap-2 group">
          <Logo className="w-8 h-8 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]" />
          <span className="text-xl font-['Sora'] font-bold tracking-[-0.03em] text-white">Post Pilot <span className="text-primary-500">AI</span></span>
        </Link>
      </div>
      
      <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4 px-2">Main Menu</div>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 group",
                isActive 
                  ? "bg-primary-500/10 text-primary-400" 
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary-400" : "text-white/40 group-hover:text-white/70")} />
              {item.name}
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
              )}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/5">
        <div className="glass rounded-xl p-4 mb-4">
          <div className="text-sm font-medium text-white mb-2 capitalize">{currentPlan} Plan</div>
          <div className="w-full bg-white/10 rounded-full h-1.5 mb-2">
            <div className="bg-gradient-to-r from-primary-500 to-indigo-500 h-1.5 rounded-full transition-all duration-500" style={{ width: `${usagePercentage}%` }}></div>
          </div>
          <div className="text-xs text-white/50">
            {wordsGenerated.toLocaleString()} / {limit.toLocaleString()} words generated
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white transition-all duration-300 group"
        >
          <LogOut className="w-5 h-5 text-white/40 group-hover:text-white/70" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
