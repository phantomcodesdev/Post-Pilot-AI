import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { 
  Sparkles, Zap, Shield, Globe, ArrowRight, CheckCircle2, 
  BarChart3, MessageSquare, Wand2, Star, 
  ArrowUpRight, Layers
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useEffect, useRef, useState } from 'react';

// Intersection observer hook for scroll animations
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isInView };
}

export function LandingPage() {
  const features = useInView();
  const preview = useInView();
  const testimonials = useInView();
  const pricing = useInView();

  return (
    <div className="min-h-screen bg-[#0b0f19] flex flex-col overflow-x-hidden">
      <Navbar />
      
      {/* ──────────────── HERO SECTION ──────────────── */}
      <section className="pt-36 sm:pt-44 pb-20 sm:pb-32 px-6 relative overflow-hidden">
        {/* Abstract Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-primary-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[80px] pointer-events-none"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary-300 mb-8 backdrop-blur-md animate-[fadeInDown_0.6s_ease-out]">
            <Sparkles className="w-4 h-4" />
            <span>Next Generation AI Content Platform</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-[1.08] mb-8 animate-[fadeInUp_0.8s_ease-out]">
            Building the Future of{' '}
            <br className="hidden md:block" />
            <span className="text-gradient-primary">Digital Intelligence</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed animate-[fadeInUp_1s_ease-out]">
            Leverage advanced AI to generate marketing copy, blog posts, social media content, and more — all tailored to your brand voice in seconds.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-[fadeInUp_1.2s_ease-out]">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto px-10 group text-base">
                Start Creating Free
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto px-10 text-base">
                View Demo
              </Button>
            </Link>
          </div>

          {/* Social Proof Bar */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-white/40 text-sm animate-[fadeInUp_1.4s_ease-out]">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {['bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500'].map((bg, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${bg} border-2 border-[#0b0f19] flex items-center justify-center text-xs font-bold text-white`}>
                    {['JD', 'AK', 'ML', 'RS'][i]}
                  </div>
                ))}
              </div>
              <span><strong className="text-white/70">10,000+</strong> active creators</span>
            </div>
            <div className="hidden sm:block w-px h-5 bg-white/10"></div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
              <span className="ml-1"><strong className="text-white/70">4.9</strong> average rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── LOGO / TRUST STRIP ──────────────── */}
      <section className="py-16 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm text-white/30 uppercase tracking-widest mb-10 font-medium">Trusted by leading teams worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-6 text-white/20 text-xl font-bold tracking-wider">
            {['VERCEL', 'STRIPE', 'NOTION', 'LINEAR', 'FIGMA', 'SUPABASE'].map(name => (
              <span key={name} className="hover:text-white/40 transition-colors cursor-default">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── FEATURES GRID ──────────────── */}
      <section id="features" className="py-24 sm:py-32 px-6 relative z-10">
        <div 
          ref={features.ref}
          className={`max-w-7xl mx-auto transition-all duration-700 ${features.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-xs font-semibold text-primary-400 uppercase tracking-wider mb-6">
              Features
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
              Everything you need to create
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg">
              A comprehensive suite of AI tools designed for modern content teams.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: Globe, title: '150M+ Parameters', desc: 'Top-tier model performance ensuring robust generation capability handled on our secure infrastructure.' },
              { icon: Shield, title: '99.98% Uptime', desc: 'High availability through geo-distributed server meshes ensures consistent uptime for critical workflows.' },
              { icon: Zap, title: '$0 Setup Fee', desc: 'Get started immediately with no hidden costs. Pay only for what you use as your needs scale.' },
              { icon: MessageSquare, title: 'Multi-Platform', desc: 'Generate content optimized for Twitter, LinkedIn, Instagram, email campaigns, and blogs.' },
              { icon: Wand2, title: 'Custom Tone Models', desc: 'Train the AI on your brand voice. Maintain consistency across all channels and campaigns.' },
              { icon: BarChart3, title: 'Advanced Analytics', desc: 'Track content performance, engagement metrics, and generation usage in real time.' },
            ].map((feat, i) => (
              <Card key={i} hoverEffect className="flex flex-col gap-5 group">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary-500/10 group-hover:border-primary-500/20 transition-all duration-300">
                  <feat.icon className="w-6 h-6 text-white/60 group-hover:text-primary-400 transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-white">{feat.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feat.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── DASHBOARD PREVIEW ──────────────── */}
      <section className="py-24 sm:py-32 px-6 relative z-10">
        <div 
          ref={preview.ref}
          className={`max-w-7xl mx-auto transition-all duration-700 delay-100 ${preview.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-xs font-semibold text-primary-400 uppercase tracking-wider mb-6">
              Platform
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
              A dashboard built for creators
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-lg">
              Monitor analytics, manage projects, and generate content — all in one premium workspace.
            </p>
          </div>

          {/* Fake Dashboard Preview Card */}
          <div className="glass-card p-2 sm:p-3 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 to-transparent pointer-events-none rounded-2xl"></div>
            <div className="bg-[#0d1321] rounded-xl p-6 sm:p-8 min-h-[400px] sm:min-h-[500px]">
              {/* Mock Topbar */}
              <div className="flex items-center gap-3 mb-8">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="flex-1 h-7 bg-white/5 rounded-lg max-w-xs mx-auto"></div>
              </div>
              {/* Mock Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Total Generations', value: '12,450', color: 'from-blue-500 to-cyan-500' },
                  { label: 'Active Projects', value: '42', color: 'from-violet-500 to-purple-500' },
                  { label: 'API Requests', value: '1.2M', color: 'from-emerald-500 to-teal-500' },
                  { label: 'Team Members', value: '8', color: 'from-amber-500 to-orange-500' },
                ].map((s, i) => (
                  <div key={i} className="bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 sm:p-5">
                    <div className="text-xs text-white/40 mb-2">{s.label}</div>
                    <div className="text-2xl sm:text-3xl font-bold text-white">{s.value}</div>
                    <div className={`w-full h-1 bg-gradient-to-r ${s.color} rounded-full mt-3 opacity-60`}></div>
                  </div>
                ))}
              </div>
              {/* Mock Chart Area */}
              <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-6 flex items-end gap-2 h-48">
                {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-primary-500/40 to-primary-500/10 rounded-t-md transition-all duration-500 hover:from-primary-500/60 hover:to-primary-500/20" style={{ height: `${h}%` }}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── TESTIMONIALS ──────────────── */}
      <section className="py-24 sm:py-32 px-6 relative z-10 bg-white/[0.01] border-y border-white/5">
        <div 
          ref={testimonials.ref}
          className={`max-w-7xl mx-auto transition-all duration-700 delay-100 ${testimonials.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-xs font-semibold text-primary-400 uppercase tracking-wider mb-6">
              Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
              Loved by creators everywhere
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { quote: "Post Pilot AI cut our content creation time by 80%. The quality is indistinguishable from our best copywriters.", name: 'Sarah Chen', role: 'Head of Marketing, Acme Corp', avatar: 'SC' },
              { quote: "The custom tone model is a game changer. Every piece of content sounds exactly like our brand. Absolutely incredible.", name: 'Marcus Webb', role: 'Content Director, Launchpad', avatar: 'MW' },
              { quote: "We've tried every AI writing tool out there. Post Pilot is the only one that consistently delivers production-ready content.", name: 'Priya Patel', role: 'CEO, GrowthStack', avatar: 'PP' },
            ].map((t, i) => (
              <Card key={i} className="flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className="text-white/70 leading-relaxed mb-6">"{t.quote}"</p>
                </div>
                <div className="flex items-center gap-3 pt-5 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── PRICING ──────────────── */}
      <section id="pricing" className="py-24 sm:py-32 px-6 relative z-10">
        <div 
          ref={pricing.ref}
          className={`max-w-7xl mx-auto transition-all duration-700 delay-100 ${pricing.isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-xs font-semibold text-primary-400 uppercase tracking-wider mb-6">
              Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
              Simple, transparent pricing
            </h2>
            <p className="text-white/50 max-w-xl mx-auto text-lg">Start free. Upgrade when you're ready.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <Card className="flex flex-col">
              <h3 className="text-lg font-bold text-white mb-1">Starter</h3>
              <p className="text-sm text-white/50 mb-6">Perfect for trying things out.</p>
              <div className="text-4xl font-bold text-white mb-8">$0<span className="text-lg text-white/40 font-normal">/mo</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                {['5,000 words / month', '3 Projects', 'Basic Tones', 'Community Support'].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/60">
                    <CheckCircle2 className="w-4 h-4 text-white/30 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/dashboard">
                <Button variant="secondary" className="w-full">Get Started</Button>
              </Link>
            </Card>

            {/* Pro — highlighted */}
            <Card className="flex flex-col relative overflow-hidden border-primary-500/30 shadow-2xl shadow-primary-500/10">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-indigo-500"></div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-bold text-white">Pro</h3>
                <span className="text-xs font-semibold text-primary-400 bg-primary-500/10 px-2 py-1 rounded-md">Popular</span>
              </div>
              <p className="text-sm text-white/50 mb-6">For serious content creators.</p>
              <div className="text-4xl font-bold text-white mb-8">$29<span className="text-lg text-white/40 font-normal">/mo</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                {['100,000 words / month', 'Unlimited Projects', 'Custom Tone Models', 'API Access', '24/7 Priority Support'].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-primary-400 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/dashboard">
                <Button className="w-full">Get Started with Pro</Button>
              </Link>
            </Card>

            {/* Enterprise */}
            <Card className="flex flex-col">
              <h3 className="text-lg font-bold text-white mb-1">Enterprise</h3>
              <p className="text-sm text-white/50 mb-6">For teams that need more.</p>
              <div className="text-4xl font-bold text-white mb-8">Custom</div>
              <ul className="space-y-3 mb-8 flex-1">
                {['Unlimited words', 'Custom integrations', 'Dedicated fine-tuning', 'SLA & compliance', 'Dedicated account manager'].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/60">
                    <CheckCircle2 className="w-4 h-4 text-white/30 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/dashboard">
                <Button variant="secondary" className="w-full">Contact Sales</Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* ──────────────── FINAL CTA ──────────────── */}
      <section className="py-24 sm:py-32 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="relative z-10">
            <Layers className="w-12 h-12 text-primary-400 mx-auto mb-8" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to transform your workflow?</h2>
            <p className="text-lg text-white/50 max-w-xl mx-auto mb-10">Join 10,000+ professionals already creating with Post Pilot AI.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard">
                <Button size="lg" className="px-10 group">
                  Start Creating Free
                  <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
