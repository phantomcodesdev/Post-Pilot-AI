import { type ReactNode, useState } from 'react';
import { Sidebar } from './Sidebar';
import { Menu, X, Bell } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { useProfileQuery } from '../../hooks/useProfile';
import { useAuth } from '../../hooks/useAuth';
import { getInitials } from '../../lib/utils';

export function DashboardShell({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: profile } = useProfileQuery();
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
      <Sidebar />
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-[#0b0f19]/90 backdrop-blur-md sticky top-0 z-40">
        <Link to="/" className="text-lg font-['Sora'] font-bold tracking-[-0.03em] text-white flex items-center gap-2">
          <Logo className="w-6 h-6 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]" />
          <span>Post Pilot <span className="text-primary-500">AI</span></span>
        </Link>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-white/70 hover:text-white">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Main Content Wrapper */}
      <div className="md:pl-64 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="hidden md:flex items-center justify-between h-20 px-8 border-b border-white/5 glass sticky top-0 z-30">
          <div className="flex-1"></div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-[#0b0f19]"></span>
            </button>
            <div className="w-px h-6 bg-white/10 mx-2"></div>
            <div className="relative group">
              <Link to="/dashboard/profile" className="flex items-center gap-3 hover:bg-white/5 p-1 pr-3 rounded-full transition-all border border-transparent hover:border-white/10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary-500 to-indigo-500 flex items-center justify-center text-sm font-medium overflow-hidden">
                  {profile?.avatar_url ? (
                    <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    getInitials(profile?.display_name)
                  )}
                </div>
                <span className="text-sm font-medium text-white/80">{profile?.display_name || 'User'}</span>
              </Link>
              {/* Dropdown Menu (hover based for now) */}
              <div className="absolute right-0 top-full mt-2 w-48 glass rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all pointer-events-none group-hover:pointer-events-auto border border-white/10 overflow-hidden">
                <div className="p-2 flex flex-col">
                  <Link to="/dashboard/profile" className="px-4 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white rounded-lg transition-colors text-left">Profile</Link>
                  <Link to="/dashboard/settings" className="px-4 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white rounded-lg transition-colors text-left">Settings</Link>
                  <div className="h-px bg-white/10 my-1"></div>
                  <button onClick={handleSignOut} className="px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-left">Log Out</button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
