import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, Lock, Mail, Moon, Sun, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Logo } from '../components/ui/Logo';
import { Modal } from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { getDefaultRouteForRole } from '../config/navigation';
import { MOCK_USERS } from '../data/mockData';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, addToast } = useApp();
  const { theme, toggleTheme } = useTheme();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{ identifier?: string; password?: string }>({});

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const validate = () => {
    const next: { identifier?: string; password?: string } = {};
    if (!identifier.trim()) {
      next.identifier = 'Please enter your email or username.';
    }
    if (!password) {
      next.password = 'Please enter your password.';
    } else if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validate()) return;

    setIsLoading(true);
    const res = await login(identifier, password, rememberMe);
    setIsLoading(false);

    if (!res.ok || !res.user) {
      setError(res.error || 'Authentication failed.');
      return;
    }

    addToast(`Welcome back, ${res.user.name}!`, `Signed in as ${res.user.title}`, 'success');
    navigate(getDefaultRouteForRole(res.user.role), { replace: true });
  };

  const fillDemoUser = (email: string, pass: string) => {
    setIdentifier(email);
    setPassword(pass);
    setError(null);
    setFieldErrors({});
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotSent(true);
  };

  return (
    <div className="min-h-screen bg-surface-bg text-content-primary flex flex-col justify-between p-4 sm:p-6">
      {/* Top theme toggle */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-input bg-surface-card border border-line text-xs font-medium text-content-secondary hover:text-content-primary transition-colors"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          <span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
        </button>
      </div>

      {/* Login card */}
      <main className="w-full max-w-md mx-auto my-auto py-8">
        <div className="bg-surface-card border border-line rounded-card shadow-sm p-6 sm:p-8">
          <div className="flex flex-col items-center text-center mb-6">
            <Logo size="lg" />
            <p className="mt-2 text-sm text-content-secondary font-medium">
              Less Waiting. Smarter Salons.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 p-3 rounded-input bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 text-xs text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="login-identifier"
                className="block text-xs font-medium text-content-primary mb-1.5"
              >
                Email or username
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-content-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-identifier"
                  type="text"
                  autoComplete="username"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="raj@classicsalon.in or raj.owner"
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-input bg-surface-bg border border-line text-content-primary placeholder:text-content-secondary/60 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand transition-colors"
                />
              </div>
              {fieldErrors.identifier && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {fieldErrors.identifier}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-medium text-content-primary"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotSent(false);
                    setForgotEmail(identifier.includes('@') ? identifier : '');
                    setForgotOpen(true);
                  }}
                  className="text-xs font-medium text-brand-hover dark:text-brand hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="h-4 w-4 text-content-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-9 pr-10 py-2.5 text-sm rounded-input bg-surface-bg border border-line text-content-primary placeholder:text-content-secondary/60 focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-content-secondary hover:text-content-primary transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-line text-brand focus:ring-brand/50 accent-[#9CAB84]"
                />
                <span className="text-xs text-content-secondary">Remember me</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 rounded-input bg-brand hover:bg-brand-hover disabled:opacity-60 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign in</span>
              )}
            </button>
          </form>

          {/* Quick demo role switcher */}
          <div className="mt-6 pt-5 border-t border-line">
            <p className="text-[11px] font-medium uppercase tracking-wider text-content-secondary mb-2.5">
              Demo Accounts (Click to autofill)
            </p>
            <div className="grid grid-cols-3 gap-2">
              {MOCK_USERS.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => fillDemoUser(u.email, u.password)}
                  className="flex flex-col items-start p-2 rounded-input border border-line bg-surface-bg hover:border-brand hover:bg-brand-light/40 transition-colors text-left"
                >
                  <span className="text-xs font-semibold text-content-primary capitalize">
                    {u.role}
                  </span>
                  <span className="text-[11px] text-content-secondary truncate w-full">
                    {u.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-content-secondary">
        Saloniq SaaS Platform · Demo Phase (Static Mock Data)
      </footer>

      {/* Forgot Password Modal */}
      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset your password"
        description="Enter your registered email and we will send password reset instructions."
      >
        {forgotSent ? (
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 p-3 rounded-input bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                If an account matches <strong>{forgotEmail}</strong>, reset instructions have been sent.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="w-full py-2 px-4 rounded-input bg-brand hover:bg-brand-hover text-white text-sm font-medium transition-colors"
            >
              Back to login
            </button>
          </div>
        ) : (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-xs font-medium text-content-primary mb-1.5"
              >
                Email address
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="you@classicsalon.in"
                className="w-full px-3 py-2 text-sm rounded-input bg-surface-bg border border-line text-content-primary focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="px-3.5 py-2 rounded-input border border-line text-xs font-medium text-content-secondary hover:text-content-primary transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-input bg-brand hover:bg-brand-hover text-white text-xs font-medium transition-colors"
              >
                Send reset link
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
