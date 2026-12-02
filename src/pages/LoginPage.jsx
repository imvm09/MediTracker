import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useMediTrack } from '../context/MediTrackContext';
import { validateEmail, validateLoginPassword } from '../utils/authValidation';

export function LoginPage() {
  const { user, login } = useMediTrack();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/dashboard';
  const authRequiredNotice = location.state?.authRequired;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [fieldErrors, setFieldErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user?.isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, navigate, redirectTo]);

  const handleEmailChange = (val) => {
    setEmail(val);
    setAuthError('');
    if (fieldErrors.email) {
      setFieldErrors((prev) => ({ ...prev, email: validateEmail(val) }));
    }
  };

  const handlePasswordChange = (val) => {
    setPassword(val);
    setAuthError('');
    if (fieldErrors.password) {
      setFieldErrors((prev) => ({ ...prev, password: validateLoginPassword(val) }));
    }
  };

  const fillDemoCredentials = () => {
    setEmail('alex.morgan@meditrack.demo');
    setPassword('MediTrack@123');
    setFieldErrors({});
    setAuthError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailError = validateEmail(email);
    const passwordError = validateLoginPassword(password);

    if (emailError || passwordError) {
      setFieldErrors({
        email: emailError,
        password: passwordError,
      });
      return;
    }

    setFieldErrors({});
    setAuthError('');
    setIsSubmitting(true);

    setTimeout(() => {
      const result = login({ email, password, rememberMe });
      setIsSubmitting(false);
      if (!result.ok) {
        setAuthError(result.error);
        return;
      }
      navigate(redirectTo, { replace: true });
    }, 550);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F8FAFC] py-10 sm:py-14 px-4 sm:px-6 flex items-center justify-center animate-page-enter">
      <div className="w-full max-w-md space-y-6">
        <div className="med-card p-6 sm:p-8 shadow-float">
          {/* Top Logo & Heading */}
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <Logo size="md" />
            </div>
            <div className="pt-1">
              <h1 className="text-2xl font-extrabold tracking-tight text-[#172B3A]">
                Welcome Back!
              </h1>
              <p className="mt-1.5 text-sm text-[#4A6073]">
                Log in to manage your medicines and stay on track with your health.
              </p>
            </div>
          </div>

          {/* Protected route notice */}
          {authRequiredNotice && !authError && (
            <div className="mt-5 rounded-xl bg-[#DCEBFA]/70 border border-[#087F8C]/20 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#172B3A]">
              <ShieldCheck className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
              <span>Please log in to access your protected MediTrack workspace.</span>
            </div>
          )}

          {/* Incorrect credentials banner */}
          {authError && (
            <div
              role="alert"
              className="mt-5 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-3 flex items-start gap-2.5 text-xs font-medium text-rose-700"
            >
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {/* Email Field */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-[#172B3A] mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className={`h-4 w-4 absolute left-3.5 top-3 ${
                    fieldErrors.email ? 'text-rose-500' : 'text-slate-400'
                  }`}
                />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={`input-field pl-10 ${
                    fieldErrors.email
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : ''
                  }`}
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-[#172B3A] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className={`h-4 w-4 absolute left-3.5 top-3 ${
                    fieldErrors.password ? 'text-rose-500' : 'text-slate-400'
                  }`}
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(fieldErrors.password)}
                  className={`input-field pl-10 pr-10 ${
                    fieldErrors.password
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 p-0.5 text-slate-400 hover:text-[#087F8C] transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#087F8C] focus:ring-[#087F8C]"
                />
                <span className="text-xs font-medium text-[#4A6073]">Remember Me</span>
              </label>

              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-[#087F8C] hover:text-[#066671] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-2.5 mt-1"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  Login
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Presentation Demo Credentials Helper */}
          <div className="mt-5 rounded-xl bg-[#DFF5F0]/65 border border-[#087F8C]/15 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#066671]">
                <Sparkles className="h-3.5 w-3.5 text-[#087F8C]" />
                Demo Account
              </span>
              <button
                type="button"
                onClick={fillDemoCredentials}
                className="text-xs font-semibold text-[#087F8C] hover:text-[#066671] underline underline-offset-2"
              >
                Use Demo Credentials
              </button>
            </div>
            <p className="text-xs text-[#4A6073]">
              Email: <span className="font-semibold text-[#172B3A]">alex.morgan@meditrack.demo</span>
              <br />
              Password: <span className="font-semibold text-[#172B3A]">MediTrack@123</span>
            </p>
          </div>

          {/* Create Account Link */}
          <p className="mt-6 text-center text-xs text-[#4A6073]">
            Don’t have a MediTrack account?{' '}
            <Link
              to="/signup"
              className="font-bold text-[#087F8C] hover:text-[#066671] hover:underline"
            >
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
