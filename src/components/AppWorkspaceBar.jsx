import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Pill, ScanLine, RotateCcw } from 'lucide-react';
import { useMediTrack } from '../context/MediTrackContext';

export function AppWorkspaceBar() {
  const { resetDemoData } = useMediTrack();

  const tabClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 sm:gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
      isActive
        ? 'bg-[#087F8C] text-white shadow-sm'
        : 'text-[#4A6073] hover:text-[#172B3A] hover:bg-slate-100'
    }`;

  return (
    <div className="bg-white border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <NavLink to="/dashboard" className={tabClass}>
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </NavLink>
          <NavLink to="/reminders" className={tabClass}>
            <Pill className="h-4 w-4" />
            Smart Reminders
          </NavLink>
          <NavLink to="/scanner" className={tabClass}>
            <ScanLine className="h-4 w-4" />
            Prescription Scanner
          </NavLink>
        </div>

        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#4A6073] hover:border-[#087F8C]/40 hover:text-[#087F8C] transition-colors"
          title="Restore default sample medicines & prescriptions"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>
    </div>
  );
}
