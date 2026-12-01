import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogIn, ArrowRight, BellRing, ScanLine, LayoutDashboard } from 'lucide-react';
import { Logo } from './Logo';

export function Navbar({ onOpenAuth }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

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

  const isAppRoute = ['/dashboard', '/reminders', '/scanner'].includes(location.pathname);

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
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Main navigation">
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
            <Link
              to="/dashboard"
              className={navLinkClass(isAppRoute)}
            >
              Dashboard
            </Link>
            <button
              type="button"
              onClick={() => handleSectionLink('about')}
              className={navLinkClass(location.hash === '#about' || location.pathname === '/about')}
            >
              About
            </button>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-[#172B3A] hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              <LogIn className="h-4 w-4 text-[#087F8C]" />
              Login
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="btn-primary py-2 px-4 text-sm whitespace-nowrap"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </button>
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

          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('login');
              }}
              className="btn-outline w-full py-2"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth('signup');
              }}
              className="btn-primary w-full py-2"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
