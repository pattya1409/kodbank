import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, LayoutDashboard, Banknote } from 'lucide-react';
import { toast } from 'sonner';

const Navbar = () => {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out successfully');
    navigate('/login');
  };

  return (
    <nav className="nav-gradient fixed top-0 left-0 right-0 z-50 h-16">
      <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center glow-gold group-hover:scale-105 transition-transform">
            <Banknote className="w-4 h-4 text-[hsl(var(--primary-foreground))]" />
          </div>
          <span className="text-xl font-bold">
            <span className="text-gold">Kod</span>
            <span className="text-foreground">bank</span>
          </span>
        </Link>

        {user && (
          <div className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              Dashboard
            </Link>

            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-xs text-muted-foreground">Welcome back</p>
                <p className="text-sm font-medium text-gold">{profile?.username || 'User'}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-xs font-bold text-[hsl(var(--primary-foreground))]">
                {(profile?.username || 'U')[0].toUpperCase()}
              </div>
            </div>

            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive transition-colors px-3 py-2 rounded-lg btn-glass"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
