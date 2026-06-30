import { useEffect, useMemo } from 'react';
import { useJobsStore } from '../store/jobsStore';
import { useSavedJobsStore } from '../store/savedJobsStore';
import { JobList } from '../components/jobs/JobList';
import { LoadingState, ErrorState, EmptyState } from '../components/ui/States';

export function SavedJobsPage() {
  const { jobs, status, error, loadJobs } = useJobsStore();
  const savedJobs = useSavedJobsStore((s) => s.savedJobs);

  useEffect(() => {
    if (status === 'idle') loadJobs();
  }, [status, loadJobs]);

  const { savedJobsList, appliedCount } = useMemo(() => {
    const savedIds = new Set(savedJobs.map((entry) => entry.jobId));
    const appliedIds = new Set(savedJobs.filter((e) => e.applied).map((e) => e.jobId));
    return {
      savedJobsList: jobs.filter((job) => savedIds.has(job.id)),
      appliedCount: appliedIds.size,
    };
  }, [jobs, savedJobs]);

  if (status === 'loading' || status === 'idle') {
    return <LoadingState rows={4} />;
  }

  if (status === 'error') {
    return <ErrorState message={error ?? 'Could not load saved jobs.'} onRetry={loadJobs} />;
  }

  if (savedJobsList.length === 0) {
    return (
      <EmptyState
        title="No saved jobs yet"
        description="Tap the bookmark icon on any job card to save it here for later."
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-700/60">
        {savedJobsList.length} saved · {appliedCount} marked as applied
      </p>
      <JobList jobs={savedJobsList} />
    </div>
  );
}
