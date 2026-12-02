export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function validateEmail(email) {
  if (!email || !email.trim()) {
    return 'Email address is required.';
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return 'Please enter a valid email address (e.g., name@example.com).';
  }
  return '';
}

export function validateLoginPassword(password) {
  if (!password) {
    return 'Password is required.';
  }
  if (password.trim().length === 0) {
    return 'Password cannot contain only spaces.';
  }
  return '';
}

export function validateFullName(name) {
  if (!name || name.trim().length === 0) {
    return 'Full name is required.';
  }
  const normalized = name.trim().replace(/\s+/g, ' ');
  if (normalized.length < 3) {
    return 'Full name must be at least 3 characters long.';
  }
  if (!/^[A-Za-z][A-Za-z\s.'-]*$/.test(normalized)) {
    return 'Full name may only contain letters and normal spaces.';
  }
  return '';
}

export function validateIndianMobile(mobile) {
  if (!mobile || !mobile.trim()) {
    return 'Mobile number is required.';
  }
  const trimmed = mobile.trim();
  if (/[A-Za-z]/.test(trimmed)) {
    return 'Mobile number cannot contain letters.';
  }
  if (!/^\d+$/.test(trimmed)) {
    return 'Enter digits only without spaces, dashes, or symbols.';
  }
  if (!INDIAN_MOBILE_REGEX.test(trimmed)) {
    return 'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
  }
  return '';
}

export function getPasswordCriteria(password = '') {
  return {
    minLength: password.length >= 8,
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecial: /[^A-Za-z0-9\s]/.test(password),
  };
}

export function getPasswordStrength(password = '') {
  if (!password) {
    return { label: '', score: 0, color: 'bg-slate-200', textColor: 'text-slate-400' };
  }
  const criteria = getPasswordCriteria(password);
  const passed = Object.values(criteria).filter(Boolean).length;

  if (passed <= 2) {
    return {
      label: 'Weak',
      score: 1,
      color: 'bg-rose-500',
      textColor: 'text-rose-600',
    };
  }
  if (passed <= 4) {
    return {
      label: 'Medium',
      score: 2,
      color: 'bg-amber-500',
      textColor: 'text-amber-600',
    };
  }
  return {
    label: 'Strong',
    score: 3,
    color: 'bg-[#087F8C]',
    textColor: 'text-[#087F8C]',
  };
}

export function validateStrongPassword(password) {
  if (!password) {
    return 'Password is required.';
  }
  if (password.trim().length === 0) {
    return 'Password cannot contain only spaces.';
  }
  const criteria = getPasswordCriteria(password);
  if (!criteria.minLength) {
    return 'Password must be at least 8 characters long.';
  }
  if (!criteria.hasUpper) {
    return 'Password must include at least one uppercase letter.';
  }
  if (!criteria.hasLower) {
    return 'Password must include at least one lowercase letter.';
  }
  if (!criteria.hasNumber) {
    return 'Password must include at least one number.';
  }
  if (!criteria.hasSpecial) {
    return 'Password must include at least one special character (e.g., @, #, $, !).';
  }
  return '';
}
