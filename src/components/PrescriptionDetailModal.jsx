import React from 'react';
import { createPortal } from 'react-dom';
import { X, FileText, User, Stethoscope, Calendar, CheckCircle2, Pill } from 'lucide-react';

export function PrescriptionDetailModal({ prescription, onClose }) {
  if (!prescription) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B3A]/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-float border border-slate-200 animate-page-enter max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172B3A]">
                Prescription Details
              </h3>
              <p className="text-xs text-[#4A6073]">{prescription.fileName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close prescription details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#F8FAFC] p-3 border border-slate-200/70">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#708496]">
              <User className="h-3.5 w-3.5 text-[#087F8C]" />
              Patient
            </div>
            <p className="text-sm font-bold text-[#172B3A] mt-1">
              {prescription.patientName}
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3 border border-slate-200/70">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#708496]">
              <Stethoscope className="h-3.5 w-3.5 text-[#087F8C]" />
              Prescribing Doctor
            </div>
            <p className="text-sm font-bold text-[#172B3A] mt-1">
              {prescription.doctorName}
            </p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3 border border-slate-200/70">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#708496]">
              <Calendar className="h-3.5 w-3.5 text-[#087F8C]" />
              Uploaded Date
            </div>
            <p className="text-sm font-bold text-[#172B3A] mt-1">
              {prescription.uploadedAt}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-[#172B3A]">Prescribed Medicines</h4>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DFF5F0] px-2.5 py-0.5 text-xs font-semibold text-[#066671]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              User Verified
            </span>
          </div>

          <div className="space-y-2.5">
            {prescription.medicines?.map((med, idx) => (
              <div
                key={`${med.medicineName}-${idx}`}
                className="rounded-xl border border-slate-200/80 bg-white p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-[#DCEBFA] text-[#087F8C] flex items-center justify-center shrink-0">
                    <Pill className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#172B3A]">
                      {med.medicineName}{' '}
                      <span className="text-[#087F8C] font-semibold">
                        ({med.dosage})
                      </span>
                    </p>
                    <p className="text-xs text-[#4A6073]">
                      {med.frequency} • {med.duration}
                    </p>
                  </div>
                </div>
                <span className="inline-flex self-start sm:self-center rounded-full bg-[#F8FAFC] border border-slate-200 px-3 py-1 text-xs font-medium text-[#172B3A]">
                  {med.instructions}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button type="button" onClick={onClose} className="btn-primary py-2 px-5">
            Done
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
