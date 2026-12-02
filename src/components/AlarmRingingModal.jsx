import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { BellRing, CheckCircle2, Clock, Pill, Square, Utensils } from 'lucide-react';

function formatTime12h(time24) {
  if (!time24) return '08:00 AM';
  const [hStr, mStr] = time24.split(':');
  const h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${String(hour12).padStart(2, '0')}:${mStr} ${suffix}`;
}

export function AlarmRingingModal({
  alarm,
  defaultSnoozeMinutes = 5,
  onStop,
  onSnooze,
  onMarkTaken,
}) {
  const [snoozeDuration, setSnoozeDuration] = useState(defaultSnoozeMinutes);

  useEffect(() => {
    setSnoozeDuration(defaultSnoozeMinutes);
  }, [defaultSnoozeMinutes, alarm?.key]);

  if (!alarm) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B3A]/60 backdrop-blur-sm p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="alarm-modal-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-7 shadow-float border border-[#087F8C]/25 animate-page-enter">
        {/* Pulsing Bell Header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative flex items-center justify-center mb-4">
            <span className="absolute h-20 w-20 rounded-full bg-[#087F8C]/20 animate-ping" />
            <div className="relative h-16 w-16 rounded-2xl bg-[#087F8C] text-white flex items-center justify-center shadow-card">
              <Pill className="h-8 w-8" />
            </div>
            <span className="absolute -top-1.5 -right-1.5 h-7 w-7 rounded-full bg-[#DFF5F0] border-2 border-white text-[#087F8C] flex items-center justify-center shadow-xs">
              <BellRing className="h-3.5 w-3.5 animate-bounce" />
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DFF5F0] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#066671]">
            Medicine Alarm Ringing
          </span>

          <h2
            id="alarm-modal-title"
            className="mt-2.5 text-xl sm:text-2xl font-extrabold text-[#172B3A]"
          >
            Time to Take Your Medicine!
          </h2>
        </div>

        {/* Medicine Details Card */}
        <div className="mt-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-extrabold text-[#172B3A]">
              {alarm.medicine.name}
            </span>
            <span className="rounded-lg bg-[#DFF5F0] px-2.5 py-1 text-xs font-bold text-[#066671]">
              {alarm.medicine.dosage}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4A6073]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#172B3A]">
              <Clock className="h-3.5 w-3.5 text-[#087F8C]" />
              {formatTime12h(alarm.slotTime)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-3.5 w-3.5 text-[#087F8C]" />
              {alarm.medicine.instructions}
            </span>
          </div>
        </div>

        {/* Snooze Duration Selector */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#DCEBFA]/50 px-3.5 py-2.5">
          <span className="text-xs font-semibold text-[#172B3A]">Snooze for:</span>
          <div className="flex items-center gap-1.5">
            {[5, 10, 15].map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => setSnoozeDuration(mins)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  snoozeDuration === mins
                    ? 'bg-[#087F8C] text-white'
                    : 'bg-white text-[#4A6073] hover:text-[#172B3A]'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>
        </div>

        {/* Three Required Alarm Controls */}
        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={() => onMarkTaken(alarm)}
            className="btn-primary w-full py-3 text-sm"
          >
            <CheckCircle2 className="h-4 w-4" />
            MARK AS TAKEN
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onSnooze(alarm, snoozeDuration)}
              className="btn-secondary py-2.5 text-xs sm:text-sm"
            >
              <Clock className="h-4 w-4" />
              SNOOZE ({snoozeDuration}m)
            </button>

            <button
              type="button"
              onClick={() => onStop(alarm)}
              className="btn-outline py-2.5 text-xs sm:text-sm border-slate-300"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              STOP ALARM
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
