import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { useMediTrack } from '../context/MediTrackContext';
import {
  getPasswordCriteria,
  getPasswordStrength,
  validateEmail,
  validateFullName,
  validateIndianMobile,
  validateStrongPassword,
} from '../utils/authValidation';

export function SignupPage() {
  const { user, register, checkRegisteredEmail } = useMediTrack();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user?.isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, navigate]);

  const strength = getPasswordStrength(form.password);
  const criteria = getPasswordCriteria(form.password);

  const validateSingleField = (key, value, currentForm = form) => {
    switch (key) {
      case 'name':
        return validateFullName(value);
      case 'email': {
        const formatErr = validateEmail(value);
        if (formatErr) return formatErr;
        if (checkRegisteredEmail(value)) {
          return 'This email is already registered. Please log in instead.';
        }
        return '';
      }
      case 'mobile':
        return validateIndianMobile(value);
      case 'password':
        return validateStrongPassword(value);
      case 'confirmPassword':
        if (!value) return 'Please confirm your password.';
        if (value !== currentForm.password) return 'Passwords do not match.';
        return '';
      case 'acceptTerms':
        return value ? '' : 'You must accept the Terms & Conditions to register.';
      default:
        return '';
    }
  };

  const handleFieldChange = (key, value) => {
    const updated = { ...form, [key]: value };
    setForm(updated);
    setSubmitError('');

    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({
        ...prev,
        [key]: validateSingleField(key, value, updated),
      }));
    }
    if (key === 'password' && fieldErrors.confirmPassword && updated.confirmPassword) {
      setFieldErrors((prev) => ({
        ...prev,
        confirmPassword: validateSingleField('confirmPassword', updated.confirmPassword, updated),
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateSingleField('name', form.name),
      email: validateSingleField('email', form.email),
      mobile: validateSingleField('mobile', form.mobile),
      password: validateSingleField('password', form.password),
      confirmPassword: validateSingleField('confirmPassword', form.confirmPassword),
      acceptTerms: validateSingleField('acceptTerms', form.acceptTerms),
    };

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    setTimeout(() => {
      const result = register({
        name: form.name,
        email: form.email,
        mobile: form.mobile,
        password: form.password,
      });
      setIsSubmitting(false);

      if (!result.ok) {
        if (result.field) {
          setFieldErrors((prev) => ({ ...prev, [result.field]: result.error }));
        } else {
          setSubmitError(result.error);
        }
        return;
      }

      navigate('/dashboard', { replace: true });
    }, 600);
  };

  const inputBorderClass = (hasErr) =>
    hasErr
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
      : '';

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F8FAFC] py-10 sm:py-12 px-4 sm:px-6 flex items-center justify-center animate-page-enter">
      <div className="w-full max-w-lg">
        <div className="med-card p-6 sm:p-8 shadow-float">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <Logo size="md" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#172B3A]">
                Create Your MediTrack Account
              </h1>
              <p className="mt-1.5 text-sm text-[#4A6073]">
                Start organizing prescriptions and smart medication reminders in minutes.
              </p>
            </div>
          </div>

          {submitError && (
            <div
              role="alert"
              className="mt-5 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-3 flex items-start gap-2.5 text-xs font-medium text-rose-700"
            >
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {/* Full Name */}
            <div>
              <label
                htmlFor="signup-name"
                className="block text-xs font-semibold text-[#172B3A] mb-1.5"
              >
                Full Name
              </label>
              <div className="relative">
                <User
                  className={`h-4 w-4 absolute left-3.5 top-3 ${
                    fieldErrors.name ? 'text-rose-500' : 'text-slate-400'
                  }`}
                />
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="e.g., Priya Sharma"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className={`input-field pl-10 ${inputBorderClass(fieldErrors.name)}`}
                />
              </div>
              {fieldErrors.name && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            {/* Email & Mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="signup-email"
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
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`input-field pl-10 ${inputBorderClass(fieldErrors.email)}`}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="signup-mobile"
                  className="block text-xs font-semibold text-[#172B3A] mb-1.5"
                >
                  Mobile Number (India)
                </label>
                <div className="relative">
                  <Phone
                    className={`h-4 w-4 absolute left-3.5 top-3 ${
                      fieldErrors.mobile ? 'text-rose-500' : 'text-slate-400'
                    }`}
                  />
                  <input
                    id="signup-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.mobile}
                    onChange={(e) => handleFieldChange('mobile', e.target.value)}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(fieldErrors.mobile)}
                    className={`input-field pl-10 ${inputBorderClass(fieldErrors.mobile)}`}
                  />
                </div>
                {fieldErrors.mobile && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {fieldErrors.mobile}
                  </p>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="signup-password"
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
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => handleFieldChange('password', e.target.value)}
                  placeholder="Create a strong password"
                  aria-invalid={Boolean(fieldErrors.password)}
                  className={`input-field pl-10 pr-10 ${inputBorderClass(
                    fieldErrors.password
                  )}`}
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

              {/* Password Strength Meter & Rules */}
              {form.password && (
                <div className="mt-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#4A6073]">
                      Password Strength
                    </span>
                    <span className={`font-bold ${strength.textColor}`}>
                      {strength.label}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((level) => (
                      <div
                        key={level}
                        className={`h-1.5 rounded-full transition-colors ${
                          strength.score >= level ? strength.color : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                    {[
                      { ok: criteria.minLength, text: '8+ characters' },
                      { ok: criteria.hasUpper, text: '1 uppercase letter' },
                      { ok: criteria.hasLower, text: '1 lowercase letter' },
                      { ok: criteria.hasNumber, text: '1 number' },
                      { ok: criteria.hasSpecial, text: '1 special character' },
                    ].map((rule) => (
                      <div
                        key={rule.text}
                        className={`flex items-center gap-1.5 ${
                          rule.ok ? 'text-[#087F8C] font-semibold' : 'text-[#708496]'
                        }`}
                      >
                        <Check className="h-3 w-3 shrink-0" />
                        <span>{rule.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="signup-confirm-password"
                className="block text-xs font-semibold text-[#172B3A] mb-1.5"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock
                  className={`h-4 w-4 absolute left-3.5 top-3 ${
                    fieldErrors.confirmPassword ? 'text-rose-500' : 'text-slate-400'
                  }`}
                />
                <input
                  id="signup-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={(e) => handleFieldChange('confirmPassword', e.target.value)}
                  placeholder="Re-enter your password"
                  aria-invalid={Boolean(fieldErrors.confirmPassword)}
                  className={`input-field pl-10 pr-10 ${inputBorderClass(
                    fieldErrors.confirmPassword
                  )}`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 p-0.5 text-slate-400 hover:text-[#087F8C] transition-colors"
                  aria-label={
                    showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </div>

            {/* Terms & Conditions */}
            <div>
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.acceptTerms}
                  onChange={(e) => handleFieldChange('acceptTerms', e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#087F8C] focus:ring-[#087F8C]"
                />
                <span className="text-xs text-[#4A6073] leading-relaxed">
                  I agree to the{' '}
                  <span className="font-semibold text-[#172B3A]">
                    Terms &amp; Conditions
                  </span>{' '}
                  and understand MediTrack is a medication organization assistant.
                </span>
              </label>
              {fieldErrors.acceptTerms && (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {fieldErrors.acceptTerms}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-2.5"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#4A6073]">
            Already have a MediTrack account?{' '}
            <Link
              to="/login"
              className="font-bold text-[#087F8C] hover:text-[#066671] hover:underline"
            >
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
