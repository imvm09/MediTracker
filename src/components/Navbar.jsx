import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  ChevronDown,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  ScanLine,
  X,
} from 'lucide-react';
import { Logo } from './Logo';
import { ConfirmDialog } from './ConfirmDialog';
import { useMediTrack } from '../context/MediTrackContext';

function getInitials(name = 'User') {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase();
}

export function Navbar() {
  const { user, logout } = useMediTrack();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const profileRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setProfileOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const handleSectionLink = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(`/#${sectionId}`);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleConfirmLogout = () => {
    setLogoutConfirmOpen(false);
    setProfileOpen(false);
    setMobileOpen(false);
    logout();
    navigate('/login', { replace: true });
  };

  const isAppRoute = ['/dashboard', '/reminders', '/scanner'].includes(
    location.pathname
  );

  const navLinkClass = (active) =>
    `text-sm font-medium transition-colors px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
      active
        ? 'text-[#087F8C] font-semibold bg-[#DFF5F0]/60'
        : 'text-[#4A6073] hover:text-[#087F8C]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 focus:outline-none"
          >
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-6"
            aria-label="Main navigation"
          >
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={navLinkClass(location.pathname === '/' && !location.hash)}
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => handleSectionLink('features')}
              className={navLinkClass(location.hash === '#features')}
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('how-it-works')}
              className={navLinkClass(location.hash === '#how-it-works')}
            >
              How It Works
            </button>
            <Link to="/dashboard" className={navLinkClass(isAppRoute)}>
              Dashboard
            </Link>
            <button
              type="button"
              onClick={() => handleSectionLink('about')}
              className={navLinkClass(
                location.hash === '#about' || location.pathname === '/about'
              )}
            >
              About
            </button>
          </nav>

          {/* Desktop Actions / Authenticated Profile Menu */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {user?.isAuthenticated ? (
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white pl-2 pr-3 py-1.5 shadow-xs hover:border-[#087F8C]/40 transition-all"
                >
                  <span className="h-8 w-8 rounded-lg bg-[#087F8C] text-white text-xs font-bold flex items-center justify-center">
                    {getInitials(user.name)}
                  </span>
                  <div className="text-left leading-tight">
                    <p className="text-xs font-bold text-[#172B3A] max-w-[130px] truncate">
                      {user.name}
                    </p>
                    <p className="text-[11px] text-[#4A6073] max-w-[130px] truncate">
                      {user.email}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-[#4A6073] transition-transform ${
                      profileOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {profileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-slate-200 shadow-float py-2 z-50 animate-page-enter"
                  >
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="text-xs font-bold text-[#172B3A] truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-[#4A6073] truncate">{user.email}</p>
                    </div>

                    <div className="py-1">
                      <Link
                        to="/dashboard"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#172B3A] hover:bg-[#F8FAFC] hover:text-[#087F8C]"
                      >
                        <LayoutDashboard className="h-4 w-4 text-[#087F8C]" />
                        Health Dashboard
                      </Link>
                      <Link
                        to="/reminders"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#172B3A] hover:bg-[#F8FAFC] hover:text-[#087F8C]"
                      >
                        <BellRing className="h-4 w-4 text-[#087F8C]" />
                        Smart Reminders
                      </Link>
                      <Link
                        to="/scanner"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#172B3A] hover:bg-[#F8FAFC] hover:text-[#087F8C]"
                      >
                        <ScanLine className="h-4 w-4 text-[#087F8C]" />
                        Prescription Scanner
                      </Link>
                    </div>

                    <div className="pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileOpen(false);
                          setLogoutConfirmOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-[#172B3A] hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  <LogIn className="h-4 w-4 text-[#087F8C]" />
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="btn-primary py-2 px-4 text-sm whitespace-nowrap"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile/Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden rounded-xl p-2 text-[#172B3A] hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 animate-page-enter">
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#172B3A] hover:bg-[#DFF5F0]/50"
          >
            Home
          </Link>
          <button
            type="button"
            onClick={() => handleSectionLink('features')}
            className="w-full text-left rounded-xl px-3 py-2.5 text-sm font-medium text-[#172B3A] hover:bg-[#DFF5F0]/50"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('how-it-works')}
            className="w-full text-left rounded-xl px-3 py-2.5 text-sm font-medium text-[#172B3A] hover:bg-[#DFF5F0]/50"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('about')}
            className="w-full text-left rounded-xl px-3 py-2.5 text-sm font-medium text-[#172B3A] hover:bg-[#DFF5F0]/50"
          >
            About
          </button>

          <div className="pt-2 border-t border-slate-100 space-y-1">
            <p className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Platform Workspace
            </p>
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#087F8C] bg-[#DFF5F0]/50"
            >
              <LayoutDashboard className="h-4 w-4" />
              Health Dashboard
            </Link>
            <Link
              to="/reminders"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#172B3A] hover:bg-slate-50"
            >
              <BellRing className="h-4 w-4 text-[#087F8C]" />
              Medicine Reminders
            </Link>
            <Link
              to="/scanner"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-[#172B3A] hover:bg-slate-50"
            >
              <ScanLine className="h-4 w-4 text-[#087F8C]" />
              Prescription Scanner
            </Link>
          </div>

          {user?.isAuthenticated ? (
            <div className="pt-3 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center gap-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-3 py-2.5">
                <span className="h-9 w-9 rounded-lg bg-[#087F8C] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {getInitials(user.name)}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#172B3A] truncate">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-[#4A6073] truncate">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setLogoutConfirmOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-100 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          ) : (
            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="btn-outline w-full py-2"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full py-2"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Logout Confirmation Dialog */}
      <ConfirmDialog
        open={logoutConfirmOpen}
        title="Confirm Logout"
        description="Are you sure you want to log out?"
        confirmLabel="Logout"
        cancelLabel="Cancel"
        onConfirm={handleConfirmLogout}
        onCancel={() => setLogoutConfirmOpen(false)}
      />
    </header>
  );
}
