import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileText,
  Info,
  Pill,
  PlusCircle,
  ScanLine,
  ShieldAlert,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { useMediTrack } from '../context/MediTrackContext';
import { SAMPLE_SCAN_PRESETS } from '../data/seedData';
import { ScannerSkeleton } from '../components/SkeletonLoader';
import { PrescriptionDetailModal } from '../components/PrescriptionDetailModal';
import { ConfirmDialog } from '../components/ConfirmDialog';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];

const SCAN_STAGES = [
  'Preparing prescription preview...',
  'Highlighting clinical text regions...',
  'Populating structured demo fields...',
];

function formatFileSize(bytes) {
  if (!bytes) return 'Sample Document';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ScannerPage() {
  const { prescriptions, addMedicine, addPrescription, deletePrescription, addToast } =
    useMediTrack();

  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  // Uploaded or Sample file state
  const [uploadedFile, setUploadedFile] = useState(null); // { name, type, size, previewUrl, isSample, sampleData }
  const [isScanning, setIsScanning] = useState(false);
  const [scanStageIdx, setScanStageIdx] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Structured extracted form state (editable for user verification)
  const [extracted, setExtracted] = useState({
    patientName: '',
    doctorName: '',
    medicineName: '',
    dosage: '',
    frequency: 'Once Daily',
    duration: '30 Days',
    instructions: 'After Food',
    reminderTime: '09:00',
  });

  const [selectedHistoryRx, setSelectedHistoryRx] = useState(null);
  const [rxDeleteTarget, setRxDeleteTarget] = useState(null);

  useEffect(() => {
    return () => {
      if (uploadedFile?.previewUrl && !uploadedFile.isSample) {
        URL.revokeObjectURL(uploadedFile.previewUrl);
      }
    };
  }, [uploadedFile]);

  const processSelectedFile = (file) => {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    const isAllowedMime = ALLOWED_TYPES.includes(file.type);
    const isAllowedExt =
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg') ||
      lowerName.endsWith('.png') ||
      lowerName.endsWith('.pdf');

    if (!isAllowedMime && !isAllowedExt) {
      addToast('Please upload a JPG, PNG, or PDF prescription file.', 'warning');
      return;
    }

    if (uploadedFile?.previewUrl && !uploadedFile.isSample) {
      URL.revokeObjectURL(uploadedFile.previewUrl);
    }

    const previewUrl = URL.createObjectURL(file);
    setUploadedFile({
      name: file.name,
      type: file.type || (lowerName.endsWith('.pdf') ? 'application/pdf' : 'image/png'),
      size: file.size,
      previewUrl,
      isSample: false,
      sampleData: SAMPLE_SCAN_PRESETS[0],
    });
    setScanComplete(false);
    setSavedSuccess(false);
  };

  const handleLoadSample = (preset) => {
    if (uploadedFile?.previewUrl && !uploadedFile.isSample) {
      URL.revokeObjectURL(uploadedFile.previewUrl);
    }
    setUploadedFile({
      name: preset.fileName,
      type: preset.fileType,
      size: null,
      previewUrl: null,
      isSample: true,
      sampleData: preset,
    });
    setScanComplete(false);
    setSavedSuccess(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) processSelectedFile(file);
  };

  const handleScanPrescription = () => {
    if (!uploadedFile) {
      addToast('Upload a prescription or load a sample first.', 'warning');
      return;
    }

    setIsScanning(true);
    setScanComplete(false);
    setSavedSuccess(false);
    setScanStageIdx(0);

    setTimeout(() => setScanStageIdx(1), 750);
    setTimeout(() => setScanStageIdx(2), 1500);
    setTimeout(() => {
      const preset = uploadedFile.sampleData || SAMPLE_SCAN_PRESETS[0];
      setExtracted({
        patientName: preset.patientName,
        doctorName: preset.doctorName,
        medicineName: preset.medicineName,
        dosage: preset.dosage,
        frequency: preset.frequency,
        duration: preset.duration,
        instructions: preset.instructions,
        reminderTime: preset.reminderTime || '09:00',
      });
      setIsScanning(false);
      setScanComplete(true);
      addToast('Demo extraction ready. Please verify details before saving.', 'info');
    }, 2200);
  };

  const handleConfirmAndSave = (e) => {
    e.preventDefault();
    if (!extracted.medicineName.trim() || !extracted.dosage.trim()) {
      addToast('Medicine name and dosage are required to save.', 'warning');
      return;
    }

    const startISO = new Date().toISOString().split('T')[0];
    const durationDays = parseInt(extracted.duration, 10) || 14;
    const endDateObj = new Date();
    endDateObj.setDate(endDateObj.getDate() + durationDays);
    const endISO = endDateObj.toISOString().split('T')[0];

    addMedicine({
      name: extracted.medicineName.trim(),
      dosage: extracted.dosage.trim(),
      frequency: extracted.frequency,
      startDate: startISO,
      endDate: endISO,
      reminderTime: extracted.reminderTime || '09:00',
      instructions: extracted.instructions,
      notes: `Verified from prescription (${extracted.doctorName || 'Clinic Rx'})`,
    });

    addPrescription({
      fileName: uploadedFile?.name || 'scanned-prescription.png',
      fileType: uploadedFile?.type || 'image/png',
      patientName: extracted.patientName.trim() || 'Alex Morgan',
      doctorName: extracted.doctorName.trim() || 'Dr. Attending Physician',
      clinicName: uploadedFile?.sampleData?.clinicName || 'MediTrack Verified Upload',
      rxDate: startISO,
      medicines: [
        {
          medicineName: extracted.medicineName.trim(),
          dosage: extracted.dosage.trim(),
          frequency: extracted.frequency,
          duration: extracted.duration.trim() || '14 Days',
          instructions: extracted.instructions,
        },
      ],
    });

    setSavedSuccess(true);
  };

  const clearUpload = () => {
    if (uploadedFile?.previewUrl && !uploadedFile.isSample) {
      URL.revokeObjectURL(uploadedFile.previewUrl);
    }
    setUploadedFile(null);
    setScanComplete(false);
    setSavedSuccess(false);
    setIsScanning(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 animate-page-enter space-y-8">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#DCEBFA] px-3 py-1 text-xs font-semibold text-[#172B3A] mb-2">
            <ScanLine className="h-3.5 w-3.5 text-[#087F8C]" />
            Interactive Prescription Digitization
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172B3A]">
            Prescription Scanner
          </h1>
          <p className="text-sm text-[#4A6073] mt-1 max-w-2xl">
            Upload a prescription image or PDF (or load a sample clinic prescription),
            run the scanner preview, and verify structured medicine details before
            adding them to your reminder schedule.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2 text-xs font-medium text-amber-900 shrink-0">
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
          <span>Demo Mode: Simulated OCR extraction — verify all fields</span>
        </div>
      </div>

      {/* Main Two-Column Scanner Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Upload + Preview + Scan Trigger */}
        <div className="lg:col-span-6 space-y-5">
          <div className="med-card p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#172B3A]">
                1. Upload or Select Prescription
              </h2>
              {uploadedFile && (
                <button
                  type="button"
                  onClick={clearUpload}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>

            {/* Drag and Drop Area */}
            {!uploadedFile ? (
              <div
                onDragEnter={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                }}
                onDrop={handleDrop}
                className={`rounded-2xl border-2 border-dashed p-8 text-center transition-all ${
                  dragActive
                    ? 'border-[#087F8C] bg-[#DFF5F0]/50'
                    : 'border-slate-300 bg-[#F8FAFC] hover:border-[#087F8C]/50'
                }`}
              >
                <div className="mx-auto h-14 w-14 rounded-2xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center mb-4">
                  <UploadCloud className="h-7 w-7" />
                </div>
                <p className="text-sm font-bold text-[#172B3A]">
                  Drag & drop your prescription here
                </p>
                <p className="text-xs text-[#4A6073] mt-1">
                  Supports JPG, PNG, and PDF files
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                  onChange={(e) => processSelectedFile(e.target.files?.[0])}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-primary mt-5 py-2.5 px-5 text-sm"
                >
                  Browse Files
                </button>
              </div>
            ) : (
              /* Prescription Preview Frame */
              <div className="space-y-4">
                <div className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden min-h-[300px] flex items-center justify-center">
                  {/* Scanning Laser Beam Overlay */}
                  {isScanning && (
                    <div className="absolute inset-0 z-20 bg-[#172B3A]/20 backdrop-blur-[1px] flex flex-col items-center justify-center">
                      <div
                        className="absolute left-0 right-0 h-1 bg-[#087F8C] shadow-[0_0_16px_4px_rgba(8,127,140,0.65)] animate-scan-beam"
                        aria-hidden="true"
                      />
                      <div className="relative z-30 rounded-2xl bg-white/95 px-5 py-3 shadow-float border border-[#087F8C]/20 flex items-center gap-3">
                        <span className="h-3 w-3 rounded-full bg-[#087F8C] animate-ping" />
                        <span className="text-xs font-bold text-[#172B3A]">
                          {SCAN_STAGES[scanStageIdx]}
                        </span>
                      </div>
                    </div>
                  )}

                  {uploadedFile.isSample ? (
                    /* Crisp Clinic Prescription Sheet Visual */
                    <div className="w-full p-5 sm:p-6 bg-white m-3 rounded-xl border border-slate-200 shadow-xs space-y-4 text-left">
                      <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#087F8C]">
                            {uploadedFile.sampleData.clinicName}
                          </p>
                          <p className="text-sm font-bold text-[#172B3A] mt-0.5">
                            {uploadedFile.sampleData.doctorName}
                          </p>
                        </div>
                        <div className="text-right text-[11px] text-[#4A6073]">
                          <p className="font-semibold">
                            {uploadedFile.sampleData.rxNumber}
                          </p>
                          <p>Date: {uploadedFile.sampleData.rxDate}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs bg-[#F8FAFC] rounded-lg px-3 py-2">
                        <span>
                          <strong className="text-[#172B3A]">Patient:</strong>{' '}
                          {uploadedFile.sampleData.patientName}
                        </span>
                        <span className="rounded bg-[#DFF5F0] px-2 py-0.5 text-[10px] font-bold text-[#066671]">
                          Sample Rx
                        </span>
                      </div>

                      <div className="space-y-2 py-1">
                        <div className="flex items-center gap-2 text-lg font-serif font-bold text-[#087F8C]">
                          <span>℞</span>
                          <span className="text-sm font-sans text-[#172B3A]">
                            {uploadedFile.sampleData.medicineName}{' '}
                            {uploadedFile.sampleData.dosage}
                          </span>
                        </div>
                        <p className="text-xs text-[#4A6073] pl-6">
                          Sig: {uploadedFile.sampleData.frequency} •{' '}
                          {uploadedFile.sampleData.instructions} • Duration:{' '}
                          {uploadedFile.sampleData.duration}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-dashed border-slate-200 flex items-center justify-between text-[11px] text-[#708496]">
                        <span>Electronic Clinic Prescription Preview</span>
                        <span className="italic font-semibold text-[#172B3A]">
                          Signed: {uploadedFile.sampleData.doctorName}
                        </span>
                      </div>
                    </div>
                  ) : uploadedFile.type === 'application/pdf' ? (
                    <div className="w-full p-4 space-y-3">
                      <object
                        data={uploadedFile.previewUrl}
                        type="application/pdf"
                        className="w-full h-64 rounded-xl border border-slate-200 bg-white"
                      >
                        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-xl border border-slate-200 p-6 text-center">
                          <FileText className="h-10 w-10 text-[#087F8C] mb-2" />
                          <p className="text-sm font-bold text-[#172B3A]">
                            {uploadedFile.name}
                          </p>
                          <p className="text-xs text-[#4A6073] mt-1">
                            PDF document loaded ({formatFileSize(uploadedFile.size)})
                          </p>
                        </div>
                      </object>
                    </div>
                  ) : (
                    <img
                      src={uploadedFile.previewUrl}
                      alt="Uploaded prescription preview"
                      className="max-h-80 w-full object-contain p-2"
                    />
                  )}
                </div>

                {/* File Metadata Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-4 py-2.5 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="h-4 w-4 text-[#087F8C] shrink-0" />
                    <span className="font-semibold text-[#172B3A] truncate">
                      {uploadedFile.name}
                    </span>
                    <span className="text-[#708496] shrink-0">
                      ({formatFileSize(uploadedFile.size)})
                    </span>
                  </div>
                  <span className="rounded-full bg-[#DFF5F0] px-2.5 py-0.5 font-semibold text-[#066671]">
                    Ready to Scan
                  </span>
                </div>
              </div>
            )}

            {/* Quick Sample Prescriptions for Live Presentation */}
            <div className="pt-2 border-t border-slate-100 space-y-2.5">
              <p className="text-xs font-semibold text-[#4A6073]">
                Or try a sample prescription for instant presentation demo:
              </p>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_SCAN_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleLoadSample(preset)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                      uploadedFile?.sampleData?.id === preset.id &&
                      uploadedFile?.isSample
                        ? 'border-[#087F8C] bg-[#DFF5F0] text-[#066671]'
                        : 'border-slate-200 bg-white text-[#4A6073] hover:border-[#087F8C]/40 hover:text-[#172B3A]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scan Prescription CTA */}
            <button
              type="button"
              disabled={!uploadedFile || isScanning}
              onClick={handleScanPrescription}
              className="btn-primary w-full py-3 text-sm"
            >
              <ScanLine className="h-4 w-4" />
              {isScanning ? 'Scanning Prescription...' : 'Scan Prescription'}
            </button>
          </div>
        </div>

        {/* Right: Structured Extracted Information & Verification */}
        <div className="lg:col-span-6">
          <div className="med-card p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#172B3A]">
                  2. Extracted Prescription Information
                </h2>
                <p className="text-xs text-[#4A6073] mt-0.5">
                  Review and edit extracted fields before saving to your schedule.
                </p>
              </div>
              {scanComplete && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DFF5F0] px-3 py-1 text-xs font-semibold text-[#066671]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Demo Extracted
                </span>
              )}
            </div>

            {/* Mandatory Honest Disclosure Banner */}
            <div className="rounded-xl bg-[#DCEBFA]/60 border border-[#087F8C]/20 p-3.5 flex items-start gap-3">
              <Info className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
              <p className="text-xs text-[#172B3A] leading-relaxed">
                <strong>Frontend Demo Notice:</strong> Live server-side OCR is not
                connected in this browser prototype. Clicking{' '}
                <em>Scan Prescription</em> populates realistic sample extracted data
                that requires your verification before saving.
              </p>
            </div>

            {isScanning ? (
              <ScannerSkeleton />
            ) : !scanComplete ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-[#F8FAFC] py-14 px-6 text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-2xl bg-white border border-slate-200 text-[#087F8C] flex items-center justify-center shadow-xs">
                  <ScanLine className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold text-[#172B3A]">
                  Awaiting Prescription Scan
                </h3>
                <p className="text-xs text-[#4A6073] max-w-sm mx-auto leading-relaxed">
                  Upload a JPG, PNG, or PDF file (or choose a sample prescription on the
                  left) and click <strong>Scan Prescription</strong> to preview
                  structured extraction.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConfirmAndSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B3A] mb-1">
                      Patient Name
                    </label>
                    <input
                      type="text"
                      value={extracted.patientName}
                      onChange={(e) =>
                        setExtracted({ ...extracted, patientName: e.target.value })
                      }
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B3A] mb-1">
                      Doctor Name
                    </label>
                    <input
                      type="text"
                      value={extracted.doctorName}
                      onChange={(e) =>
                        setExtracted({ ...extracted, doctorName: e.target.value })
                      }
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B3A] mb-1">
                      Medicine Name
                    </label>
                    <input
                      type="text"
                      value={extracted.medicineName}
                      onChange={(e) =>
                        setExtracted({ ...extracted, medicineName: e.target.value })
                      }
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B3A] mb-1">
                      Dosage
                    </label>
                    <input
                      type="text"
                      value={extracted.dosage}
                      onChange={(e) =>
                        setExtracted({ ...extracted, dosage: e.target.value })
                      }
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B3A] mb-1">
                      Frequency
                    </label>
                    <select
                      value={extracted.frequency}
                      onChange={(e) =>
                        setExtracted({ ...extracted, frequency: e.target.value })
                      }
                      className="input-field"
                    >
                      <option value="Once Daily">Once Daily</option>
                      <option value="Twice Daily">Twice Daily</option>
                      <option value="Three Times Daily">Three Times Daily</option>
                      <option value="Every 8 Hours">Every 8 Hours</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B3A] mb-1">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={extracted.duration}
                      onChange={(e) =>
                        setExtracted({ ...extracted, duration: e.target.value })
                      }
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B3A] mb-1">
                      Instructions
                    </label>
                    <select
                      value={extracted.instructions}
                      onChange={(e) =>
                        setExtracted({ ...extracted, instructions: e.target.value })
                      }
                      className="input-field"
                    >
                      <option value="Before Food">Before Food</option>
                      <option value="After Food">After Food</option>
                      <option value="With Food">With Food</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B3A] mb-1">
                      Daily Reminder Time
                    </label>
                    <input
                      type="time"
                      value={extracted.reminderTime}
                      onChange={(e) =>
                        setExtracted({ ...extracted, reminderTime: e.target.value })
                      }
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-3.5 py-2.5 flex items-center gap-2 text-xs text-amber-900">
                  <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
                  <span>
                    Please verify the dosage and instructions against your physical
                    prescription before confirming.
                  </span>
                </div>

                {savedSuccess ? (
                  <div className="rounded-xl bg-[#DFF5F0] border border-[#087F8C]/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm font-bold text-[#066671]">
                      <CheckCircle2 className="h-5 w-5 text-[#087F8C]" />
                      Added to Reminders & Prescription History!
                    </div>
                    <div className="flex items-center gap-2">
                      <Link to="/reminders" className="btn-primary py-1.5 px-3 text-xs">
                        View Reminders
                      </Link>
                      <Link to="/dashboard" className="btn-outline py-1.5 px-3 text-xs">
                        Dashboard
                      </Link>
                    </div>
                  </div>
                ) : (
                  <button type="submit" className="btn-primary w-full py-3 text-sm">
                    <PlusCircle className="h-4 w-4" />
                    Confirm & Add to My Medicines
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Prescription History Archive */}
      <div className="med-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#172B3A]">
              Prescription History Archive
            </h2>
            <p className="text-xs text-[#4A6073]">
              Previously scanned and verified prescriptions stored in your account
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] border border-slate-200 px-3 py-1 text-xs font-semibold text-[#172B3A]">
            <FileText className="h-3.5 w-3.5 text-[#087F8C]" />
            {prescriptions.length} Saved Record{prescriptions.length === 1 ? '' : 's'}
          </span>
        </div>

        {prescriptions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-[#F8FAFC] p-8 text-center space-y-2">
            <FileText className="h-8 w-8 text-[#087F8C] mx-auto" />
            <p className="text-sm font-bold text-[#172B3A]">
              No Prescription Records Yet
            </p>
            <p className="text-xs text-[#4A6073]">
              Scan and confirm a prescription above to store it in your history.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {prescriptions.map((rx) => (
              <div
                key={rx.id}
                className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC]/60 p-4 hover:bg-white hover:border-[#087F8C]/30 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-10 w-10 rounded-xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center shrink-0">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#172B3A] truncate">
                          {rx.doctorName}
                        </p>
                        <p className="text-xs text-[#4A6073] truncate">
                          {rx.clinicName || rx.fileName}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#DFF5F0] px-2 py-0.5 text-[10px] font-semibold text-[#066671] shrink-0">
                      Verified
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {rx.medicines?.map((m, idx) => (
                      <span
                        key={`${m.medicineName}-${idx}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-[#172B3A]"
                      >
                        <Pill className="h-3 w-3 text-[#087F8C]" />
                        {m.medicineName} {m.dosage}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200/70">
                  <span className="text-[11px] text-[#708496]">
                    Uploaded {rx.uploadedAt}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedHistoryRx(rx)}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#DFF5F0] px-2.5 py-1 text-xs font-semibold text-[#066671] hover:bg-[#cdeee6] transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => setRxDeleteTarget(rx)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                      aria-label={`Remove ${rx.fileName}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <PrescriptionDetailModal
        prescription={selectedHistoryRx}
        onClose={() => setSelectedHistoryRx(null)}
      />

      <ConfirmDialog
        open={Boolean(rxDeleteTarget)}
        title="Remove Prescription Record"
        description={
          rxDeleteTarget
            ? `Remove "${rxDeleteTarget.fileName}" (${rxDeleteTarget.doctorName}) from your prescription history?`
            : ''
        }
        confirmLabel="Remove Record"
        onConfirm={() => {
          if (rxDeleteTarget) deletePrescription(rxDeleteTarget.id);
          setRxDeleteTarget(null);
        }}
        onCancel={() => setRxDeleteTarget(null)}
      />
    </div>
  );
}
