import type { Job } from '../../types';
import { JobCard } from './JobCard';
import { EmptyState } from '../ui/States';

interface JobListProps {
  jobs: Job[];
  onClearFilters?: () => void;
}

export function JobList({ jobs, onClearFilters }: JobListProps) {
  if (jobs.length === 0) {
    return (
      <EmptyState
        title="No jobs match these filters"
        description="Try widening the salary range, clearing a location, or removing a skill requirement."
        action={onClearFilters ? { label: 'Clear all filters', onClick: onClearFilters } : undefined}
      />
    );
  }

  return (
    <div
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      role="list"
      aria-label={`${jobs.length} job listings`}
    >
      {jobs.map((job) => (
        <div role="listitem" key={job.id}>
          <JobCard job={job} />
        </div>
      ))}
    </div>
  );
}
