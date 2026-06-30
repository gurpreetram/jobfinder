// Core domain types for the AI Jobs India tracker.
// Keep these as the single source of truth — components, store, and
// utils all import from here so the mock data layer can be swapped
// for a real API without touching consumer code.

export type CompanyTier = 'Enterprise' | 'Mid-market' | 'Startup' | 'Recruiter';

export type ExperienceLevel = 'Intern' | 'Entry' | 'Mid' | 'Senior' | 'Lead' | 'Principal';

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string; // initials fallback used if absent
  location: string;
  salaryMin: number; // annual, INR
  salaryMax: number; // annual, INR
  salaryText: string; // human label, e.g. "₹18L – ₹28L"
  tier: CompanyTier;
  experienceRequired: ExperienceLevel;
  experienceYearsMin: number;
  requiredSkills: string[];
  description: string;
  verified: boolean;
  sourceName: string;
  sourceUrl: string;
  applyUrl: string;
  postedAt: string; // ISO date string
}

export type MatchTier = 'strong' | 'partial' | 'low';

export interface SkillMatchResult {
  matchedSkills: string[];
  missingSkills: string[];
  matchScore: number; // 0-100
  matchTier: MatchTier;
}

export type SortOption = 'newest' | 'salary-desc' | 'skill-match';

export interface JobFilters {
  search: string;
  salaryMin: number | null;
  salaryMax: number | null;
  tiers: CompanyTier[];
  locations: string[];
  experienceLevels: ExperienceLevel[];
  roleTitle: string;
  verifiedOnly: boolean;
  sortBy: SortOption;
}

export interface UserProfile {
  targetRole: string;
  targetSalary: number; // annual, INR
  skills: string[];
  yearsOfExperience: number;
  preferredLocations: string[];
}

export interface SavedJobEntry {
  jobId: string;
  savedAt: string;
  applied: boolean;
}

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  variant: ToastVariant;
}

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';
