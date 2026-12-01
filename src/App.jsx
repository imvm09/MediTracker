import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MediTrackProvider } from './context/MediTrackContext';
import { Navbar } from './components/Navbar';
import { AppWorkspaceBar } from './components/AppWorkspaceBar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { RemindersPage } from './pages/RemindersPage';
import { ScannerPage } from './pages/ScannerPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const [authModal, setAuthModal] = useState({ open: false, mode: 'login' });

  const isAppWorkspace = ['/dashboard', '/reminders', '/scanner'].includes(
    location.pathname
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#172B3A]">
      <ScrollManager />
      <Navbar
        onOpenAuth={(mode) => setAuthModal({ open: true, mode: mode || 'login' })}
      />
      {isAppWorkspace && <AppWorkspaceBar />}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/reminders" element={<RemindersPage />} />
          <Route path="/scanner" element={<ScannerPage />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <AuthModal
        open={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}

export default function App() {
  return (
    <MediTrackProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MediTrackProvider>
  );
}
