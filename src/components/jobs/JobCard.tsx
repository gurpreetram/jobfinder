import { Link } from 'react-router-dom';
import type { Job } from '../../types';
import { SalaryBadge, TierBadge, VerifiedBadge } from '../ui/Badges';
import { SkillMatchBadge } from '../ui/SkillMatchBadge';
import { formatRelativeDate } from '../../utils/date';
import { calculateSkillMatch } from '../../utils/skillMatch';
import { useProfileStore } from '../../store/profileStore';
import { useSavedJobsStore } from '../../store/savedJobsStore';

interface JobCardProps {
  job: Job;
}

export function JobCard({ job }: JobCardProps) {
  const profileSkills = useProfileStore((s) => s.profile.skills);
  const isSaved = useSavedJobsStore((s) => s.isSaved(job.id));
  const toggleSave = useSavedJobsStore((s) => s.toggleSave);
  const match = calculateSkillMatch(profileSkills, job.requiredSkills);

  return (
    <div className="group relative rounded-xl2 bg-white p-4 shadow-card ring-1 ring-ink-700/5 transition-shadow hover:shadow-popover sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <Link to={`/jobs/${job.id}`} className="focus-ring min-w-0 flex-1 rounded-lg">
          <h3 className="truncate font-display text-base font-semibold text-ink-900 group-hover:text-violet-700 sm:text-lg">
            {job.title}
          </h3>
          <p className="mt-0.5 text-sm text-ink-700/70">
            {job.company} · {job.location}
          </p>
        </Link>
        <button
          type="button"
          onClick={() => toggleSave(job.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
          className="focus-ring shrink-0 rounded-lg p-1.5 text-ink-700/40 hover:bg-violet-50 hover:text-violet-600"
        >
          <svg
            viewBox="0 0 24 24"
            fill={isSaved ? 'currentColor' : 'none'}
            className={`h-5 w-5 ${isSaved ? 'text-violet-600' : ''}`}
          >
            <path
              d="M6 4.5h12V21l-6-3.75L6 21V4.5z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <SalaryBadge salaryText={job.salaryText} />
        <TierBadge tier={job.tier} />
        <VerifiedBadge verified={job.verified} />
        <SkillMatchBadge score={match.matchScore} tier={match.matchTier} compact />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-700/50">
        <span>{job.experienceRequired} · {job.experienceYearsMin}+ yrs</span>
        <span>{formatRelativeDate(job.postedAt)}</span>
      </div>
    </div>
  );
}
