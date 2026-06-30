import { useEffect, useState } from 'react';
import { useJobsStore } from '../store/jobsStore';
import { useFiltersStore } from '../store/filtersStore';
import { useFilteredJobs } from '../hooks/useFilteredJobs';
import { useFiltersUrlSync } from '../hooks/useFiltersUrlSync';
import { FilterPanel } from '../components/filters/FilterPanel';
import { JobList } from '../components/jobs/JobList';
import { LoadingState, ErrorState } from '../components/ui/States';

export function JobsPage() {
  const { status, error, loadJobs } = useJobsStore();
  const resetFilters = useFiltersStore((s) => s.resetFilters);
  const filteredJobs = useFilteredJobs();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useFiltersUrlSync();

  useEffect(() => {
    if (status === 'idle') loadJobs();
  }, [status, loadJobs]);

  return (
    <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-6">
      {/* Mobile filter toggle */}
      <button
        type="button"
        onClick={() => setMobileFiltersOpen((v) => !v)}
        className="focus-ring mb-4 flex w-full items-center justify-between rounded-xl2 bg-white px-4 py-3 text-sm font-medium text-ink-900 shadow-card ring-1 ring-ink-700/5 lg:hidden"
        aria-expanded={mobileFiltersOpen}
      >
        Filters
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`h-4 w-4 transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`}
        >
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>

      <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} mb-6 lg:mb-0 lg:block`}>
        <div className="lg:sticky lg:top-24">
          <FilterPanel />
        </div>
      </div>

      <div>
        <p className="mb-4 text-sm text-ink-700/60">
          {status === 'success' ? `${filteredJobs.length} jobs found` : 'Loading…'}
        </p>

        {status === 'loading' || status === 'idle' ? (
          <LoadingState rows={6} />
        ) : status === 'error' ? (
          <ErrorState message={error ?? 'Could not load jobs.'} onRetry={loadJobs} />
        ) : (
          <JobList jobs={filteredJobs} onClearFilters={resetFilters} />
        )}
      </div>
    </div>
  );
}
