import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useJobsStore } from '../store/jobsStore';
import { useDashboardStats } from '../hooks/useFilteredJobs';
import { useAlerts } from '../hooks/useAlerts';
import { SummaryCard } from '../components/ui/SummaryCard';
import { JobCard } from '../components/jobs/JobCard';
import { LoadingState, ErrorState } from '../components/ui/States';

export function DashboardPage() {
  const { status, error, loadJobs, jobs } = useJobsStore();
  const stats = useDashboardStats();
  const alerts = useAlerts();

  useEffect(() => {
    if (status === 'idle') loadJobs();
  }, [status, loadJobs]);

  if (status === 'loading' || status === 'idle') {
    return <LoadingState rows={4} />;
  }

  if (status === 'error') {
    return <ErrorState message={error ?? 'Could not load jobs.'} onRetry={loadJobs} />;
  }

  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard label="Total jobs tracked" value={stats.totalJobs} accent="indigo" />
        <SummaryCard
          label="Verified jobs"
          value={stats.verifiedJobs}
          hint={`${Math.round((stats.verifiedJobs / Math.max(stats.totalJobs, 1)) * 100)}% of total`}
          accent="mint"
        />
        <SummaryCard
          label="Match your target salary"
          value={stats.salaryMatches}
          accent="violet"
        />
        <SummaryCard
          label="Skill-gap alerts"
          value={stats.skillGapAlerts}
          hint="Jobs below a strong skill match"
          accent="amber"
        />
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink-900">Recently posted</h2>
          <Link to="/jobs" className="focus-ring rounded text-sm font-medium text-violet-600 hover:text-violet-700">
            View all jobs →
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {recentJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {alerts.highSkillOverlap.length > 0 && (
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink-900">Your strongest matches</h2>
            <Link to="/alerts" className="focus-ring rounded text-sm font-medium text-violet-600 hover:text-violet-700">
              View all alerts →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {alerts.highSkillOverlap.slice(0, 3).map(({ job }) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
