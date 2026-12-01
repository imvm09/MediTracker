import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BellRing,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Pill,
  Plus,
  Search,
  Trash2,
  Utensils,
  X,
  AlertCircle,
} from 'lucide-react';
import { useMediTrack } from '../context/MediTrackContext';
import { ConfirmDialog } from '../components/ConfirmDialog';

const todayISO = new Date().toISOString().split('T')[0];
const twoWeeksISO = (() => {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().split('T')[0];
})();

const EMPTY_FORM = {
  name: '',
  dosage: '',
  frequency: 'Once Daily',
  startDate: todayISO,
  endDate: twoWeeksISO,
  reminderTime: '08:00',
  instructions: 'After Food',
  notes: '',
};

function formatTime12h(time24) {
  if (!time24) return '08:00 AM';
  const [hStr, mStr] = time24.split(':');
  const h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${String(hour12).padStart(2, '0')}:${mStr} ${suffix}`;
}

export function RemindersPage() {
  const {
    medicines,
    addMedicine,
    updateMedicine,
    deleteMedicine,
    setDoseStatus,
    resetDemoData,
  } = useMediTrack();

  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [instructionFilter, setInstructionFilter] = useState('All');
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    if (searchParams.get('new') === 'true') {
      const formEl = document.getElementById('medicine-form-card');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [searchParams]);

  const validateForm = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Medicine name is required.';
    if (!form.dosage.trim()) nextErrors.dosage = 'Dosage is required (e.g., 500 mg).';
    if (!form.startDate) nextErrors.startDate = 'Start date is required.';
    if (!form.endDate) nextErrors.endDate = 'End date is required.';
    if (form.startDate && form.endDate && form.endDate < form.startDate) {
      nextErrors.endDate = 'End date must be on or after start date.';
    }
    if (!form.reminderTime) nextErrors.reminderTime = 'Reminder time is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (editingId) {
      updateMedicine(editingId, {
        name: form.name.trim(),
        dosage: form.dosage.trim(),
        frequency: form.frequency,
        startDate: form.startDate,
        endDate: form.endDate,
        reminderTime: form.reminderTime,
        instructions: form.instructions,
        notes: form.notes.trim(),
      });
      setEditingId(null);
    } else {
      addMedicine({
        name: form.name.trim(),
        dosage: form.dosage.trim(),
        frequency: form.frequency,
        startDate: form.startDate,
        endDate: form.endDate,
        reminderTime: form.reminderTime,
        instructions: form.instructions,
        notes: form.notes.trim(),
      });
    }
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleEdit = (med) => {
    setEditingId(med.id);
    setForm({
      name: med.name,
      dosage: med.dosage,
      frequency: med.frequency,
      startDate: med.startDate,
      endDate: med.endDate,
      reminderTime: med.reminderTime,
      instructions: med.instructions,
      notes: med.notes || '',
    });
    setErrors({});
    const formEl = document.getElementById('medicine-form-card');
    if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const filteredMedicines = useMemo(() => {
    return medicines
      .filter((med) => {
        const matchesQuery =
          !searchQuery.trim() ||
          med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          med.dosage.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesInstr =
          instructionFilter === 'All' || med.instructions === instructionFilter;
        return matchesQuery && matchesInstr;
      })
      .sort((a, b) => (a.reminderTime || '').localeCompare(b.reminderTime || ''));
  }, [medicines, searchQuery, instructionFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 animate-page-enter space-y-8">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#DFF5F0] px-3 py-1 text-xs font-semibold text-[#066671] mb-2">
            <BellRing className="h-3.5 w-3.5 text-[#087F8C]" />
            Smart Schedule & CRUD Manager
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
            Smart Medicine Reminders
          </h1>
          <p className="text-sm text-[#4A6073] mt-1">
            Add new prescriptions, configure reminder times, and mark daily doses as
            taken.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Add / Edit Medicine Form */}
        <div
          id="medicine-form-card"
          className="lg:col-span-4 med-card p-5 sm:p-6 lg:sticky lg:top-24"
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                {editingId ? <Edit3 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </div>
              <h2 className="text-base font-bold text-[#172B3A]">
                {editingId ? 'Edit Medicine' : 'Add New Medicine'}
              </h2>
            </div>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="text-xs font-semibold text-slate-500 hover:text-[#172B3A] inline-flex items-center gap-1"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                Medicine Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Metformin HCl"
                className={`input-field ${errors.name ? 'border-rose-400' : ''}`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                  Dosage <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.dosage}
                  onChange={(e) => setForm({ ...form, dosage: e.target.value })}
                  placeholder="e.g., 500 mg"
                  className={`input-field ${errors.dosage ? 'border-rose-400' : ''}`}
                />
                {errors.dosage && (
                  <p className="mt-1 text-xs text-rose-600">{errors.dosage}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                  Frequency
                </label>
                <select
                  value={form.frequency}
                  onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                  className="input-field"
                >
                  <option value="Once Daily">Once Daily</option>
                  <option value="Twice Daily">Twice Daily</option>
                  <option value="Three Times Daily">Three Times Daily</option>
                  <option value="Every 8 Hours">Every 8 Hours</option>
                  <option value="As Needed">As Needed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                  Start Date <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className={`input-field ${errors.startDate ? 'border-rose-400' : ''}`}
                />
                {errors.startDate && (
                  <p className="mt-1 text-xs text-rose-600">{errors.startDate}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                  End Date <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  className={`input-field ${errors.endDate ? 'border-rose-400' : ''}`}
                />
                {errors.endDate && (
                  <p className="mt-1 text-xs text-rose-600">{errors.endDate}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                  Reminder Time <span className="text-rose-500">*</span>
                </label>
                <input
                  type="time"
                  value={form.reminderTime}
                  onChange={(e) => setForm({ ...form, reminderTime: e.target.value })}
                  className={`input-field ${errors.reminderTime ? 'border-rose-400' : ''}`}
                />
                {errors.reminderTime && (
                  <p className="mt-1 text-xs text-rose-600">{errors.reminderTime}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                  Instructions
                </label>
                <select
                  value={form.instructions}
                  onChange={(e) => setForm({ ...form, instructions: e.target.value })}
                  className="input-field"
                >
                  <option value="Before Food">Before Food</option>
                  <option value="After Food">After Food</option>
                  <option value="With Food">With Food</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#172B3A] mb-1.5">
                Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="e.g., Take with a full glass of water"
                className="input-field resize-none"
              />
            </div>

            <button type="submit" className="btn-primary w-full py-2.5">
              {editingId ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Update Medicine
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Save Medicine
                </>
              )}
            </button>
          </form>
        </div>

        {/* Saved Medicines List */}
        <div className="lg:col-span-8 space-y-5">
          {/* Search & Filter Toolbar */}
          <div className="med-card p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search medicines by name or dosage..."
                className="input-field pl-10"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {['All', 'Before Food', 'After Food', 'With Food'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setInstructionFilter(opt)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    instructionFilter === opt
                      ? 'bg-[#087F8C] text-white'
                      : 'bg-[#F8FAFC] text-[#4A6073] hover:bg-slate-200/70'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {filteredMedicines.length === 0 ? (
            <div className="med-card p-10 text-center space-y-3">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                <Pill className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-[#172B3A]">
                {medicines.length === 0
                  ? 'No Medicines Scheduled Yet'
                  : 'No Matching Medicines Found'}
              </h3>
              <p className="text-xs text-[#4A6073] max-w-sm mx-auto">
                {medicines.length === 0
                  ? 'Use the form on the left to add your first medicine reminder or restore the demo dataset.'
                  : 'Clear your search query or instruction filter to see all saved medicines.'}
              </p>
              <div className="pt-2 flex justify-center gap-2.5">
                {medicines.length === 0 ? (
                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="btn-secondary text-xs py-2 px-4"
                  >
                    Restore Sample Medicines
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setInstructionFilter('All');
                    }}
                    className="btn-outline text-xs py-2 px-4"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block med-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200/80 bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-wider text-[#4A6073]">
                        <th className="py-3.5 px-5">Medicine</th>
                        <th className="py-3.5 px-4">Schedule</th>
                        <th className="py-3.5 px-4">Duration</th>
                        <th className="py-3.5 px-4">Today’s Status</th>
                        <th className="py-3.5 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredMedicines.map((med) => (
                        <tr
                          key={med.id}
                          className="hover:bg-[#F8FAFC]/80 transition-colors"
                        >
                          <td className="py-4 px-5 align-top">
                            <div className="flex items-start gap-3">
                              <div className="h-9 w-9 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center shrink-0 mt-0.5">
                                <Pill className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="font-bold text-[#172B3A]">
                                  {med.name}
                                </p>
                                <p className="text-xs font-semibold text-[#087F8C]">
                                  {med.dosage} • {med.frequency}
                                </p>
                                {med.notes && (
                                  <p className="text-[11px] text-[#708496] mt-0.5 max-w-[220px] truncate">
                                    {med.notes}
                                  </p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4 align-top whitespace-nowrap">
                            <div className="flex items-center gap-1.5 font-semibold text-[#172B3A] text-xs">
                              <Clock className="h-3.5 w-3.5 text-[#087F8C]" />
                              {formatTime12h(med.reminderTime)}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-[#4A6073] mt-1">
                              <Utensils className="h-3.5 w-3.5 text-slate-400" />
                              {med.instructions}
                            </div>
                          </td>
                          <td className="py-4 px-4 align-top text-xs text-[#4A6073] whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5 text-slate-400" />
                              <span>{med.startDate}</span>
                            </div>
                            <p className="pl-5 text-[11px] text-[#708496]">
                              to {med.endDate}
                            </p>
                          </td>
                          <td className="py-4 px-4 align-top whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                                med.statusToday === 'Taken'
                                  ? 'bg-[#DFF5F0] text-[#066671]'
                                  : med.statusToday === 'Missed'
                                  ? 'bg-rose-50 text-rose-700'
                                  : 'bg-[#DCEBFA] text-[#172B3A]'
                              }`}
                            >
                              {med.statusToday === 'Taken' && (
                                <CheckCircle2 className="h-3 w-3" />
                              )}
                              {med.statusToday === 'Missed' && (
                                <AlertCircle className="h-3 w-3" />
                              )}
                              {med.statusToday}
                            </span>
                          </td>
                          <td className="py-4 px-5 align-top whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              {med.statusToday !== 'Taken' ? (
                                <button
                                  type="button"
                                  onClick={() => setDoseStatus(med.id, 'Taken')}
                                  className="rounded-lg bg-[#087F8C] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#066671] transition-colors whitespace-nowrap"
                                >
                                  Mark Taken
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setDoseStatus(med.id, 'Pending')}
                                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#4A6073] hover:bg-slate-50 transition-colors whitespace-nowrap"
                                >
                                  Reset
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleEdit(med)}
                                className="rounded-lg p-1.5 text-[#4A6073] hover:bg-[#DCEBFA]/60 hover:text-[#087F8C] transition-colors"
                                title="Edit medicine"
                                aria-label={`Edit ${med.name}`}
                              >
                                <Edit3 className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(med)}
                                className="rounded-lg p-1.5 text-[#4A6073] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                                title="Delete medicine"
                                aria-label={`Delete ${med.name}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-3.5">
                {filteredMedicines.map((med) => (
                  <div key={med.id} className="med-card p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                          <Pill className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-[#172B3A]">
                            {med.name}
                          </h3>
                          <p className="text-xs font-semibold text-[#087F8C]">
                            {med.dosage} • {med.frequency}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          med.statusToday === 'Taken'
                            ? 'bg-[#DFF5F0] text-[#066671]'
                            : med.statusToday === 'Missed'
                            ? 'bg-rose-50 text-rose-700'
                            : 'bg-[#DCEBFA] text-[#172B3A]'
                        }`}
                      >
                        {med.statusToday}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F8FAFC] p-3 text-xs text-[#4A6073]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#087F8C]" />
                        {formatTime12h(med.reminderTime)}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Utensils className="h-3.5 w-3.5 text-[#087F8C]" />
                        {med.instructions}
                      </div>
                      <div className="col-span-2 flex items-center gap-1.5 text-[11px]">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {med.startDate} → {med.endDate}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(med)}
                          className="btn-outline py-1.5 px-3 text-xs"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(med)}
                          className="rounded-xl border border-rose-200 bg-rose-50/70 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100"
                        >
                          Delete
                        </button>
                      </div>

                      {med.statusToday !== 'Taken' ? (
                        <button
                          type="button"
                          onClick={() => setDoseStatus(med.id, 'Taken')}
                          className="btn-primary py-1.5 px-3.5 text-xs"
                        >
                          Mark Taken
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
            </>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Medicine Reminder"
        description={
          deleteTarget
            ? `Are you sure you want to remove "${deleteTarget.name} (${deleteTarget.dosage})" from your medication schedule? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Medicine"
        onConfirm={() => {
          if (deleteTarget) {
            if (editingId === deleteTarget.id) cancelEdit();
            deleteMedicine(deleteTarget.id);
          }
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
