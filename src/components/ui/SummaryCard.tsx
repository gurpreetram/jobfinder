interface SummaryCardProps {
  label: string;
  value: string | number;
  hint?: string;
  accent?: 'violet' | 'mint' | 'amber' | 'indigo';
}

const ACCENT_STYLES: Record<NonNullable<SummaryCardProps['accent']>, string> = {
  violet: 'from-violet-500 to-violet-400',
  mint: 'from-mint-500 to-mint-400',
  amber: 'from-amber-500 to-amber-400',
  indigo: 'from-indigo-600 to-indigo-500',
};

export function SummaryCard({ label, value, hint, accent = 'violet' }: SummaryCardProps) {
  return (
    <div className="relative overflow-hidden rounded-xl2 bg-white p-5 shadow-card ring-1 ring-ink-700/5">
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${ACCENT_STYLES[accent]}`}
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-ink-700/60">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold tnum text-ink-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-ink-700/50">{hint}</p>}
    </div>
  );
}
