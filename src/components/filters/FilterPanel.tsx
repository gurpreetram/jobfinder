import { useFiltersStore } from '../../store/filtersStore';
import { ALL_LOCATIONS } from '../../data/mockJobs';
import { ChipGroup } from '../ui/ChipGroup';
import { SearchInput } from '../ui/SearchInput';
import { formatLakhs, lakhsToInr } from '../../utils/salary';
import type { CompanyTier, ExperienceLevel, SortOption } from '../../types';

const TIER_OPTIONS: CompanyTier[] = ['Enterprise', 'Mid-market', 'Startup', 'Recruiter'];
const EXPERIENCE_OPTIONS: ExperienceLevel[] = ['Intern', 'Entry', 'Mid', 'Senior', 'Lead', 'Principal'];
const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'salary-desc', label: 'Salary: high to low' },
  { value: 'skill-match', label: 'Best skill match' },
];

const SALARY_MIN_LAKHS = 0;
const SALARY_MAX_LAKHS = 80;

export function FilterPanel() {
  const filters = useFiltersStore((s) => s.filters);
  const setFilters = useFiltersStore((s) => s.setFilters);
  const resetFilters = useFiltersStore((s) => s.resetFilters);

  const salaryMinLakhs = filters.salaryMin !== null ? filters.salaryMin / 100_000 : SALARY_MIN_LAKHS;
  const salaryMaxLakhs = filters.salaryMax !== null ? filters.salaryMax / 100_000 : SALARY_MAX_LAKHS;

  const hasActiveFilters =
    filters.search !== '' ||
    filters.roleTitle !== '' ||
    filters.salaryMin !== null ||
    filters.salaryMax !== null ||
    filters.tiers.length > 0 ||
    filters.locations.length > 0 ||
    filters.experienceLevels.length > 0 ||
    filters.verifiedOnly;

  return (
    <div className="space-y-5 rounded-xl2 bg-white p-5 shadow-card ring-1 ring-ink-700/5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-semibold text-ink-900">Filters</h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="focus-ring rounded text-xs font-medium text-violet-600 hover:text-violet-700"
          >
            Clear all
          </button>
        )}
      </div>

      <SearchInput value={filters.search} onChange={(v) => setFilters({ search: v })} />

      <div>
        <label htmlFor="role-title" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-700/50">
          Role title
        </label>
        <input
          id="role-title"
          type="text"
          value={filters.roleTitle}
          onChange={(e) => setFilters({ roleTitle: e.target.value })}
          placeholder="e.g. Machine Learning Engineer"
          className="focus-ring w-full rounded-lg border border-ink-700/10 bg-white px-3 py-2 text-sm text-ink-900 placeholder:text-ink-700/40"
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="salary-min" className="text-xs font-semibold uppercase tracking-wide text-ink-700/50">
            Salary range (annual)
          </label>
          <span className="text-xs tnum text-ink-700/60">
            {formatLakhs(lakhsToInr(salaryMinLakhs))} – {formatLakhs(lakhsToInr(salaryMaxLakhs))}
          </span>
        </div>
        <div className="space-y-2">
          <input
            id="salary-min"
            type="range"
            min={SALARY_MIN_LAKHS}
            max={SALARY_MAX_LAKHS}
            step={1}
            value={salaryMinLakhs}
            onChange={(e) => {
              const next = Math.min(Number(e.target.value), salaryMaxLakhs);
              setFilters({ salaryMin: next === SALARY_MIN_LAKHS ? null : lakhsToInr(next) });
            }}
            className="w-full accent-violet-600"
            aria-label="Minimum salary in lakhs"
          />
          <input
            type="range"
            min={SALARY_MIN_LAKHS}
            max={SALARY_MAX_LAKHS}
            step={1}
            value={salaryMaxLakhs}
            onChange={(e) => {
              const next = Math.max(Number(e.target.value), salaryMinLakhs);
              setFilters({ salaryMax: next === SALARY_MAX_LAKHS ? null : lakhsToInr(next) });
            }}
            className="w-full accent-violet-600"
            aria-label="Maximum salary in lakhs"
          />
        </div>
      </div>

      <ChipGroup
        label="Company tier"
        options={TIER_OPTIONS}
        selected={filters.tiers}
        onChange={(tiers) => setFilters({ tiers })}
      />

      <ChipGroup
        label="Location"
        options={ALL_LOCATIONS}
        selected={filters.locations}
        onChange={(locations) => setFilters({ locations })}
      />

      <ChipGroup
        label="Experience level"
        options={EXPERIENCE_OPTIONS}
        selected={filters.experienceLevels}
        onChange={(experienceLevels) => setFilters({ experienceLevels })}
      />

      <label className="flex items-center gap-2.5 text-sm text-ink-700">
        <input
          type="checkbox"
          checked={filters.verifiedOnly}
          onChange={(e) => setFilters({ verifiedOnly: e.target.checked })}
          className="h-4 w-4 rounded border-ink-700/20 text-violet-600 focus:ring-violet-500"
        />
        Verified sources only
      </label>

      <div>
        <label htmlFor="sort-by" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-ink-700/50">
          Sort by
        </label>
        <select
          id="sort-by"
          value={filters.sortBy}
          onChange={(e) => setFilters({ sortBy: e.target.value as SortOption })}
          className="focus-ring w-full rounded-lg border border-ink-700/10 bg-white px-3 py-2 text-sm text-ink-900"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
