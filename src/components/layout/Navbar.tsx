import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { useAuth } from '../../hooks/useAuth';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const isDashboard = location.pathname.startsWith('/dashboard');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isDashboard) return null; // Dashboard has its own layout shell

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Logo className="w-10 h-10 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] group-hover:drop-shadow-[0_6px_12px_rgba(0,0,0,1)] transition-all" />
          <span className="text-xl font-['Sora'] font-bold tracking-[-0.03em] text-white">Post Pilot <span className="text-primary-500">AI</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6 text-sm font-medium text-white/70">
            <Link to="#features" className="hover:text-white transition-colors">Features</Link>
            <Link to="#pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link to="#about" className="hover:text-white transition-colors">About</Link>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button size="sm">Go to Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Sign in</Link>
                <Link to="/signup">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white/70 hover:text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 glass border-t-0 p-6 flex flex-col gap-4 md:hidden">
          <Link to="#features" className="text-white/70 hover:text-white py-2 font-medium">Features</Link>
          <Link to="#pricing" className="text-white/70 hover:text-white py-2 font-medium">Pricing</Link>
          <hr className="border-white/10" />
          {isAuthenticated ? (
            <Link to="/dashboard">
              <Button className="w-full mt-2">Go to Dashboard</Button>
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-white/70 hover:text-white py-2 font-medium">Sign in</Link>
              <Link to="/signup">
                <Button className="w-full mt-2">Get Started</Button>
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
