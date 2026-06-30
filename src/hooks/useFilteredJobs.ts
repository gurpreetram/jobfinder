import { useMemo } from 'react';
import { useJobsStore } from '../store/jobsStore';
import { useFiltersStore } from '../store/filtersStore';
import { useProfileStore } from '../store/profileStore';
import { filterJobs, sortJobs } from '../utils/filterJobs';
import { calculateSkillMatch } from '../utils/skillMatch';
import { isSalaryInRange } from '../utils/salary';

/** Returns the current job list after filters and sort are applied. */
export function useFilteredJobs() {
  const jobs = useJobsStore((s) => s.jobs);
  const filters = useFiltersStore((s) => s.filters);
  const profileSkills = useProfileStore((s) => s.profile.skills);

  return useMemo(() => {
    const filtered = filterJobs(jobs, filters);
    return sortJobs(filtered, filters.sortBy, profileSkills);
  }, [jobs, filters, profileSkills]);
}

/**
 * Dashboard summary metrics, derived from the full unfiltered job list
 * plus the active profile — independent of whatever filters are applied
 * on the Jobs page, since the dashboard should reflect the whole market.
 */
export function useDashboardStats() {
  const jobs = useJobsStore((s) => s.jobs);
  const profile = useProfileStore((s) => s.profile);

  return useMemo(() => {
    const totalJobs = jobs.length;
    const verifiedJobs = jobs.filter((j) => j.verified).length;
    const salaryMatches = jobs.filter((j) =>
      isSalaryInRange(j.salaryMin, j.salaryMax, profile.targetSalary, null)
    ).length;
    const skillGapAlerts = jobs.filter((j) => {
      const { matchTier } = calculateSkillMatch(profile.skills, j.requiredSkills);
      return matchTier !== 'strong';
    }).length;

    return { totalJobs, verifiedJobs, salaryMatches, skillGapAlerts };
  }, [jobs, profile]);
}
