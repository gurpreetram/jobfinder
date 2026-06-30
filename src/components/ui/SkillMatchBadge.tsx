import type { MatchTier } from '../../types';

const TIER_STYLES: Record<MatchTier, string> = {
  strong: 'bg-mint-400/15 text-mint-500 ring-1 ring-inset ring-mint-400/30',
  partial: 'bg-amber-400/15 text-amber-500 ring-1 ring-inset ring-amber-400/30',
  low: 'bg-rose-400/15 text-rose-500 ring-1 ring-inset ring-rose-400/30',
};

const TIER_LABELS: Record<MatchTier, string> = {
  strong: 'Strong match',
  partial: 'Partial match',
  low: 'Low match',
};

interface SkillMatchBadgeProps {
  score: number;
  tier: MatchTier;
  compact?: boolean;
}

export function SkillMatchBadge({ score, tier, compact = false }: SkillMatchBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium tnum ${TIER_STYLES[tier]}`}
    >
      <span aria-hidden="true" className="text-[0.7rem]">●</span>
      {compact ? `${score}%` : `${TIER_LABELS[tier]} · ${score}%`}
    </span>
  );
}
