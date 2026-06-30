import { describe, it, expect } from 'vitest';
import { filterJobs, sortJobs, createDefaultFilters } from '../utils/filterJobs';
import type { Job } from '../types';

const baseJob: Job = {
  id: 'base',
  title: 'Machine Learning Engineer',
  company: 'Acme AI',
  location: 'Bengaluru',
  salaryMin: 2000000,
  salaryMax: 3000000,
  salaryText: '₹20L – ₹30L',
  tier: 'Startup',
  experienceRequired: 'Mid',
  experienceYearsMin: 3,
  requiredSkills: ['Python', 'PyTorch'],
  description: 'desc',
  verified: true,
  sourceName: 'Source',
  sourceUrl: 'https://example.com',
  applyUrl: 'https://example.com/apply',
  postedAt: '2026-06-20T00:00:00.000Z',
};

function makeJob(overrides: Partial<Job>): Job {
  return { ...baseJob, ...overrides };
}

describe('filterJobs', () => {
  const jobs: Job[] = [
    makeJob({ id: '1', title: 'ML Engineer', company: 'Acme', location: 'Bengaluru', tier: 'Startup', verified: true, salaryMin: 1500000, salaryMax: 2500000, experienceRequired: 'Mid' }),
    makeJob({ id: '2', title: 'Data Scientist', company: 'BigCorp', location: 'Mumbai', tier: 'Enterprise', verified: false, salaryMin: 3000000, salaryMax: 4500000, experienceRequired: 'Senior' }),
    makeJob({ id: '3', title: 'AI Research Scientist', company: 'StartCo', location: 'Remote', tier: 'Startup', verified: true, salaryMin: 4000000, salaryMax: 6000000, experienceRequired: 'Lead' }),
  ];

  it('returns all jobs when filters are default', () => {
    expect(filterJobs(jobs, createDefaultFilters())).toHaveLength(3);
  });

  it('filters by search text across title, company, and location', () => {
    const result = filterJobs(jobs, { ...createDefaultFilters(), search: 'mumbai' });
    expect(result.map((j) => j.id)).toEqual(['2']);
  });

  it('filters by role title substring', () => {
    const result = filterJobs(jobs, { ...createDefaultFilters(), roleTitle: 'scientist' });
    expect(result.map((j) => j.id).sort()).toEqual(['2', '3']);
  });

  it('filters by salary range overlap', () => {
    const result = filterJobs(jobs, { ...createDefaultFilters(), salaryMin: 3500000 });
    expect(result.map((j) => j.id).sort()).toEqual(['2', '3']);
  });

  it('filters by company tier', () => {
    const result = filterJobs(jobs, { ...createDefaultFilters(), tiers: ['Enterprise'] });
    expect(result.map((j) => j.id)).toEqual(['2']);
  });

  it('filters by location', () => {
    const result = filterJobs(jobs, { ...createDefaultFilters(), locations: ['Remote'] });
    expect(result.map((j) => j.id)).toEqual(['3']);
  });

  it('filters by experience level', () => {
    const result = filterJobs(jobs, { ...createDefaultFilters(), experienceLevels: ['Lead'] });
    expect(result.map((j) => j.id)).toEqual(['3']);
  });

  it('filters by verifiedOnly', () => {
    const result = filterJobs(jobs, { ...createDefaultFilters(), verifiedOnly: true });
    expect(result.map((j) => j.id).sort()).toEqual(['1', '3']);
  });

  it('combines multiple filters with AND semantics', () => {
    const result = filterJobs(jobs, {
      ...createDefaultFilters(),
      tiers: ['Startup'],
      verifiedOnly: true,
      locations: ['Bengaluru'],
    });
    expect(result.map((j) => j.id)).toEqual(['1']);
  });

  it('returns an empty array when nothing matches', () => {
    const result = filterJobs(jobs, { ...createDefaultFilters(), search: 'nonexistent role xyz' });
    expect(result).toHaveLength(0);
  });
});

describe('sortJobs', () => {
  const jobs: Job[] = [
    makeJob({ id: 'a', postedAt: '2026-06-10T00:00:00.000Z', salaryMax: 2000000, requiredSkills: ['Python'] }),
    makeJob({ id: 'b', postedAt: '2026-06-25T00:00:00.000Z', salaryMax: 5000000, requiredSkills: ['Python', 'PyTorch'] }),
    makeJob({ id: 'c', postedAt: '2026-06-18T00:00:00.000Z', salaryMax: 3000000, requiredSkills: ['Rust'] }),
  ];

  it('sorts by newest first', () => {
    const result = sortJobs(jobs, 'newest');
    expect(result.map((j) => j.id)).toEqual(['b', 'c', 'a']);
  });

  it('sorts by salary descending', () => {
    const result = sortJobs(jobs, 'salary-desc');
    expect(result.map((j) => j.id)).toEqual(['b', 'c', 'a']);
  });

  it('sorts by best skill match given profile skills', () => {
    const result = sortJobs(jobs, 'skill-match', ['Python', 'PyTorch']);
    // b matches both required skills (100%), a matches one of one (100%),
    // c matches none (0%) - stable sort keeps a/b order, c last.
    expect(result.map((j) => j.id)[2]).toBe('c');
  });

  it('does not mutate the input array', () => {
    const original = [...jobs];
    sortJobs(jobs, 'newest');
    expect(jobs).toEqual(original);
  });
});
