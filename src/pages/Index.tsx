import { Link } from 'react-router-dom';
import { Banknote, Shield, Zap, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';

const features = [
  { icon: Shield, title: 'Bank-Grade Security', desc: 'JWT authentication with encrypted sessions and bcrypt password hashing' },
  { icon: Zap, title: 'Instant Access', desc: 'Real-time balance updates and secure token management' },
  { icon: Globe, title: 'Always Available', desc: 'Cloud-powered infrastructure with 99.9% uptime guarantee' },
];

const Index = () => {
  return (
    <div className="min-h-screen auth-bg flex flex-col">
      {/* Background orbs */}
      <div className="fixed top-0 left-1/4 w-96 h-96 rounded-full opacity-[0.04] bg-[hsl(var(--gold))] blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 rounded-full opacity-[0.04] bg-[hsl(var(--cyan))] blur-3xl pointer-events-none" />

      {/* Nav */}
      <nav className="nav-gradient flex items-center justify-between px-6 py-4 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gold glow-gold flex items-center justify-center">
            <Banknote className="w-4 h-4 text-[hsl(var(--primary-foreground))]" />
          </div>
          <span className="text-xl font-bold">
            <span className="text-gold">Kod</span>bank
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-glass px-4 py-2 rounded-xl text-sm">
            Sign In
          </Link>
          <Link to="/register" className="btn-gold px-4 py-2 rounded-xl text-sm">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center max-w-4xl mx-auto w-full">
        <div className="animate-reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[hsl(var(--gold)/0.3)] text-xs text-gold mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--success))] animate-pulse" />
            Secure Banking Platform · Est. 2025
          </div>

          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gold glow-gold mb-6 animate-float">
            <Banknote className="w-10 h-10 text-[hsl(var(--primary-foreground))]" />
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold mb-6 tracking-tight">
            <span className="text-gold">Kod</span>bank
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4 leading-relaxed">
            Modern digital banking with enterprise-grade security.
            <br />
            <span className="text-foreground">Open an account and start banking smarter.</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground mb-10">
            {['JWT Secured', 'Encrypted Passwords', 'Real-time Balance', 'Cloud Powered'].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--success))]" />
                {item}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="btn-gold px-8 py-3.5 rounded-xl text-base flex items-center gap-2 glow-gold"
            >
              Open Account
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="btn-glass px-8 py-3.5 rounded-xl text-base flex items-center gap-2"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid sm:grid-cols-3 gap-4 mt-20 w-full animate-reveal" style={{ animationDelay: '0.3s' }}>
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="glass rounded-2xl p-6 text-left hover:border-[hsl(var(--gold)/0.3)] transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[hsl(var(--gold)/0.1)] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-muted-foreground border-t border-[hsl(var(--border))]">
        © 2025 Kodbank · Secured by Lovable Cloud · All rights reserved
      </footer>
    </div>
  );
};

export default Index;
