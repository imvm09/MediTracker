import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Loader2,
  Lock,
  Mail,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useMediTrack } from '../context/MediTrackContext';
import { validateEmail, validateStrongPassword } from '../utils/authValidation';

export function ForgotPasswordPage() {
  const { checkRegisteredEmail, resetDemoPassword } = useMediTrack();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [statusError, setStatusError] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [demoStepReady, setDemoStepReady] = useState(false);

  // Optional in-app demo password reset
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [newPasswordError, setNewPasswordError] = useState('');
  const [resetDone, setResetDone] = useState(false);

  const handleEmailChange = (val) => {
    setEmail(val);
    setStatusError('');
    setDemoStepReady(false);
    setResetDone(false);
    if (emailError) {
      setEmailError(validateEmail(val));
    }
  };

  const handleSubmitEmail = (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      return;
    }

    setEmailError('');
    setStatusError('');
    setIsChecking(true);

    setTimeout(() => {
      setIsChecking(false);
      const exists = checkRegisteredEmail(email);
      if (!exists) {
        setStatusError(
          'No registered MediTrack account matches this email address. Try alex.morgan@meditrack.demo or create a new account.'
        );
        return;
      }
      setDemoStepReady(true);
    }, 500);
  };

  const handleDemoPasswordUpdate = (e) => {
    e.preventDefault();
    const passErr = validateStrongPassword(newPassword);
    if (passErr) {
      setNewPasswordError(passErr);
      return;
    }

    const res = resetDemoPassword(email, newPassword);
    if (!res.ok) {
      setStatusError(res.error);
      return;
    }

    setNewPasswordError('');
    setResetDone(true);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F8FAFC] py-10 sm:py-14 px-4 sm:px-6 flex items-center justify-center animate-page-enter">
      <div className="w-full max-w-md">
        <div className="med-card p-6 sm:p-8 shadow-float">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <Logo size="md" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#172B3A]">
                Reset Your Password
              </h1>
              <p className="mt-1.5 text-sm text-[#4A6073]">
                Enter your registered email address to verify your account in our
                password recovery flow.
              </p>
            </div>
          </div>

          {/* Honest Demo Flow Disclosure */}
          <div className="mt-5 rounded-xl bg-[#DCEBFA]/70 border border-[#087F8C]/20 p-3.5 flex items-start gap-2.5 text-xs text-[#172B3A] leading-relaxed">
            <Info className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
            <span>
              <strong>Demonstration Flow:</strong> No live email service is configured
              in this frontend prototype, so no actual email is sent. Verified accounts
              can test resetting their password directly below.
            </span>
          </div>

          {statusError && (
            <div
              role="alert"
              className="mt-4 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-3 flex items-start gap-2.5 text-xs font-medium text-rose-700"
            >
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{statusError}</span>
            </div>
          )}

          {!demoStepReady && !resetDone && (
            <form onSubmit={handleSubmitEmail} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="forgot-email"
                  className="block text-xs font-semibold text-[#172B3A] mb-1.5"
                >
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={`h-4 w-4 absolute left-3.5 top-3 ${
                      emailError ? 'text-rose-500' : 'text-slate-400'
                    }`}
                  />
                  <input
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    placeholder="alex.morgan@meditrack.demo"
                    aria-invalid={Boolean(emailError)}
                    className={`input-field pl-10 ${
                      emailError
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                        : ''
                    }`}
                  />
                </div>
                {emailError && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {emailError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isChecking}
                className="btn-primary w-full py-2.5"
              >
                {isChecking ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying Account...
                  </>
                ) : (
                  <>
                    <KeyRound className="h-4 w-4" />
                    Continue Demo Reset
                  </>
                )}
              </button>
            </form>
          )}

          {demoStepReady && !resetDone && (
            <div className="mt-5 space-y-4">
              <div className="rounded-xl bg-[#DFF5F0] border border-[#087F8C]/20 px-3.5 py-3 flex items-start gap-2.5 text-xs text-[#066671]">
                <CheckCircle2 className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
                <span>
                  Account verified for <strong>{email.trim().toLowerCase()}</strong>.
                  Because no email server is connected, you may set a new demo password
                  directly here.
                </span>
              </div>

              <form onSubmit={handleDemoPasswordUpdate} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="reset-new-password"
                    className="block text-xs font-semibold text-[#172B3A] mb-1.5"
                  >
                    New Password
                  </label>
                  <div className="relative">
                    <Lock
                      className={`h-4 w-4 absolute left-3.5 top-3 ${
                        newPasswordError ? 'text-rose-500' : 'text-slate-400'
                      }`}
                    />
                    <input
                      id="reset-new-password"
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => {
                        setNewPassword(e.target.value);
                        if (newPasswordError) {
                          setNewPasswordError(validateStrongPassword(e.target.value));
                        }
                      }}
                      placeholder="Min 8 chars, upper, lower, number, symbol"
                      className={`input-field pl-10 pr-10 ${
                        newPasswordError
                          ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                          : ''
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      className="absolute right-3 top-2.5 p-0.5 text-slate-400 hover:text-[#087F8C]"
                      aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                    >
                      {showNewPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {newPasswordError && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {newPasswordError}
                    </p>
                  )}
                </div>

                <button type="submit" className="btn-primary w-full py-2.5">
                  Save New Demo Password
                </button>
              </form>
            </div>
          )}

          {resetDone && (
            <div className="mt-5 space-y-4">
              <div className="rounded-xl bg-[#DFF5F0] border border-[#087F8C]/20 p-4 text-center space-y-2">
                <CheckCircle2 className="h-7 w-7 text-[#087F8C] mx-auto" />
                <p className="text-sm font-bold text-[#172B3A]">
                  Demo Password Updated
                </p>
                <p className="text-xs text-[#4A6073]">
                  Your local demo account password has been updated. Return to Login to
                  sign in with your new credentials.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="btn-primary w-full py-2.5"
              >
                Go to Login
              </button>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F8C] hover:text-[#066671] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
