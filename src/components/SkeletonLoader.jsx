import React from 'react';

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="med-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-4 w-24 rounded bg-slate-200" />
              <div className="h-9 w-9 rounded-xl bg-slate-200" />
            </div>
            <div className="h-8 w-16 rounded bg-slate-200" />
            <div className="h-3 w-32 rounded bg-slate-100" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 med-card p-6 space-y-4">
          <div className="h-5 w-48 rounded bg-slate-200" />
          {[1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-xl border border-slate-100 p-4"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-slate-200" />
                <div className="space-y-2">
                  <div className="h-4 w-36 rounded bg-slate-200" />
                  <div className="h-3 w-24 rounded bg-slate-100" />
                </div>
              </div>
              <div className="h-8 w-24 rounded-xl bg-slate-200" />
            </div>
          ))}
        </div>

        <div className="med-card p-6 space-y-4">
          <div className="h-5 w-40 rounded bg-slate-200" />
          <div className="h-52 w-full rounded-xl bg-slate-100" />
          <div className="h-16 w-full rounded-xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

export function ScannerSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="h-6 w-48 rounded bg-slate-200" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="rounded-xl border border-slate-100 p-3.5 space-y-2">
            <div className="h-3 w-20 rounded bg-slate-200" />
            <div className="h-5 w-36 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
