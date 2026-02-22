import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Confetti from '@/components/Confetti';
import BalanceCard from '@/components/BalanceCard';
import TokenModal from '@/components/TokenModal';
import {
  Wallet,
  KeyRound,
  ShieldCheck,
  User,
  Mail,
  Phone,
  Calendar,
  ChevronRight,
} from 'lucide-react';

const Dashboard = () => {
  const { profile, session, user } = useAuth();
  const [showBalance, setShowBalance] = useState(false);
  const [showToken, setShowToken] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);

  const handleCheckBalance = () => {
    setShowBalance(true);
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 100);
  };

  const joinDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'N/A';

  return (
    <div className="min-h-screen auth-bg">
      <Navbar />
      <Confetti active={confettiActive} />

      <div className="max-w-5xl mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8 animate-reveal">
          <p className="text-muted-foreground text-sm">Good day,</p>
          <h1 className="text-3xl font-bold mt-1">
            {profile?.username || 'Customer'}{' '}
            <span className="text-2xl">👋</span>
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-[hsl(var(--success))]" />
            <span className="text-xs text-muted-foreground">
              Account verified · Role: <span className="text-gold">{profile?.role || 'Customer'}</span>
            </span>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left col: Action buttons */}
          <div className="lg:col-span-2 space-y-4">
            {/* Quick Actions */}
            <div className="glass rounded-2xl p-6 shadow-[var(--shadow-card)] animate-reveal" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Quick Actions</h2>

              <div className="grid sm:grid-cols-2 gap-3">
                {/* Check Balance */}
                <button
                  onClick={handleCheckBalance}
                  className="group relative overflow-hidden rounded-xl p-5 text-left transition-all duration-300 border border-[hsl(var(--gold)/0.2)] bg-[hsl(var(--gold)/0.05)] hover:bg-[hsl(var(--gold)/0.1)] hover:border-[hsl(var(--gold)/0.4)] hover:shadow-[0_0_20px_hsl(var(--gold)/0.15)]"
                >
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-4 h-4 text-gold" />
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[hsl(var(--gold)/0.15)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Wallet className="w-5 h-5 text-gold" />
                  </div>
                  <p className="font-semibold text-sm">Check Balance</p>
                  <p className="text-xs text-muted-foreground mt-1">View your current balance</p>
                </button>

                {/* View Token */}
                <button
                  onClick={() => setShowToken(true)}
                  className="group relative overflow-hidden rounded-xl p-5 text-left transition-all duration-300 border border-[hsl(var(--cyan)/0.2)] bg-[hsl(var(--cyan)/0.05)] hover:bg-[hsl(var(--cyan)/0.1)] hover:border-[hsl(var(--cyan)/0.4)] hover:shadow-[0_0_20px_hsl(var(--cyan)/0.15)]"
                >
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-4 h-4 text-cyan" />
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[hsl(var(--cyan)/0.15)] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <KeyRound className="w-5 h-5 text-cyan" />
                  </div>
                  <p className="font-semibold text-sm">View JWT Token</p>
                  <p className="text-xs text-muted-foreground mt-1">Inspect your session token</p>
                </button>
              </div>
            </div>

            {/* Balance card (shown after button click) */}
            {showBalance && (
              <BalanceCard
                balance={profile?.balance ?? 0}
                onClose={() => setShowBalance(false)}
              />
            )}

            {/* Security Status */}
            <div className="glass rounded-2xl p-6 shadow-[var(--shadow-card)] animate-reveal" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Security Status</h2>
              <div className="space-y-3">
                {[
                  { label: 'JWT Authentication', status: 'Active', ok: true },
                  { label: 'Session Token', status: session ? 'Valid' : 'Expired', ok: !!session },
                  { label: 'Account Role', status: profile?.role || 'Customer', ok: true },
                  { label: 'Password Encryption', status: 'bcrypt', ok: true },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-[hsl(var(--border))] last:border-0">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className={`w-4 h-4 ${item.ok ? 'text-[hsl(var(--success))]' : 'text-destructive'}`} />
                      <span className="text-sm">{item.label}</span>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.ok
                      ? 'bg-[hsl(var(--success)/0.1)] text-[hsl(var(--success))]'
                      : 'bg-destructive/10 text-destructive'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right col: Profile info */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6 shadow-[var(--shadow-card)] animate-reveal" style={{ animationDelay: '0.15s' }}>
              {/* Avatar */}
              <div className="flex flex-col items-center mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gold glow-gold flex items-center justify-center text-2xl font-bold text-[hsl(var(--primary-foreground))] mb-3">
                  {(profile?.username || 'U')[0].toUpperCase()}
                </div>
                <h3 className="font-semibold">{profile?.username || 'User'}</h3>
                <span className="text-xs text-gold mt-1">{profile?.role || 'Customer'}</span>
              </div>

              {/* Info rows */}
              <div className="space-y-3">
                {[
                  { icon: Mail, label: 'Email', value: user?.email || 'N/A' },
                  { icon: Phone, label: 'Phone', value: profile?.phone || 'Not provided' },
                  { icon: User, label: 'Username', value: profile?.username || 'N/A' },
                  { icon: Calendar, label: 'Joined', value: joinDate },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 py-2 border-b border-[hsl(var(--border))] last:border-0">
                    <div className="w-7 h-7 rounded-lg bg-[hsl(var(--muted))] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{label}</p>
                      <p className="text-sm font-medium truncate">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Account ID */}
            <div className="glass rounded-2xl p-4 shadow-[var(--shadow-card)] animate-reveal" style={{ animationDelay: '0.25s' }}>
              <p className="text-xs text-muted-foreground mb-1">Account ID</p>
              <p className="text-xs font-mono text-gold truncate">{user?.id || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Token Modal */}
      <TokenModal
        open={showToken}
        onClose={() => setShowToken(false)}
        token={session?.access_token || ''}
      />
    </div>
  );
};

export default Dashboard;
