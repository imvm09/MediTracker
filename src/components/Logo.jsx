import React from 'react';

export function Logo({ size = 'md', showTagline = false }) {
  const iconDim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textClass =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconDim} rounded-xl bg-[#087F8C] flex items-center justify-center shadow-sm ring-1 ring-[#087F8C]/20`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path
            d="M16 7V25M7 16H25"
            stroke="white"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="8" r="3" fill="#DFF5F0" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span
          className={`${textClass} font-bold tracking-tight text-[#172B3A] leading-none`}
        >
          Medi<span className="text-[#087F8C]">Track</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium text-[#4A6073] tracking-wide mt-0.5">
            Smart Medication Care
          </span>
        )}
      </div>
    </div>
  );
}
