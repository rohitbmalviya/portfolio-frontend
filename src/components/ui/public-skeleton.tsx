// ============================================================
//  PublicSkeleton — theme-aware loading skeletons for public
//  routes and Suspense boundaries.
//  Uses CSS tokens (--surface, --surface-2, --border) so dark
//  and light themes match seamlessly with zero layout shift.
// ============================================================

import { cn } from '@/lib/utils';

function SkeletonBar({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-[8px] bg-[--surface-2] border border-[--border]',
        className,
      )}
    />
  );
}

function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div
      aria-hidden="true"
      className="rounded-[14px] border border-[--border] bg-[--surface] p-6 space-y-4"
    >
      <div className="flex items-center justify-between gap-4">
        <SkeletonBar className="h-5 w-2/5" />
        <SkeletonBar className="h-5 w-16 rounded-full" />
      </div>
      <div className="space-y-2.5">
        {Array.from({ length: lines }).map((_, idx) => (
          <SkeletonBar
            key={idx}
            className={cn('h-3.5', idx === lines - 1 ? 'w-3/4' : 'w-full')}
          />
        ))}
      </div>
      <div className="flex gap-2 pt-1">
        <SkeletonBar className="h-6 w-16 rounded-full" />
        <SkeletonBar className="h-6 w-20 rounded-full" />
        <SkeletonBar className="h-6 w-14 rounded-full" />
      </div>
    </div>
  );
}

/**
 * Compact skeleton used inside <Suspense> for individual async sections
 * while the rest of the page streams in.
 */
export function SectionSkeleton() {
  return (
    <section className="py-16" aria-busy="true" aria-label="Loading section">
      <div className="wrap space-y-8">
        <div className="flex items-center gap-3">
          <SkeletonBar className="h-4 w-8" />
          <SkeletonBar className="h-7 w-48" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[22px]">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </section>
  );
}

/**
 * Route-level skeleton for (public)/loading.tsx (home and CMS pages).
 */
export function PublicPageSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading page content">
      <span className="sr-only">Loading page content...</span>

      {/* Hero / page header placeholder */}
      <div className="pt-24 pb-[72px]">
        <div className="wrap space-y-5">
          <SkeletonBar className="h-4 w-44" />
          <SkeletonBar className="h-12 w-3/4 max-w-[540px]" />
          <SkeletonBar className="h-12 w-2/3 max-w-[460px]" />
          <SkeletonBar className="h-5 w-full max-w-[580px] mt-2" />
          <div className="flex flex-wrap gap-3 pt-4">
            <SkeletonBar className="h-11 w-36 rounded-[10px]" />
            <SkeletonBar className="h-11 w-32 rounded-[10px]" />
          </div>
        </div>
      </div>

      {/* Content sections */}
      <SectionSkeleton />
      <SectionSkeleton />
    </div>
  );
}

/**
 * Route-level skeleton for (public)/[slug]/[item]/loading.tsx (detail views).
 */
export function DetailPageSkeleton() {
  return (
    <div className="py-12" role="status" aria-busy="true" aria-label="Loading details">
      <span className="sr-only">Loading details...</span>

      <div className="wrap space-y-10">
        {/* Back link */}
        <SkeletonBar className="h-4 w-28" />

        {/* 2-col detail header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <SkeletonBar className="h-10 w-4/5" />
            <SkeletonBar className="h-4 w-40" />
            <SkeletonBar className="h-5 w-full" />
            <SkeletonBar className="h-5 w-5/6" />
            <div className="flex flex-wrap gap-2 pt-2">
              <SkeletonBar className="h-6 w-20 rounded-full" />
              <SkeletonBar className="h-6 w-24 rounded-full" />
              <SkeletonBar className="h-6 w-16 rounded-full" />
            </div>
          </div>
          <SkeletonBar className="h-64 w-full rounded-[14px]" />
        </div>

        {/* Body placeholder */}
        <div className="rounded-[14px] border border-[--border] bg-[--surface] p-6 space-y-3">
          <SkeletonBar className="h-6 w-48 mb-4" />
          <SkeletonBar className="h-4 w-full" />
          <SkeletonBar className="h-4 w-full" />
          <SkeletonBar className="h-4 w-11/12" />
          <SkeletonBar className="h-4 w-3/4" />
        </div>
      </div>
    </div>
  );
}
