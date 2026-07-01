import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';


export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0b0f19] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 group mb-6">
              <Logo className="w-8 h-8 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]" />
              <span className="text-xl font-['Sora'] font-bold tracking-[-0.03em] text-white">Post Pilot <span className="text-primary-500">AI</span></span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              A forward-thinking digital platform built for transparency, performance, and security. We are building the future of AI.
            </p>
            <div className="flex items-center gap-4 text-white/50 text-sm font-medium">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/features" className="hover:text-primary-400 transition-colors">Features</Link></li>
              <li><Link to="/pricing" className="hover:text-primary-400 transition-colors">Pricing</Link></li>
              <li><Link to="/integrations" className="hover:text-primary-400 transition-colors">Integrations</Link></li>
              <li><Link to="/changelog" className="hover:text-primary-400 transition-colors">Changelog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/docs" className="hover:text-primary-400 transition-colors">Documentation</Link></li>
              <li><Link to="/blog" className="hover:text-primary-400 transition-colors">Blog</Link></li>
              <li><Link to="/guides" className="hover:text-primary-400 transition-colors">Guides</Link></li>
              <li><Link to="/api" className="hover:text-primary-400 transition-colors">API Reference</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/privacy" className="hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/security" className="hover:text-primary-400 transition-colors">Security</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© 2024 - 2026 Post Pilot AI. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
