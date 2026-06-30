/**
 * Salary helpers for India's lakh-denominated annual compensation.
 * Internal storage is always the raw annual INR number (e.g. 2800000);
 * these helpers only handle presentation and range comparisons.
 */

const LAKH = 100_000;

/** Formats an annual INR amount as a lakh-denominated string, e.g. 2800000 -> "₹28L". */
export function formatLakhs(amountInr: number): string {
  const lakhs = amountInr / LAKH;
  const rounded = Number.isInteger(lakhs) ? lakhs : Math.round(lakhs * 10) / 10;
  return `₹${rounded}L`;
}

/** Formats a min/max salary band as a single readable range, e.g. "₹28L – ₹42L". */
export function formatSalaryRange(salaryMin: number, salaryMax: number): string {
  if (salaryMin === salaryMax) return formatLakhs(salaryMin);
  return `${formatLakhs(salaryMin)} – ${formatLakhs(salaryMax)}`;
}

/** Converts a lakh figure (e.g. 28) into the raw annual INR number (2800000). */
export function lakhsToInr(lakhs: number): number {
  return Math.round(lakhs * LAKH);
}

/**
 * Returns true if a job's salary band overlaps the given [min, max] filter
 * range. A null bound means "no constraint" on that side. Overlap (not
 * strict containment) is used so a job spanning ₹20L-₹35L still matches a
 * filter of "₹30L+", which is the behavior a job-seeker actually expects.
 */
export function isSalaryInRange(
  jobSalaryMin: number,
  jobSalaryMax: number,
  filterMin: number | null,
  filterMax: number | null
): boolean {
  if (filterMin !== null && jobSalaryMax < filterMin) return false;
  if (filterMax !== null && jobSalaryMin > filterMax) return false;
  return true;
}

/**
 * Parses a free-text salary string like "28L" or "1,80,000" or "₹35L"
 * into a raw annual INR number. Returns null if the text cannot be
 * interpreted. Supports the Indian "L" (lakh) and "Cr" (crore) suffixes.
 */
export function parseSalary(input: string): number | null {
  const trimmed = input.trim().toLowerCase().replace(/[₹,\s]/g, '');
  if (trimmed === '') return null;

  const croreMatch = trimmed.match(/^([\d.]+)cr$/);
  if (croreMatch) {
    const value = parseFloat(croreMatch[1]);
    return Number.isNaN(value) ? null : Math.round(value * LAKH * 100);
  }

  const lakhMatch = trimmed.match(/^([\d.]+)l$/);
  if (lakhMatch) {
    const value = parseFloat(lakhMatch[1]);
    return Number.isNaN(value) ? null : Math.round(value * LAKH);
  }

  const plain = parseFloat(trimmed);
  return Number.isNaN(plain) ? null : Math.round(plain);
}
