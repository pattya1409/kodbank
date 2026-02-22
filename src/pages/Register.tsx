import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff, User, Mail, Phone, Lock, Banknote, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const Register = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', email: '', password: '', phone: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);
    const { error } = await signUp(form.email, form.password, form.username, form.phone);

    if (error) {
      toast.error(error.message || 'Registration failed');
      setLoading(false);
      return;
    }

    toast.success('Account created! Please check your email to verify your account.');
    setLoading(false);
    navigate('/login');
  };

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center px-4 py-12">
      {/* Background orbs */}
      <div className="fixed top-20 left-10 w-64 h-64 rounded-full opacity-5 bg-[hsl(var(--gold))] blur-3xl pointer-events-none" />
      <div className="fixed bottom-20 right-10 w-80 h-80 rounded-full opacity-5 bg-[hsl(var(--cyan))] blur-3xl pointer-events-none" />

      <div className="w-full max-w-md animate-reveal">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold glow-gold mb-4 animate-float">
            <Banknote className="w-7 h-7 text-[hsl(var(--primary-foreground))]" />
          </div>
          <h1 className="text-2xl font-bold">
            <span className="text-gold">Kod</span>bank
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Create your account</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 shadow-[var(--shadow-card)]">
          <h2 className="text-xl font-semibold mb-6">Open an Account</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="johndoe"
                  className="input-dark w-full pl-10 pr-4 py-3 rounded-xl text-sm"
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="input-dark w-full pl-10 pr-4 py-3 rounded-xl text-sm"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Phone <span className="text-muted-foreground/60 normal-case">(optional)</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 234 567 8900"
                  className="input-dark w-full pl-10 pr-4 py-3 rounded-xl text-sm"
                  autoComplete="tel"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 6 characters"
                  className="input-dark w-full pl-10 pr-12 py-3 rounded-xl text-sm"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Role badge */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[hsl(var(--muted))] border border-[hsl(var(--border))]">
              <div className="w-2 h-2 rounded-full bg-[hsl(var(--success))]" />
              <span className="text-xs text-muted-foreground">Account type: <span className="text-gold font-medium">Customer</span></span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-gold hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>

        {/* Security note */}
        <p className="text-center text-xs text-muted-foreground mt-4">
          🔒 Your data is encrypted and secured with bank-grade security
        </p>
      </div>
    </div>
  );
};

export default Register;
