import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff, Mail, Lock, Banknote, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const Login = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      toast.error('Please enter your email and password');
      return;
    }

    setLoading(true);
    const { error } = await signIn(form.email, form.password);

    if (error) {
      toast.error(error.message === 'Invalid login credentials'
        ? 'Invalid email or password'
        : error.message || 'Sign in failed'
      );
      setLoading(false);
      return;
    }

    toast.success('Welcome back!');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center px-4 py-12">
      {/* Background orbs */}
      <div className="fixed top-20 right-20 w-64 h-64 rounded-full opacity-5 bg-[hsl(var(--gold))] blur-3xl pointer-events-none" />
      <div className="fixed bottom-20 left-20 w-80 h-80 rounded-full opacity-5 bg-[hsl(var(--cyan))] blur-3xl pointer-events-none" />

      <div className="w-full max-w-md animate-reveal">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold glow-gold mb-4 animate-float">
            <Banknote className="w-7 h-7 text-[hsl(var(--primary-foreground))]" />
          </div>
          <h1 className="text-2xl font-bold">
            <span className="text-gold">Kod</span>bank
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Sign in to your account</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 shadow-[var(--shadow-card)]">
          <h2 className="text-xl font-semibold mb-6">Welcome Back</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                  placeholder="Your password"
                  className="input-dark w-full pl-10 pr-12 py-3 rounded-xl text-sm"
                  autoComplete="current-password"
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
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-gold hover:underline font-medium">
              Create one
            </Link>
          </p>
        </div>

        {/* Security note */}
        <p className="text-center text-xs text-muted-foreground mt-4">
          🔒 Secured with bank-grade encryption
        </p>
      </div>
    </div>
  );
};

export default Login;
