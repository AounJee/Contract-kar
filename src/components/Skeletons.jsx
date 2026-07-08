import React from 'react';

/**
 * Shimmer skeleton placeholders that mirror the real content layout, so the
 * page doesn't jump when data arrives. Driven by the .skeleton CSS class.
 */

const Bar = ({ className = '' }) => <div className={`skeleton rounded-md ${className}`} />;

// Grid of service/job cards for the Browse page.
export const CardGridSkeleton = ({ count = 6, variant = 'services' }) => (
  <>
    {Array.from({ length: count }).map((_, i) =>
      variant === 'services' ? (
        <div key={i} className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 flex flex-col">
          <Bar className="h-60 w-full rounded-none" />
          <div className="p-5 space-y-3">
            <Bar className="h-5 w-2/3" />
            <Bar className="h-4 w-1/2" />
            <div className="flex gap-2 pt-1">
              <Bar className="h-6 w-20 rounded-lg" />
              <Bar className="h-6 w-16 rounded-lg" />
            </div>
            <Bar className="h-12 w-full rounded-xl mt-3" />
          </div>
        </div>
      ) : (
        <div key={i} className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/10 flex flex-col">
          <div className="flex justify-between mb-4">
            <Bar className="h-6 w-24 rounded-full" />
            <Bar className="h-6 w-16 rounded-full" />
          </div>
          <Bar className="h-6 w-3/4 mb-3" />
          <Bar className="h-4 w-full mb-2" />
          <Bar className="h-4 w-5/6 mb-6" />
          <div className="flex justify-between items-center pt-4 border-t border-outline-variant/15 mt-auto">
            <Bar className="h-8 w-24" />
            <Bar className="h-10 w-28 rounded-xl" />
          </div>
        </div>
      )
    )}
  </>
);

// Full-page skeleton for the Job detail page.
export const JobDetailSkeleton = () => (
  <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
      <div className="lg:col-span-8 space-y-8">
        <div className="flex gap-3">
          <Bar className="h-7 w-24 rounded-full" />
          <Bar className="h-7 w-28 rounded-full" />
        </div>
        <Bar className="h-14 w-4/5" />
        <Bar className="h-40 w-full rounded-lg" />
        <Bar className="h-72 w-full rounded-lg" />
      </div>
      <aside className="lg:col-span-4 space-y-6">
        <Bar className="h-56 w-full rounded-lg" />
        <Bar className="h-48 w-full rounded-lg" />
      </aside>
    </div>
  </main>
);

// Full-page skeleton for the Worker profile page.
export const WorkerProfileSkeleton = () => (
  <main className="pt-24 pb-32 px-4 max-w-5xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
      <Bar className="md:col-span-5 aspect-[4/5] w-full rounded-lg" />
      <div className="md:col-span-7 space-y-4 pt-4">
        <Bar className="h-7 w-40 rounded-full" />
        <Bar className="h-12 w-3/4" />
        <Bar className="h-6 w-1/2" />
        <div className="flex gap-3 pt-2">
          <Bar className="h-10 w-32 rounded-full" />
          <Bar className="h-10 w-32 rounded-full" />
        </div>
        <div className="grid grid-cols-3 gap-3 pt-4">
          <Bar className="h-20 rounded-DEFAULT" />
          <Bar className="h-20 rounded-DEFAULT" />
          <Bar className="h-20 rounded-DEFAULT" />
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Bar className="h-16 rounded-full" />
      <Bar className="h-16 rounded-full" />
    </div>
  </main>
);

export default CardGridSkeleton;
