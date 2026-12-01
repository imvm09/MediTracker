import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BellRing,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Pill,
  Plus,
  ScanLine,
  TrendingUp,
  AlertCircle,
  Utensils,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from 'recharts';
import { useMediTrack } from '../context/MediTrackContext';
import { DashboardSkeleton } from '../components/SkeletonLoader';
import { PrescriptionDetailModal } from '../components/PrescriptionDetailModal';

function formatTime12h(time24) {
  if (!time24) return '08:00 AM';
  const [hStr, mStr] = time24.split(':');
  const h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${String(hour12).padStart(2, '0')}:${mStr} ${suffix}`;
}

export function DashboardPage() {
  const {
    medicines,
    prescriptions,
    user,
    stats,
    weeklyAdherence,
    setDoseStatus,
    resetDemoData,
  } = useMediTrack();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRx, setSelectedRx] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 260);
    return () => clearTimeout(timer);
  }, []);

  const todayFormatted = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }, []);

  const sortedSchedule = useMemo(() => {
    const filtered =
      statusFilter === 'All'
        ? medicines
        : medicines.filter((m) => m.statusToday === statusFilter);
    return [...filtered].sort((a, b) =>
      (a.reminderTime || '').localeCompare(b.reminderTime || '')
    );
  }, [medicines, statusFilter]);

  const upcomingReminders = useMemo(() => {
    return [...medicines]
      .filter((m) => m.statusToday === 'Pending')
      .sort((a, b) => (a.reminderTime || '').localeCompare(b.reminderTime || ''))
      .slice(0, 4);
  }, [medicines]);

  const scrollToSchedule = () => {
    const el = document.getElementById('todays-schedule');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const statusBadge = (status) => {
    if (status === 'Taken') {
      return 'bg-[#DFF5F0] text-[#066671] border-[#087F8C]/15';
    }
    if (status === 'Missed') {
      return 'bg-rose-50 text-rose-700 border-rose-200';
    }
    return 'bg-[#DCEBFA] text-[#172B3A] border-sky-200';
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 animate-page-enter space-y-8">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#087F8C] bg-[#DFF5F0] px-3 py-1 rounded-full mb-2.5">
            <Calendar className="h-3.5 w-3.5" />
            {todayFormatted}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
            Good Morning, {user?.firstName || 'Alex'}!
          </h1>
          <p className="text-sm text-[#4A6073] mt-1">
            Here is your daily medication summary, upcoming reminders, and adherence
            progress.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigate('/reminders?new=true')}
            className="btn-primary py-2.5 px-4"
          >
            <Plus className="h-4 w-4" />
            Add Medicine
          </button>
          <button
            type="button"
            onClick={() => navigate('/scanner')}
            className="btn-secondary py-2.5 px-4"
          >
            <ScanLine className="h-4 w-4" />
            Scan Prescription
          </button>
          <button
            type="button"
            onClick={scrollToSchedule}
            className="btn-outline py-2.5 px-4"
          >
            <Clock className="h-4 w-4 text-[#087F8C]" />
            View Schedule
          </button>
        </div>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="med-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6073]">
                  Total Medicines
                </span>
                <div className="h-10 w-10 rounded-xl bg-[#DCEBFA] text-[#087F8C] flex items-center justify-center">
                  <Pill className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#172B3A]">
                {stats.totalMedicines}
              </p>
              <p className="mt-1 text-xs text-[#4A6073]">Active prescriptions tracked</p>
            </div>

            <div className="med-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6073]">
                  Today’s Doses
                </span>
                <div className="h-10 w-10 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                  <Calendar className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#172B3A]">
                {stats.todaysDoses}
              </p>
              <p className="mt-1 text-xs text-[#4A6073]">Scheduled across today</p>
            </div>

            <div className="med-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6073]">
                  Doses Taken
                </span>
                <div className="h-10 w-10 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#087F8C]">
                {stats.takenCount}
              </p>
              <p className="mt-1 text-xs text-[#066671] font-medium">
                {stats.adherenceRate}% adherence today
              </p>
            </div>

            <div className="med-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4A6073]">
                  Pending Doses
                </span>
                <div className="h-10 w-10 rounded-xl bg-[#DCEBFA] text-[#172B3A] flex items-center justify-center">
                  <BellRing className="h-5 w-5 text-[#087F8C]" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-[#172B3A]">
                {stats.pendingCount}
              </p>
              <p className="mt-1 text-xs text-[#4A6073]">
                {stats.missedCount > 0
                  ? `${stats.missedCount} missed dose logged`
                  : 'All remaining doses on schedule'}
              </p>
            </div>
          </div>

          {/* Main Grid: Today's Medication Schedule + Right Analytics & Reminders */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Today's Medication Schedule */}
            <div
              id="todays-schedule"
              className="lg:col-span-7 med-card p-5 sm:p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#172B3A]">
                    Today’s Medication Schedule
                  </h2>
                  <p className="text-xs text-[#4A6073] mt-0.5">
                    Confirm doses as you take them to update daily adherence.
                  </p>
                </div>

                {/* Filter Pills */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {['All', 'Pending', 'Taken', 'Missed'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setStatusFilter(tab)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                        statusFilter === tab
                          ? 'bg-[#087F8C] text-white'
                          : 'bg-[#F8FAFC] text-[#4A6073] hover:bg-slate-200/60'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="rounded-xl bg-[#F8FAFC] p-3.5 border border-slate-200/70">
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span className="text-[#172B3A]">Daily Progress</span>
                  <span className="text-[#087F8C]">
                    {stats.takenCount} of {stats.todaysDoses} doses ({stats.adherenceRate}%)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#087F8C] transition-all duration-500"
                    style={{ width: `${stats.adherenceRate}%` }}
                  />
                </div>
              </div>

              {sortedSchedule.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-[#F8FAFC] py-10 px-6 text-center space-y-3">
                  <div className="mx-auto h-12 w-12 rounded-2xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                    <Pill className="h-6 w-6" />
                  </div>
                  <h3 className="text-sm font-bold text-[#172B3A]">
                    No medicines match this filter
                  </h3>
                  <p className="text-xs text-[#4A6073] max-w-xs mx-auto">
                    {medicines.length === 0
                      ? 'Your medication schedule is empty. Add a medicine or restore the sample dataset.'
                      : 'Try switching the status filter above or add a new medicine reminder.'}
                  </p>
                  <div className="flex items-center justify-center gap-2 pt-1">
                    {medicines.length === 0 ? (
                      <button
                        type="button"
                        onClick={resetDemoData}
                        className="btn-secondary text-xs py-2 px-4"
                      >
                        Restore Sample Data
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setStatusFilter('All')}
                        className="btn-outline text-xs py-2 px-4"
                      >
                        Show All Doses
                      </button>
                    )}
                    <Link to="/reminders?new=true" className="btn-primary text-xs py-2 px-4">
                      Add Medicine
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {sortedSchedule.map((med) => (
                    <div
                      key={med.id}
                      className="rounded-xl border border-slate-200/80 bg-white p-4 hover:border-[#087F8C]/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                            med.statusToday === 'Taken'
                              ? 'bg-[#DFF5F0] text-[#087F8C]'
                              : med.statusToday === 'Missed'
                              ? 'bg-rose-50 text-rose-600'
                              : 'bg-[#DCEBFA] text-[#087F8C]'
                          }`}
                        >
                          {med.statusToday === 'Taken' ? (
                            <CheckCircle2 className="h-5 w-5" />
                          ) : med.statusToday === 'Missed' ? (
                            <AlertCircle className="h-5 w-5" />
                          ) : (
                            <Pill className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-bold text-[#172B3A]">
                              {med.name}
                            </h3>
                            <span className="text-xs font-semibold text-[#087F8C] bg-[#DFF5F0]/70 px-2 py-0.5 rounded-md">
                              {med.dosage}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge(
                                med.statusToday
                              )}`}
                            >
                              {med.statusToday}
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4A6073]">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5 text-[#087F8C]" />
                              {formatTime12h(med.reminderTime)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Utensils className="h-3.5 w-3.5 text-[#087F8C]" />
                              {med.instructions}
                            </span>
                            <span>• {med.frequency}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        {med.statusToday !== 'Taken' ? (
                          <button
                            type="button"
                            onClick={() => setDoseStatus(med.id, 'Taken')}
                            className="btn-primary py-1.5 px-3.5 text-xs"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Mark as Taken
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDoseStatus(med.id, 'Pending')}
                            className="btn-outline py-1.5 px-3 text-xs"
                          >
                            Undo
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Chart + Upcoming Reminders */}
            <div className="lg:col-span-5 space-y-6">
              {/* Weekly Medication Adherence Chart */}
              <div className="med-card p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-bold text-[#172B3A]">
                      Weekly Medication Adherence
                    </h2>
                    <p className="text-xs text-[#4A6073]">
                      7-day percentage of scheduled doses taken
                    </p>
                  </div>
                  <div className="h-9 w-9 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                </div>

                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={weeklyAdherence}
                      margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#E2E8F0"
                      />
                      <XAxis
                        dataKey="day"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#4A6073', fontSize: 12, fontWeight: 500 }}
                      />
                      <YAxis
                        width={42}
                        domain={[0, 100]}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#708496', fontSize: 11 }}
                        unit="%"
                      />
                      <Tooltip
                        cursor={{ fill: '#F1F5F9' }}
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #E2E8F0',
                          boxShadow: '0 8px 24px rgba(23,43,58,0.08)',
                          fontSize: '12px',
                        }}
                        formatter={(value) => [`${value}%`, 'Adherence']}
                      />
                      <Bar dataKey="adherence" radius={[8, 8, 4, 4]} maxBarSize={34}>
                        {weeklyAdherence.map((entry, idx) => (
                          <Cell
                            key={`cell-${idx}`}
                            fill={entry.adherence >= 85 ? '#087F8C' : '#65B2BA'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Upcoming Reminders */}
              <div className="med-card p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-bold text-[#172B3A]">
                      Upcoming Reminders
                    </h2>
                    <p className="text-xs text-[#4A6073]">Next scheduled doses</p>
                  </div>
                  <Link
                    to="/reminders"
                    className="text-xs font-semibold text-[#087F8C] hover:underline"
                  >
                    Manage all
                  </Link>
                </div>

                {upcomingReminders.length === 0 ? (
                  <div className="rounded-xl bg-[#DFF5F0]/60 p-4 text-center">
                    <p className="text-xs font-semibold text-[#066671]">
                      All pending doses for today are complete!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {upcomingReminders.map((rem) => (
                      <div
                        key={rem.id}
                        className="flex items-center justify-between rounded-xl bg-[#F8FAFC] border border-slate-200/70 px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-[#DCEBFA] text-[#087F8C] flex items-center justify-center">
                            <BellRing className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#172B3A]">
                              {rem.name} ({rem.dosage})
                            </p>
                            <p className="text-[11px] text-[#4A6073]">
                              {rem.instructions}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs font-bold text-[#087F8C]">
                          {formatTime12h(rem.reminderTime)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Recent Prescription Uploads */}
          <div className="med-card p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg font-bold text-[#172B3A]">
                  Recent Prescription Uploads
                </h2>
                <p className="text-xs text-[#4A6073]">
                  Digitized prescriptions stored in your MediTrack history
                </p>
              </div>
              <Link to="/scanner" className="btn-secondary py-2 px-4 text-xs self-start">
                <ScanLine className="h-3.5 w-3.5" />
                Scan New Prescription
              </Link>
            </div>

            {prescriptions.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-[#F8FAFC] p-8 text-center">
                <p className="text-sm font-bold text-[#172B3A]">
                  No prescriptions uploaded yet
                </p>
                <p className="text-xs text-[#4A6073] mt-1">
                  Use the Prescription Scanner to upload and archive your first
                  prescription.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {prescriptions.slice(0, 6).map((rx) => (
                  <div
                    key={rx.id}
                    className="rounded-xl border border-slate-200/80 bg-[#F8FAFC]/60 p-4 hover:bg-white hover:border-[#087F8C]/30 transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center shrink-0">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#172B3A] truncate">
                            {rx.doctorName}
                          </p>
                          <p className="text-xs text-[#4A6073] truncate">
                            {rx.fileName}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/70">
                      <span className="text-xs text-[#708496]">
                        {rx.medicines?.length || 1} medicine
                        {(rx.medicines?.length || 1) > 1 ? 's' : ''} • {rx.uploadedAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedRx(rx)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F8C] hover:text-[#066671]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <PrescriptionDetailModal
        prescription={selectedRx}
        onClose={() => setSelectedRx(null)}
      />
    </div>
  );
}
