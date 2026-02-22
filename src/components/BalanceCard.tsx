import { useEffect, useState } from 'react';
import { X, TrendingUp, DollarSign } from 'lucide-react';

interface BalanceCardProps {
  balance: number;
  onClose: () => void;
}

const BalanceCard: React.FC<BalanceCardProps> = ({ balance, onClose }) => {
  const [displayed, setDisplayed] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    // Count up animation
    const duration = 1500;
    const steps = 60;
    const increment = balance / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.floor(increment * step), balance);
      setDisplayed(current);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [balance]);

  const formatted = displayed.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div
      className={`balance-card rounded-2xl p-6 shadow-[var(--shadow-card)] transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {/* Decorative elements */}
      <div className="absolute top-4 right-4 w-24 h-24 rounded-full border border-[hsl(var(--gold)/0.1)] pointer-events-none" />
      <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-[hsl(var(--gold)/0.08)] pointer-events-none" />

      <div className="flex items-start justify-between mb-6 relative">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest">Available Balance</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 rounded-full bg-[hsl(var(--success))] animate-pulse" />
            <span className="text-xs text-[hsl(var(--success))]">Live</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-lg btn-glass flex items-center justify-center text-muted-foreground hover:text-foreground"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Balance amount */}
      <div className="relative mb-6">
        <div className="flex items-start gap-1">
          <span className="text-gold text-2xl font-bold mt-1">$</span>
          <span className="text-5xl font-bold text-foreground font-mono tracking-tight animate-count-up">
            {formatted}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <TrendingUp className="w-3.5 h-3.5 text-[hsl(var(--success))]" />
          <span className="text-xs text-[hsl(var(--success))]">Default opening balance</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: DollarSign, label: 'Currency', value: 'USD' },
          { icon: TrendingUp, label: 'Status', value: 'Active' },
          { icon: DollarSign, label: 'Type', value: 'Checking' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="bg-[hsl(var(--muted)/0.5)] rounded-xl p-3 border border-[hsl(var(--border))]">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-sm font-semibold mt-0.5">{value}</p>
          </div>
        ))}
      </div>

      {/* Gold shimmer line */}
      <div className="mt-4 h-0.5 rounded-full bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.4)] to-transparent" />
    </div>
  );
};

export default BalanceCard;
