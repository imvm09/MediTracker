import React from 'react';
import {
  BellRing,
  CheckCircle2,
  Clock,
  FileText,
  Pill,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] py-4 sm:py-8 sm:px-6">
      {/* Subtle soft ambient shapes */}
      <div
        className="absolute -top-4 right-4 h-64 w-64 rounded-full bg-[#DFF5F0] opacity-75 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-2 left-0 h-56 w-56 rounded-full bg-[#DCEBFA] opacity-75 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative flex items-center justify-center">
        {/* Smartphone Mockup */}
        <div className="relative z-10 w-[290px] sm:w-[315px] rounded-[2.4rem] bg-[#172B3A] p-2.5 shadow-float ring-1 ring-[#172B3A]/10">
          {/* Top Speaker Notch */}
          <div className="mx-auto mb-2 mt-1 h-4 w-24 rounded-full bg-[#0f1f2b] flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#087F8C]" />
            <span className="h-1 w-8 rounded-full bg-slate-700" />
          </div>

          {/* Phone Screen */}
          <div className="rounded-[1.85rem] bg-[#F8FAFC] p-4 space-y-3.5 overflow-hidden">
            {/* App Top Bar */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-[#4A6073]">Today’s Care Plan</p>
                <p className="text-sm font-bold text-[#172B3A]">Good Morning, Alex</p>
              </div>
              <div className="h-9 w-9 rounded-xl bg-[#DFF5F0] flex items-center justify-center text-[#087F8C]">
                <BellRing className="h-4 w-4" />
              </div>
            </div>

            {/* Adherence Summary Pill */}
            <div className="rounded-2xl bg-[#087F8C] p-3.5 text-white flex items-center justify-between shadow-sm">
              <div>
                <p className="text-[11px] text-[#DFF5F0] font-medium">Daily Adherence</p>
                <p className="text-xl font-bold tracking-tight mt-0.5">86% On Track</p>
                <p className="text-[11px] text-white/80 mt-0.5">4 of 5 doses completed</p>
              </div>
              <div className="h-12 w-12 rounded-full border-4 border-[#DFF5F0]/40 border-t-[#DFF5F0] flex items-center justify-center text-xs font-bold">
                4/5
              </div>
            </div>

            {/* Medicine Reminders List */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#172B3A]">Upcoming Doses</span>
                <span className="text-[11px] font-semibold text-[#087F8C]">View all</span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-slate-200/80 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#172B3A]">Metformin 500mg</p>
                    <p className="text-[10px] text-[#4A6073]">08:00 AM • After Food</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#DFF5F0] px-2 py-0.5 text-[10px] font-semibold text-[#066671]">
                  Taken
                </span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-[#087F8C]/25 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-[#DCEBFA] text-[#172B3A] flex items-center justify-center">
                    <Clock className="h-4 w-4 text-[#087F8C]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#172B3A]">Vitamin D3 2000 IU</p>
                    <p className="text-[10px] text-[#4A6073]">01:30 PM • With Food</p>
                  </div>
                </div>
                <span className="rounded-full bg-[#DCEBFA] px-2 py-0.5 text-[10px] font-semibold text-[#172B3A]">
                  Next
                </span>
              </div>

              <div className="rounded-xl bg-white p-2.5 border border-slate-200/80 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-slate-100 text-[#4A6073] flex items-center justify-center">
                    <Pill className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#172B3A]">Atorvastatin 10mg</p>
                    <p className="text-[10px] text-[#4A6073]">09:00 PM • After Food</p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-[#4A6073]">
                  Pending
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Digital Prescription Card (Right) */}
        <div className="hidden sm:block absolute -right-2 xl:-right-4 top-6 z-20 w-48 lg:w-52 rounded-2xl bg-white p-3.5 shadow-float border border-slate-200/90 animate-float-slow">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-[#087F8C] text-white flex items-center justify-center">
                <ScanLine className="h-3.5 w-3.5" />
              </div>
              <span className="text-xs font-bold text-[#172B3A]">Digital Rx</span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DFF5F0] px-2 py-0.5 text-[10px] font-semibold text-[#066671]">
              <Sparkles className="h-2.5 w-2.5" />
              Scanned
            </span>
          </div>

          <div className="relative rounded-xl bg-[#F8FAFC] border border-slate-200/70 p-2.5 space-y-1.5 overflow-hidden">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#087F8C]">
              <FileText className="h-3 w-3" />
              Dr. Elena Vance, MD
            </div>
            <div className="h-1.5 w-3/4 rounded bg-slate-200" />
            <div className="pt-1 space-y-1 text-[10px] text-[#172B3A]">
              <div className="flex justify-between">
                <span className="font-semibold">Rosuvastatin</span>
                <span className="text-[#4A6073]">10 mg</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Frequency</span>
                <span className="text-[#4A6073]">Once Daily</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Reminder Notification Badge (Bottom Left) */}
        <div className="hidden sm:flex absolute -left-2 xl:-left-4 -bottom-3 z-20 items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-float border border-slate-200/90">
          <div className="h-9 w-9 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center shrink-0">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#172B3A]">Smart Alert Active</p>
            <p className="text-[11px] text-[#4A6073]">Never miss a scheduled dose</p>
          </div>
        </div>
      </div>
    </div>
  );
}
