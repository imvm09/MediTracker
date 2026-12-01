import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BellRing,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HeartPulse,
  Pill,
  ScanLine,
  ShieldCheck,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { HeroIllustration } from '../components/HeroIllustration';

const FEATURES = [
  {
    title: 'Smart Medicine Reminders',
    icon: BellRing,
    accent: 'bg-[#DFF5F0] text-[#087F8C]',
    link: '/reminders',
    linkLabel: 'Manage reminders',
    points: [
      'Set personalized medicine schedules with meal instructions.',
      'Receive timely reminders for upcoming daily doses.',
      'Track taken, pending, and missed medicines effortlessly.',
    ],
  },
  {
    title: 'Prescription Scanner',
    icon: ScanLine,
    accent: 'bg-[#DCEBFA] text-[#087F8C]',
    link: '/scanner',
    linkLabel: 'Try scanner demo',
    points: [
      'Upload or drag-and-drop JPG, PNG, or PDF prescriptions.',
      'Structured extraction preview for medicine names and dosage.',
      'Verify extracted details before adding them to your schedule.',
    ],
  },
  {
    title: 'Medicine Management',
    icon: Pill,
    accent: 'bg-[#DFF5F0] text-[#087F8C]',
    link: '/reminders',
    linkLabel: 'Open medicine list',
    points: [
      'Add, edit, and delete active medicines anytime.',
      'Store dosage strength, frequency, and treatment duration.',
      'View your entire medication regimen in one unified table.',
    ],
  },
  {
    title: 'Daily Medication Tracker',
    icon: CheckCircle2,
    accent: 'bg-[#DCEBFA] text-[#087F8C]',
    link: '/dashboard',
    linkLabel: 'Track today’s doses',
    points: [
      'Mark medicines as Taken, Pending, or Missed with one click.',
      'Monitor real-time daily completion progress.',
      'Calculate live medication adherence percentage automatically.',
    ],
  },
  {
    title: 'Health Dashboard',
    icon: BarChart3,
    accent: 'bg-[#DFF5F0] text-[#087F8C]',
    link: '/dashboard',
    linkLabel: 'Explore dashboard',
    points: [
      'View upcoming dose reminders prioritized by time.',
      'Review key medicine statistics at a glance.',
      'Analyze 7-day adherence trends with interactive charts.',
    ],
  },
  {
    title: 'Prescription History',
    icon: FileText,
    accent: 'bg-[#DCEBFA] text-[#087F8C]',
    link: '/scanner',
    linkLabel: 'View Rx archive',
    points: [
      'Maintain a digital archive of previously uploaded prescriptions.',
      'Inspect doctor, patient, and prescribed medicine details.',
      'Keep treatment records organized for follow-up visits.',
    ],
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Upload Your Prescription',
    description:
      'Drag and drop a photo or PDF of your doctor’s prescription directly into the secure MediTrack scanner.',
    icon: UploadCloud,
  },
  {
    step: '02',
    title: 'Scan and Extract Medicine Details',
    description:
      'MediTrack structures patient, doctor, medicine name, dosage, and instructions for your confirmation.',
    icon: ScanLine,
  },
  {
    step: '03',
    title: 'Set Your Medication Reminders',
    description:
      'Confirm reminder times, start and end dates, and food instructions with one click.',
    icon: BellRing,
  },
  {
    step: '04',
    title: 'Track Your Daily Medication',
    description:
      'Log every dose as taken or missed and monitor weekly adherence trends on your Health Dashboard.',
    icon: ClipboardCheck,
  },
];

export function LandingPage() {
  const scrollToFeatures = () => {
    const el = document.getElementById('features');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F8FAFC] pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#DFF5F0] px-3.5 py-1.5 text-xs font-semibold text-[#066671] border border-[#087F8C]/15">
                <Sparkles className="h-3.5 w-3.5 text-[#087F8C]" />
                Intelligent Healthcare Adherence Platform
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold tracking-tight text-[#172B3A] leading-[1.14]">
                Your Health, Organized.{' '}
                <span className="text-[#087F8C]">Your Medication, Simplified.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#4A6073] leading-relaxed max-w-xl">
                MediTrack helps you manage your medicines, scan prescriptions, and stay on
                schedule with intelligent medication reminders.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link to="/dashboard" className="btn-primary px-6 py-3 text-sm sm:text-base">
                  Explore Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={scrollToFeatures}
                  className="btn-outline px-6 py-3 text-sm sm:text-base"
                >
                  Discover Features
                </button>
              </div>

              {/* Trust Highlights */}
              <div className="pt-4 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-[#172B3A]">1-Click</p>
                  <p className="text-xs text-[#4A6073]">Dose Confirmation</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-[#087F8C]">JPG / PDF</p>
                  <p className="text-xs text-[#4A6073]">Prescription Upload</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-bold text-[#172B3A]">7-Day</p>
                  <p className="text-xs text-[#4A6073]">Adherence Insights</p>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-6">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 bg-white border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="inline-block rounded-full bg-[#DCEBFA] px-3.5 py-1 text-xs font-semibold text-[#172B3A]">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#172B3A]">
              Everything Needed for Safe, Consistent Medication Care
            </h2>
            <p className="text-sm sm:text-base text-[#4A6073]">
              Designed with patients, caregivers, and modern clinics in mind—combining
              intuitive scheduling with digital prescription organization.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="med-card-hover p-6 flex flex-col justify-between bg-[#F8FAFC]/50 hover:bg-white"
                >
                  <div>
                    <div
                      className={`h-12 w-12 rounded-2xl ${feature.accent} flex items-center justify-center mb-5`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#172B3A] mb-3">
                      {feature.title}
                    </h3>
                    <ul className="space-y-2.5">
                      {feature.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#4A6073] leading-relaxed"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/70">
                    <Link
                      to={feature.link}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F8C] hover:text-[#066671] transition-colors group"
                    >
                      {feature.linkLabel}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <span className="inline-block rounded-full bg-[#DFF5F0] px-3.5 py-1 text-xs font-semibold text-[#066671]">
              Simple Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#172B3A]">
              How MediTrack Works in 4 Simple Steps
            </h2>
            <p className="text-sm sm:text-base text-[#4A6073]">
              Go from a paper prescription to an organized daily medication schedule in
              under a minute.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative">
                  <div className="med-card p-6 h-full flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="h-11 w-11 rounded-2xl bg-[#DFF5F0] text-[#087F8C] flex items-center justify-center">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-[#087F8C] bg-[#DCEBFA]/70 px-2.5 py-1 rounded-full">
                          STEP {item.step}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#172B3A] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4A6073] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  {/* Connector line on desktop */}
                  {idx < STEPS.length - 1 && (
                    <div
                      className="hidden lg:block absolute top-11 -right-3 w-6 h-0.5 bg-[#087F8C]/25 z-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link to="/scanner" className="btn-primary px-6 py-3">
              Try the Prescription Scanner Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About MediTrack Section */}
      <section id="about" className="py-16 sm:py-24 bg-white border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Intro + Mission */}
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block rounded-full bg-[#DCEBFA] px-3.5 py-1 text-xs font-semibold text-[#172B3A]">
                About MediTrack
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172B3A]">
                Designed to Bridge the Gap Between Prescriptions and Daily Adherence
              </h2>
              <p className="text-sm sm:text-base text-[#4A6073] leading-relaxed">
                MediTrack is a healthcare technology platform created to help patients and
                families organize complex medication routines, digitize paper
                prescriptions, and build lasting adherence habits.
              </p>

              {/* Mission Callout */}
              <div className="rounded-2xl bg-[#DFF5F0] border border-[#087F8C]/15 p-6 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087F8C]">
                  <HeartPulse className="h-4 w-4" />
                  Our Mission
                </div>
                <p className="text-base sm:text-lg font-bold text-[#172B3A] leading-snug">
                  “Making medication management simpler, smarter, and more accessible.”
                </p>
              </div>
            </div>

            {/* Right Problem / Solution / Benefits Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="med-card p-6 bg-[#F8FAFC]/70">
                <h3 className="text-base font-bold text-[#172B3A] mb-2">
                  The Problem Statement
                </h3>
                <p className="text-sm text-[#4A6073] leading-relaxed">
                  Millions of patients miss doses or misunderstand handwritten
                  prescription instructions—leading to reduced treatment effectiveness,
                  preventable complications, and caregiver stress.
                </p>
              </div>

              <div className="med-card p-6 bg-[#F8FAFC]/70">
                <h3 className="text-base font-bold text-[#172B3A] mb-2">
                  Our Solution
                </h3>
                <p className="text-sm text-[#4A6073] leading-relaxed">
                  MediTrack unifies prescription digitization, structured schedule setup,
                  intelligent reminders, and visual adherence tracking into one clean,
                  accessible web platform.
                </p>
              </div>

              <div className="sm:col-span-2 med-card p-6">
                <h3 className="text-base font-bold text-[#172B3A] mb-4">
                  Key Benefits for Patients & Caregivers
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    'Fewer missed doses with clear time & meal instructions',
                    'Fast prescription review before saving to your plan',
                    'Clear weekly adherence charts for doctor follow-ups',
                    'Persistent local storage with instant, zero-friction access',
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-start gap-2.5">
                      <ShieldCheck className="h-4 w-4 text-[#087F8C] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#4A6073]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
