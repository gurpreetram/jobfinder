import { describe, it, expect } from 'vitest';
import {
  formatLakhs,
  formatSalaryRange,
  lakhsToInr,
  isSalaryInRange,
  parseSalary,
} from '../utils/salary';

describe('formatLakhs', () => {
  it('formats whole lakh amounts without decimals', () => {
    expect(formatLakhs(2800000)).toBe('₹28L');
  });

  it('formats fractional lakh amounts with one decimal', () => {
    expect(formatLakhs(2850000)).toBe('₹28.5L');
  });
});

describe('formatSalaryRange', () => {
  it('formats a min-max range', () => {
    expect(formatSalaryRange(2800000, 4200000)).toBe('₹28L – ₹42L');
  });

  it('collapses to a single figure when min equals max', () => {
    expect(formatSalaryRange(2500000, 2500000)).toBe('₹25L');
  });
});

describe('lakhsToInr', () => {
  it('converts lakhs to raw annual INR', () => {
    expect(lakhsToInr(28)).toBe(2800000);
  });

  it('rounds fractional lakh input', () => {
    expect(lakhsToInr(28.5)).toBe(2850000);
  });
});

describe('isSalaryInRange', () => {
  it('matches when the job band fully contains the filter range', () => {
    expect(isSalaryInRange(2000000, 4000000, 2500000, 3500000)).toBe(true);
  });

  it('matches on partial overlap at the upper filter bound', () => {
    expect(isSalaryInRange(2000000, 3000000, 2500000, null)).toBe(true);
  });

  it('rejects when the job band is entirely below the filter minimum', () => {
    expect(isSalaryInRange(1000000, 2000000, 2500000, null)).toBe(false);
  });

  it('rejects when the job band is entirely above the filter maximum', () => {
    expect(isSalaryInRange(5000000, 6000000, null, 4000000)).toBe(false);
  });

  it('matches everything when both bounds are null', () => {
    expect(isSalaryInRange(1000000, 9000000, null, null)).toBe(true);
  });
});

describe('parseSalary', () => {
  it('parses a lakh-suffixed string', () => {
    expect(parseSalary('28L')).toBe(2800000);
    expect(parseSalary('₹28L')).toBe(2800000);
  });

  it('parses a crore-suffixed string', () => {
    expect(parseSalary('1.2Cr')).toBe(12000000);
  });

  it('parses a plain number with commas', () => {
    expect(parseSalary('28,00,000')).toBe(2800000);
  });

  it('returns null for unparseable input', () => {
    expect(parseSalary('not a salary')).toBeNull();
    expect(parseSalary('')).toBeNull();
  });
});
