import type { Job, JobFilters, UserProfile } from '../types';
import { isSalaryInRange } from './salary';
import { calculateSkillMatch } from './skillMatch';

/**
 * Applies the full JobFilters set to a job list. Pure function — no
 * dependency on store/React — so it's directly unit-testable and safe
 * to reuse server-side later if filtering moves off the client.
 */
export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  const searchTerm = filters.search.trim().toLowerCase();
  const roleTerm = filters.roleTitle.trim().toLowerCase();

  return jobs.filter((job) => {
    if (searchTerm) {
      const haystack = `${job.title} ${job.company} ${job.location}`.toLowerCase();
      if (!haystack.includes(searchTerm)) return false;
    }

    if (roleTerm && !job.title.toLowerCase().includes(roleTerm)) {
      return false;
    }

    if (!isSalaryInRange(job.salaryMin, job.salaryMax, filters.salaryMin, filters.salaryMax)) {
      return false;
    }

    if (filters.tiers.length > 0 && !filters.tiers.includes(job.tier)) {
      return false;
    }

    if (filters.locations.length > 0 && !filters.locations.includes(job.location)) {
      return false;
    }

    if (
      filters.experienceLevels.length > 0 &&
      !filters.experienceLevels.includes(job.experienceRequired)
    ) {
      return false;
    }

    if (filters.verifiedOnly && !job.verified) {
      return false;
    }

    return true;
  });
}

/**
 * Sorts a job list according to the given SortOption. "skill-match"
 * requires the viewer's profile skills to compute each job's score;
 * if no profile skills exist, jobs simply keep their incoming order.
 */
export function sortJobs(
  jobs: Job[],
  sortBy: JobFilters['sortBy'],
  profileSkills: UserProfile['skills'] = []
): Job[] {
  const copy = [...jobs];

  switch (sortBy) {
    case 'newest':
      return copy.sort(
        (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
      );
    case 'salary-desc':
      return copy.sort((a, b) => b.salaryMax - a.salaryMax);
    case 'skill-match':
      return copy.sort((a, b) => {
        const scoreA = calculateSkillMatch(profileSkills, a.requiredSkills).matchScore;
        const scoreB = calculateSkillMatch(profileSkills, b.requiredSkills).matchScore;
        return scoreB - scoreA;
      });
    default:
      return copy;
  }
}

export function createDefaultFilters(): JobFilters {
  return {
    search: '',
    salaryMin: null,
    salaryMax: null,
    tiers: [],
    locations: [],
    experienceLevels: [],
    roleTitle: '',
    verifiedOnly: false,
    sortBy: 'newest',
  };
}
