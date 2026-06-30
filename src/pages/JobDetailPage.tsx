import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Job } from '../types';
import { fetchJobById } from '../data/api';
import { useProfileStore } from '../store/profileStore';
import { useSavedJobsStore } from '../store/savedJobsStore';
import { useToastStore } from '../store/toastStore';
import { calculateSkillMatch } from '../utils/skillMatch';
import { SalaryBadge, TierBadge, VerifiedBadge } from '../components/ui/Badges';
import { SkillMatchBadge } from '../components/ui/SkillMatchBadge';
import { LoadingState, ErrorState, EmptyState } from '../components/ui/States';
import { formatFullDate } from '../utils/date';

export function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);

  const profileSkills = useProfileStore((s) => s.profile.skills);
  const isSaved = useSavedJobsStore((s) => (id ? s.isSaved(id) : false));
  const isApplied = useSavedJobsStore((s) => (id ? s.isApplied(id) : false));
  const toggleSave = useSavedJobsStore((s) => s.toggleSave);
  const setApplied = useSavedJobsStore((s) => s.setApplied);
  const showToast = useToastStore((s) => s.showToast);

  useEffect(() => {
    if (!id) return;
    setJob(undefined);
    setError(null);
    fetchJobById(id)
      .then(setJob)
      .catch(() => setError('Could not load this job. It may have been removed.'));
  }, [id]);

  if (error) {
    return <ErrorState message={error} onRetry={() => navigate(0)} />;
  }

  if (job === undefined) {
    return <LoadingState rows={3} />;
  }

  if (job === null) {
    return (
      <EmptyState
        title="Job not found"
        description="This listing may have been removed or the link is incorrect."
        action={{ label: 'Back to all jobs', onClick: () => navigate('/jobs') }}
      />
    );
  }

  const match = calculateSkillMatch(profileSkills, job.requiredSkills);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/jobs" className="focus-ring inline-flex items-center gap-1.5 rounded text-sm font-medium text-ink-700/60 hover:text-violet-600">
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to jobs
      </Link>

      <div className="rounded-xl2 bg-white p-6 shadow-card ring-1 ring-ink-700/5 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">{job.title}</h1>
            <p className="mt-1 text-base text-ink-700/70">
              {job.company} · {job.location}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleSave(job.id)}
            aria-pressed={isSaved}
            className={`focus-ring flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium ring-1 ring-inset transition-colors ${
              isSaved
                ? 'bg-violet-600 text-white ring-violet-600'
                : 'bg-white text-ink-900 ring-ink-700/15 hover:bg-violet-50'
            }`}
          >
            <svg viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} className="h-4 w-4">
              <path d="M6 4.5h12V21l-6-3.75L6 21V4.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            {isSaved ? 'Saved' : 'Save job'}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <SalaryBadge salaryText={job.salaryText} />
          <TierBadge tier={job.tier} />
          <VerifiedBadge verified={job.verified} />
          <SkillMatchBadge score={match.matchScore} tier={match.matchTier} />
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink-700/8 pt-6 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-ink-700/50">Experience</dt>
            <dd className="mt-0.5 font-medium text-ink-900">{job.experienceRequired}</dd>
          </div>
          <div>
            <dt className="text-ink-700/50">Min. years</dt>
            <dd className="mt-0.5 font-medium tnum text-ink-900">{job.experienceYearsMin}+</dd>
          </div>
          <div>
            <dt className="text-ink-700/50">Posted</dt>
            <dd className="mt-0.5 font-medium text-ink-900">{formatFullDate(job.postedAt)}</dd>
          </div>
          <div>
            <dt className="text-ink-700/50">Source</dt>
            <dd className="mt-0.5 font-medium text-ink-900">{job.sourceName}</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-ink-700/8 pt-6">
          <h2 className="font-display text-lg font-semibold text-ink-900">About this role</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-700/80">{job.description}</p>
        </div>

        <div className="mt-6 border-t border-ink-700/8 pt-6">
          <h2 className="font-display text-lg font-semibold text-ink-900">Skill match</h2>
          <p className="mt-1 text-sm text-ink-700/60">
            Compared against the skills on your profile.
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-mint-500">
                Matched skills
              </p>
              {match.matchedSkills.length === 0 ? (
                <p className="text-sm text-ink-700/50">None yet — add skills on your profile.</p>
              ) : (
                <ul className="flex flex-wrap gap-1.5">
                  {match.matchedSkills.map((skill) => (
                    <li key={skill} className="rounded-full bg-mint-400/15 px-2.5 py-1 text-xs font-medium text-mint-500">
                      {skill}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-rose-500">
                Missing skills
              </p>
              {match.missingSkills.length === 0 ? (
                <p className="text-sm text-ink-700/50">No gaps — you cover every requirement.</p>
              ) : (
                <ul className="flex flex-wrap gap-1.5">
                  {match.missingSkills.map((skill) => (
                    <li key={skill} className="rounded-full bg-rose-400/15 px-2.5 py-1 text-xs font-medium text-rose-500">
                      {skill}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ink-700/8 pt-6">
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setApplied(job.id, true);
              showToast('Marked as applied. Good luck!', 'success');
            }}
            className="focus-ring rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
          >
            Apply now ↗
          </a>
          <a
            href={job.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-lg px-5 py-2.5 text-sm font-medium text-ink-700 ring-1 ring-inset ring-ink-700/15 hover:bg-ink-700/5"
          >
            View original source ↗
          </a>
          {isApplied && (
            <span className="text-sm font-medium text-mint-500">✓ You've applied to this job</span>
          )}
        </div>
      </div>
    </div>
  );
}
