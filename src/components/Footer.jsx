import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck, User } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (sectionId) => {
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
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <footer className="bg-white border-t border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Logo showTagline />
            <p className="text-sm text-[#4A6073] leading-relaxed">
              A smart healthcare companion designed to simplify prescription digitization,
              schedule accuracy, and daily medication adherence.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#DFF5F0] px-3 py-1 text-xs font-semibold text-[#066671]">
              <ShieldCheck className="h-3.5 w-3.5" />
              College Capstone Demonstration
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-sm font-bold text-[#172B3A] mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#4A6073]">
              <li>
                <Link
                  to="/"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-[#087F8C] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('features')}
                  className="hover:text-[#087F8C] transition-colors"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('how-it-works')}
                  className="hover:text-[#087F8C] transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#087F8C] transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToSection('about')}
                  className="hover:text-[#087F8C] transition-colors"
                >
                  About MediTrack
                </button>
              </li>
            </ul>
          </div>

          {/* Features Links */}
          <div>
            <h3 className="text-sm font-bold text-[#172B3A] mb-4">Core Modules</h3>
            <ul className="space-y-2.5 text-sm text-[#4A6073]">
              <li>
                <Link to="/reminders" className="hover:text-[#087F8C] transition-colors">
                  Smart Medicine Reminders
                </Link>
              </li>
              <li>
                <Link to="/scanner" className="hover:text-[#087F8C] transition-colors">
                  Prescription Scanner (Demo)
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#087F8C] transition-colors">
                  Daily Medication Tracker
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#087F8C] transition-colors">
                  Weekly Adherence Analytics
                </Link>
              </li>
              <li>
                <Link to="/scanner" className="hover:text-[#087F8C] transition-colors">
                  Prescription History Archive
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-sm font-bold text-[#172B3A] mb-4">Contact & Support</h3>
            <ul className="space-y-3 text-sm text-[#4A6073]">
              <li className="flex items-start gap-2.5">
                <User className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
                <span>Vivan Mehta</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
                <a
                  href="mailto:mehtaviv03@gmail.com"
                  className="hover:text-[#087F8C] transition-colors"
                >
                  mehtaviv03@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
                <a
                  href="tel:+918488824702"
                  className="hover:text-[#087F8C] transition-colors"
                >
                  +91 84888 24702
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
                <span>
                  Venus Atlantis, Prahladnagar, Ahmedabad, Gujarat - 380015
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#708496]">
          <p>© {new Date().getFullYear()} MediTrack Healthcare Technologies. All rights reserved.</p>
          <p>
            Demonstration prototype for academic review. Always verify prescriptions with a
            licensed healthcare professional.
          </p>
        </div>
      </div>
    </footer>
  );
}
