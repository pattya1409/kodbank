import { useState, useEffect } from 'react';
import { X, Copy, CheckCheck, Eye, EyeOff, KeyRound, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

interface TokenModalProps {
  open: boolean;
  onClose: () => void;
  token: string;
}

const TokenModal: React.FC<TokenModalProps> = ({ open, onClose, token }) => {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      setRevealed(false);
    } else {
      const t = setTimeout(() => setMounted(false), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  const handleCopy = async () => {
    if (!revealed) {
      toast.error('Please reveal the token first');
      return;
    }
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      toast.success('Token copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  // Parse JWT payload
  const parsePayload = () => {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const payload = JSON.parse(atob(parts[1]));
      return payload;
    } catch {
      return null;
    }
  };

  const payload = parsePayload();
  const expiry = payload?.exp
    ? new Date(payload.exp * 1000).toLocaleString()
    : 'N/A';

  const maskedToken = token
    ? `${token.slice(0, 20)}${'•'.repeat(40)}${token.slice(-10)}`
    : '';

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
        open ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`relative glass-strong rounded-2xl p-6 w-full max-w-lg shadow-[var(--shadow-card)] transition-all duration-300 ${
          open ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[hsl(var(--cyan)/0.15)] flex items-center justify-center">
              <KeyRound className="w-5 h-5 text-cyan" />
            </div>
            <div>
              <h3 className="font-semibold">Session Token</h3>
              <p className="text-xs text-muted-foreground">JWT Access Token</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg btn-glass flex items-center justify-center text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Security warning */}
        <div className="flex items-start gap-3 p-3 rounded-xl bg-[hsl(var(--gold)/0.07)] border border-[hsl(var(--gold)/0.2)] mb-4">
          <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground">
            <span className="text-gold font-medium">Security Notice:</span> Never share your token. It grants full access to your account.
          </p>
        </div>

        {/* Token display */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Token Value</label>
            <button
              onClick={() => setRevealed(!revealed)}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {revealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
              {revealed ? 'Hide' : 'Reveal'}
            </button>
          </div>
          <div className="relative">
            <div className="bg-[hsl(var(--muted))] rounded-xl p-4 border border-[hsl(var(--border))] min-h-[80px] flex items-center">
              <p className="font-mono text-xs break-all text-foreground/90 leading-relaxed select-none">
                {revealed ? token : maskedToken}
              </p>
            </div>
            <button
              onClick={handleCopy}
              className={`absolute top-2 right-2 w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                copied
                  ? 'bg-[hsl(var(--success)/0.2)] text-[hsl(var(--success))]'
                  : 'btn-glass text-muted-foreground hover:text-foreground'
              }`}
            >
              {copied ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* JWT Metadata */}
        {payload && (
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Token Info</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Subject', value: payload.sub?.slice(0, 8) + '...' || 'N/A' },
                { label: 'Role', value: payload.role || 'authenticated' },
                { label: 'Expires', value: expiry },
                { label: 'Issuer', value: payload.iss || 'N/A' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-[hsl(var(--muted)/0.5)] rounded-lg p-3 border border-[hsl(var(--border))]">
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-xs font-mono font-medium truncate mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TokenModal;
