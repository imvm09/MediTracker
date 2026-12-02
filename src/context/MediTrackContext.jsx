import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import {
  INITIAL_MEDICINES,
  INITIAL_PRESCRIPTIONS,
  BASE_WEEKLY_ADHERENCE,
} from '../data/seedData';

const STORAGE_KEYS = {
  medicines: 'meditrack_medicines_v1',
  prescriptions: 'meditrack_prescriptions_v1',
  sessionLocal: 'meditrack_session_v1',
  sessionTemp: 'meditrack_session_temp_v1',
  registeredUsers: 'meditrack_registered_users_v1',
};

const SEEDED_DEMO_USERS = [
  {
    id: 'user-demo-1',
    name: 'Alex Morgan',
    email: 'alex.morgan@meditrack.demo',
    mobile: '9876543210',
    password: 'MediTrack@123',
    createdAt: '2026-01-15T09:00:00.000Z',
  },
];

function loadInitialUsers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.registeredUsers);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Fallback to seeded demo user
  }
  return SEEDED_DEMO_USERS;
}

function loadInitialSession() {
  try {
    const localSession = localStorage.getItem(STORAGE_KEYS.sessionLocal);
    if (localSession) {
      const parsed = JSON.parse(localSession);
      if (parsed && parsed.isAuthenticated) return { ...parsed, rememberMe: true };
    }
    const tempSession = sessionStorage.getItem(STORAGE_KEYS.sessionTemp);
    if (tempSession) {
      const parsed = JSON.parse(tempSession);
      if (parsed && parsed.isAuthenticated) return { ...parsed, rememberMe: false };
    }
  } catch {
    // Ignore storage read issues
  }
  return null;
}

const MediTrackContext = createContext(null);

export function MediTrackProvider({ children }) {
  const [medicines, setMedicines] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.medicines);
      return saved ? JSON.parse(saved) : INITIAL_MEDICINES;
    } catch {
      return INITIAL_MEDICINES;
    }
  });

  const [prescriptions, setPrescriptions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.prescriptions);
      return saved ? JSON.parse(saved) : INITIAL_PRESCRIPTIONS;
    } catch {
      return INITIAL_PRESCRIPTIONS;
    }
  });

  const [registeredUsers, setRegisteredUsers] = useState(loadInitialUsers);
  const [user, setUser] = useState(loadInitialSession);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.medicines, JSON.stringify(medicines));
    } catch {
      // Ignore storage quota errors
    }
  }, [medicines]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.prescriptions, JSON.stringify(prescriptions));
    } catch {
      // Ignore storage quota errors
    }
  }, [prescriptions]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.registeredUsers,
        JSON.stringify(registeredUsers)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [registeredUsers]);

  const persistSession = (sessionObj, rememberMe) => {
    try {
      if (!sessionObj) {
        localStorage.removeItem(STORAGE_KEYS.sessionLocal);
        sessionStorage.removeItem(STORAGE_KEYS.sessionTemp);
        return;
      }
      if (rememberMe) {
        localStorage.setItem(STORAGE_KEYS.sessionLocal, JSON.stringify(sessionObj));
        sessionStorage.removeItem(STORAGE_KEYS.sessionTemp);
      } else {
        sessionStorage.setItem(STORAGE_KEYS.sessionTemp, JSON.stringify(sessionObj));
        localStorage.removeItem(STORAGE_KEYS.sessionLocal);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const addToast = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = ({ email, password, rememberMe = true }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = registeredUsers.find(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (!matched || matched.password !== password) {
      return {
        ok: false,
        error: 'Invalid email address or password. Please check your credentials and try again.',
      };
    }

    const firstName = matched.name.trim().split(/\s+/)[0] || 'User';
    const sessionUser = {
      id: matched.id,
      name: matched.name,
      firstName,
      email: matched.email,
      mobile: matched.mobile,
      isAuthenticated: true,
      rememberMe,
    };

    setUser(sessionUser);
    persistSession(sessionUser, rememberMe);
    addToast(`Welcome back, ${firstName}!`, 'success');
    return { ok: true, user: sessionUser };
  };

  const register = ({ name, email, mobile, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = registeredUsers.some(
      (u) => u.email.toLowerCase() === normalizedEmail
    );

    if (exists) {
      return {
        ok: false,
        field: 'email',
        error: 'An account with this email address already exists.',
      };
    }

    const cleanName = name.trim().replace(/\s+/g, ' ');
    const firstName = cleanName.split(' ')[0] || 'User';
    const newUserRecord = {
      id: `user-${Date.now()}`,
      name: cleanName,
      email: normalizedEmail,
      mobile: mobile.trim(),
      password,
      createdAt: new Date().toISOString(),
    };

    setRegisteredUsers((prev) => [...prev, newUserRecord]);

    const sessionUser = {
      id: newUserRecord.id,
      name: newUserRecord.name,
      firstName,
      email: newUserRecord.email,
      mobile: newUserRecord.mobile,
      isAuthenticated: true,
      rememberMe: true,
    };

    setUser(sessionUser);
    persistSession(sessionUser, true);
    addToast(`Account created! Welcome to MediTrack, ${firstName}.`, 'success');
    return { ok: true, user: sessionUser };
  };

  const checkRegisteredEmail = (email) => {
    const normalizedEmail = email.trim().toLowerCase();
    return registeredUsers.some((u) => u.email.toLowerCase() === normalizedEmail);
  };

  const resetDemoPassword = (email, newPassword) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = registeredUsers.some(
      (u) => u.email.toLowerCase() === normalizedEmail
    );
    if (!exists) {
      return {
        ok: false,
        error: 'No registered MediTrack account was found for that email address.',
      };
    }
    setRegisteredUsers((prev) =>
      prev.map((u) =>
        u.email.toLowerCase() === normalizedEmail
          ? { ...u, password: newPassword }
          : u
      )
    );
    addToast('Demo password updated. You can now log in with your new password.', 'success');
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    persistSession(null, false);
    addToast('You have been logged out securely.', 'info');
  };

  const addMedicine = (medicineData) => {
    const newMed = {
      id: `med-${Date.now()}`,
      statusToday: 'Pending',
      category: 'Prescribed',
      notes: '',
      ...medicineData,
    };
    setMedicines((prev) => [newMed, ...prev]);
    addToast(`${newMed.name} (${newMed.dosage}) added to your schedule.`, 'success');
    return newMed;
  };

  const updateMedicine = (id, updates) => {
    setMedicines((prev) =>
      prev.map((med) => (med.id === id ? { ...med, ...updates } : med))
    );
    addToast('Medicine details updated.', 'success');
  };

  const deleteMedicine = (id) => {
    const target = medicines.find((m) => m.id === id);
    setMedicines((prev) => prev.filter((med) => med.id !== id));
    addToast(
      target ? `${target.name} removed from schedule.` : 'Medicine deleted.',
      'info'
    );
  };

  const setDoseStatus = (id, statusToday) => {
    const target = medicines.find((m) => m.id === id);
    setMedicines((prev) =>
      prev.map((med) => (med.id === id ? { ...med, statusToday } : med))
    );
    if (target) {
      if (statusToday === 'Taken') {
        addToast(`Marked ${target.name} as taken.`, 'success');
      } else if (statusToday === 'Missed') {
        addToast(`Marked ${target.name} as missed.`, 'warning');
      } else {
        addToast(`Reset ${target.name} to pending.`, 'info');
      }
    }
  };

  const addPrescription = (rxRecord) => {
    const newRx = {
      id: `rx-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0],
      verified: true,
      ...rxRecord,
    };
    setPrescriptions((prev) => [newRx, ...prev]);
    addToast('Prescription saved to your history.', 'success');
    return newRx;
  };

  const deletePrescription = (id) => {
    setPrescriptions((prev) => prev.filter((rx) => rx.id !== id));
    addToast('Prescription record removed.', 'info');
  };

  const resetDemoData = () => {
    setMedicines(INITIAL_MEDICINES);
    setPrescriptions(INITIAL_PRESCRIPTIONS);
    addToast('Demo data restored to default sample dataset.', 'info');
  };

  const stats = useMemo(() => {
    const totalMedicines = medicines.length;
    const todaysDoses = medicines.length;
    const takenCount = medicines.filter((m) => m.statusToday === 'Taken').length;
    const pendingCount = medicines.filter((m) => m.statusToday === 'Pending').length;
    const missedCount = medicines.filter((m) => m.statusToday === 'Missed').length;
    const adherenceRate =
      todaysDoses > 0 ? Math.round((takenCount / todaysDoses) * 100) : 0;

    return {
      totalMedicines,
      todaysDoses,
      takenCount,
      pendingCount,
      missedCount,
      adherenceRate,
    };
  }, [medicines]);

  const weeklyAdherence = useMemo(() => {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const todayShort = dayNames[new Date().getDay()];
    return BASE_WEEKLY_ADHERENCE.map((entry) => {
      if (entry.day === todayShort) {
        return {
          ...entry,
          adherence: stats.adherenceRate,
          taken: stats.takenCount,
          missed: stats.missedCount + stats.pendingCount,
        };
      }
      return entry;
    });
  }, [stats]);

  const value = {
    medicines,
    prescriptions,
    user,
    registeredUsers,
    stats,
    weeklyAdherence,
    login,
    register,
    logout,
    checkRegisteredEmail,
    resetDemoPassword,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    setDoseStatus,
    addPrescription,
    deletePrescription,
    resetDemoData,
    addToast,
  };

  return (
    <MediTrackContext.Provider value={value}>
      {children}
      {/* Toast Notification Stack */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((toast) => {
          const styles =
            toast.type === 'success'
              ? 'border-[#087F8C]/25 bg-white text-[#172B3A]'
              : toast.type === 'warning'
              ? 'border-amber-300 bg-white text-[#172B3A]'
              : 'border-[#DCEBFA] bg-white text-[#172B3A]';
          const Icon =
            toast.type === 'success'
              ? CheckCircle2
              : toast.type === 'warning'
              ? AlertCircle
              : Info;
          const iconColor =
            toast.type === 'success'
              ? 'text-[#087F8C]'
              : toast.type === 'warning'
              ? 'text-amber-500'
              : 'text-sky-600';

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-float animate-page-enter ${styles}`}
            >
              <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
              <p className="text-sm font-medium flex-1 leading-snug">{toast.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-0.5"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </MediTrackContext.Provider>
  );
}

export function useMediTrack() {
  const ctx = useContext(MediTrackContext);
  if (!ctx) {
    throw new Error('useMediTrack must be used within a MediTrackProvider');
  }
  return ctx;
}
