import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useJobsStore } from '../store/jobsStore';
import { useAlerts, type JobAlert } from '../hooks/useAlerts';
import { LoadingState, ErrorState, EmptyState } from '../components/ui/States';
import { SalaryBadge, VerifiedBadge } from '../components/ui/Badges';
import { SkillMatchBadge } from '../components/ui/SkillMatchBadge';
import { classifyMatchTier } from '../utils/skillMatch';

function AlertRow({ alert }: { alert: JobAlert }) {
  const { job, matchScore, missingSkills } = alert;
  return (
    <Link
      to={`/jobs/${job.id}`}
      className="focus-ring flex items-center justify-between gap-4 rounded-xl bg-white px-4 py-3.5 shadow-card ring-1 ring-ink-700/5 hover:ring-violet-300"
    >
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-ink-900">{job.title}</p>
        <p className="truncate text-xs text-ink-700/60">{job.company} · {job.location}</p>
        {missingSkills.length > 0 && (
          <p className="mt-1 truncate text-xs text-ink-700/50">
            Missing: {missingSkills.slice(0, 3).join(', ')}
            {missingSkills.length > 3 ? ` +${missingSkills.length - 3} more` : ''}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <SalaryBadge salaryText={job.salaryText} />
        <SkillMatchBadge score={matchScore} tier={classifyMatchTier(matchScore)} compact />
        <VerifiedBadge verified={job.verified} />
      </div>
    </Link>
  );
}

function AlertSection({
  title,
  description,
  alerts,
}: {
  title: string;
  description: string;
  alerts: JobAlert[];
}) {
  return (
    <section>
      <h2 className="font-display text-lg font-semibold text-ink-900">
        {title} <span className="font-sans text-sm font-normal text-ink-700/50">({alerts.length})</span>
      </h2>
      <p className="mt-0.5 text-sm text-ink-700/60">{description}</p>
      {alerts.length === 0 ? (
        <p className="mt-3 text-sm text-ink-700/40">Nothing here right now.</p>
      ) : (
        <div className="mt-3 space-y-2">
          {alerts.slice(0, 6).map((alert) => (
            <AlertRow key={alert.job.id} alert={alert} />
          ))}
        </div>
      )}
    </section>
  );
}

export function AlertsPage() {
  const { status, error, loadJobs } = useJobsStore();
  const alerts = useAlerts();

  useEffect(() => {
    if (status === 'idle') loadJobs();
  }, [status, loadJobs]);

  if (status === 'loading' || status === 'idle') {
    return <LoadingState rows={5} />;
  }

  if (status === 'error') {
    return <ErrorState message={error ?? 'Could not load alerts.'} onRetry={loadJobs} />;
  }

  const totalAlerts =
    alerts.newMatches.length +
    alerts.highSkillOverlap.length +
    alerts.aboveTargetSalary.length +
    alerts.missingSkillsAlerts.length;

  if (totalAlerts === 0) {
    return (
      <EmptyState
        title="No alerts yet"
        description="Add skills and a target salary to your profile so we can start surfacing relevant matches."
      />
    );
  }

  return (
    <div className="space-y-8">
      <AlertSection
        title="New matching jobs"
        description="Posted within the last week with at least a partial skill match."
        alerts={alerts.newMatches}
      />
      <AlertSection
        title="High skill overlap"
        description="Jobs where your profile is a strong match (70%+)."
        alerts={alerts.highSkillOverlap}
      />
      <AlertSection
        title="Above your target salary"
        description="Jobs whose upper salary band exceeds your target."
        alerts={alerts.aboveTargetSalary}
      />
      <AlertSection
        title="Requires missing skills"
        description="Jobs worth pursuing that need at least one skill you haven't added yet."
        alerts={alerts.missingSkillsAlerts}
      />
    </div>
  );
}
