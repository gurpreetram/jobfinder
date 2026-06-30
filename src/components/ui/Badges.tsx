import type { CompanyTier } from '../../types';

interface SalaryBadgeProps {
  salaryText: string;
}

export function SalaryBadge({ salaryText }: SalaryBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-md bg-violet-50 px-2.5 py-1 text-xs font-semibold tnum text-violet-700 ring-1 ring-inset ring-violet-200">
      {salaryText}
    </span>
  );
}

const TIER_STYLES: Record<CompanyTier, string> = {
  Enterprise: 'bg-indigo-500/10 text-indigo-600 ring-indigo-500/25',
  'Mid-market': 'bg-violet-500/10 text-violet-700 ring-violet-500/25',
  Startup: 'bg-amber-400/15 text-amber-500 ring-amber-400/30',
  Recruiter: 'bg-ink-800/5 text-ink-700 ring-ink-700/15',
};

interface TierBadgeProps {
  tier: CompanyTier;
}

export function TierBadge({ tier }: TierBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${TIER_STYLES[tier]}`}
    >
      {tier}
    </span>
  );
}

interface VerifiedBadgeProps {
  verified: boolean;
}

export function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-ink-800/5 px-2.5 py-1 text-xs font-medium text-ink-700/70 ring-1 ring-inset ring-ink-700/10">
        Unverified
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-mint-400/15 px-2.5 py-1 text-xs font-medium text-mint-500 ring-1 ring-inset ring-mint-400/30">
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M10 1.5a1 1 0 01.97.757l.426 1.7a6.5 6.5 0 014.647 4.647l1.7.426a1 1 0 010 1.94l-1.7.426a6.5 6.5 0 01-4.647 4.647l-.426 1.7a1 1 0 01-1.94 0l-.426-1.7a6.5 6.5 0 01-4.647-4.647l-1.7-.426a1 1 0 010-1.94l1.7-.426A6.5 6.5 0 018.604 3.957l.426-1.7A1 1 0 0110 1.5zm2.03 6.97a.75.75 0 10-1.06-1.06L9 9.378 7.78 8.159a.75.75 0 10-1.06 1.06l1.75 1.75a.75.75 0 001.06 0l3-3z"
          clipRule="evenodd"
        />
      </svg>
      Verified
    </span>
  );
}
