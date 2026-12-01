import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ShieldCheck, ArrowRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMediTrack } from '../context/MediTrackContext';
import { Logo } from './Logo';

export function AuthModal({ open, initialMode = 'login', onClose }) {
  const { user, loginDemo } = useMediTrack();
  const navigate = useNavigate();
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState(user?.name || 'Alex Morgan');
  const [email, setEmail] = useState(user?.email || 'alex.morgan@meditrack.demo');
  const [password, setPassword] = useState('demo-password');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError('');
    }
  }, [open, initialMode]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    setError('');
    loginDemo(mode === 'signup' ? name : user?.name || 'Alex Morgan', email);
    onClose();
    navigate('/dashboard');
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B3A]/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-7 shadow-float border border-slate-200 animate-page-enter">
        <div className="flex items-center justify-between">
          <Logo size="sm" />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5">
          <div className="inline-flex rounded-xl bg-[#F8FAFC] p-1 border border-slate-200 w-full">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-all ${
                mode === 'login'
                  ? 'bg-white text-[#087F8C] shadow-sm'
                  : 'text-[#4A6073] hover:text-[#172B3A]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-all ${
                mode === 'signup'
                  ? 'bg-white text-[#087F8C] shadow-sm'
                  : 'text-[#4A6073] hover:text-[#172B3A]'
              }`}
            >
              Create Account
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="input-field pl-10"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex.morgan@meditrack.demo"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-field"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="rounded-xl bg-[#DFF5F0]/70 border border-[#087F8C]/15 px-3.5 py-2.5 flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
            <p className="text-xs text-[#066671] leading-relaxed">
              Presentation Demo Mode: Credentials are pre-filled for{' '}
              <span className="font-semibold">Alex Morgan</span> and stored locally in
              your browser.
            </p>
          </div>

          <button type="submit" className="btn-primary w-full py-2.5">
            {mode === 'login' ? 'Sign In & Open Dashboard' : 'Get Started Free'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
}
