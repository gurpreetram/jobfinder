import type { CompanyTier, ExperienceLevel, JobFilters, SortOption } from '../types';

/**
 * Converts JobFilters into a URLSearchParams object and back, so filter
 * state survives a page refresh or a shared link. Array fields use
 * comma-separated values; empty/default fields are omitted to keep URLs
 * clean.
 */
export function filtersToSearchParams(filters: JobFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.search) params.set('q', filters.search);
  if (filters.roleTitle) params.set('role', filters.roleTitle);
  if (filters.salaryMin !== null) params.set('minSalary', String(filters.salaryMin));
  if (filters.salaryMax !== null) params.set('maxSalary', String(filters.salaryMax));
  if (filters.tiers.length > 0) params.set('tiers', filters.tiers.join(','));
  if (filters.locations.length > 0) params.set('locations', filters.locations.join(','));
  if (filters.experienceLevels.length > 0) {
    params.set('exp', filters.experienceLevels.join(','));
  }
  if (filters.verifiedOnly) params.set('verified', '1');
  if (filters.sortBy !== 'newest') params.set('sort', filters.sortBy);

  return params;
}

export function searchParamsToFilters(params: URLSearchParams, defaults: JobFilters): JobFilters {
  const tiers = params.get('tiers');
  const locations = params.get('locations');
  const exp = params.get('exp');
  const minSalary = params.get('minSalary');
  const maxSalary = params.get('maxSalary');
  const sort = params.get('sort');

  return {
    ...defaults,
    search: params.get('q') ?? defaults.search,
    roleTitle: params.get('role') ?? defaults.roleTitle,
    salaryMin: minSalary !== null ? Number(minSalary) : defaults.salaryMin,
    salaryMax: maxSalary !== null ? Number(maxSalary) : defaults.salaryMax,
    tiers: tiers ? (tiers.split(',') as CompanyTier[]) : defaults.tiers,
    locations: locations ? locations.split(',') : defaults.locations,
    experienceLevels: exp ? (exp.split(',') as ExperienceLevel[]) : defaults.experienceLevels,
    verifiedOnly: params.get('verified') === '1' ? true : defaults.verifiedOnly,
    sortBy: (sort as SortOption) ?? defaults.sortBy,
  };
}
