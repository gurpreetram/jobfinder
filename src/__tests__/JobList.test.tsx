import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { JobList } from '../components/jobs/JobList';
import type { Job } from '../types';

const sampleJobs: Job[] = [
  {
    id: 'j1',
    title: 'Senior Machine Learning Engineer',
    company: 'Razorpay',
    location: 'Bengaluru',
    salaryMin: 2800000,
    salaryMax: 4200000,
    salaryText: '₹28L – ₹42L',
    tier: 'Mid-market',
    experienceRequired: 'Senior',
    experienceYearsMin: 5,
    requiredSkills: ['Python', 'PyTorch'],
    description: 'desc',
    verified: true,
    sourceName: 'Razorpay Careers',
    sourceUrl: 'https://example.com',
    applyUrl: 'https://example.com/apply',
    postedAt: '2026-06-22T09:00:00.000Z',
  },
  {
    id: 'j2',
    title: 'Data Scientist',
    company: 'Myntra',
    location: 'Bengaluru',
    salaryMin: 1800000,
    salaryMax: 2600000,
    salaryText: '₹18L – ₹26L',
    tier: 'Enterprise',
    experienceRequired: 'Mid',
    experienceYearsMin: 2,
    requiredSkills: ['SQL'],
    description: 'desc',
    verified: false,
    sourceName: 'Myntra Careers',
    sourceUrl: 'https://example.com',
    applyUrl: 'https://example.com/apply',
    postedAt: '2026-06-20T09:00:00.000Z',
  },
];

function renderWithRouter(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('JobList', () => {
  it('renders a card for every job', () => {
    renderWithRouter(<JobList jobs={sampleJobs} />);
    expect(screen.getByText('Senior Machine Learning Engineer')).toBeInTheDocument();
    expect(screen.getByText('Data Scientist')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('shows verified and unverified badges correctly', () => {
    renderWithRouter(<JobList jobs={sampleJobs} />);
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Unverified')).toBeInTheDocument();
  });

  it('renders an empty state with no jobs', () => {
    renderWithRouter(<JobList jobs={[]} />);
    expect(screen.getByText('No jobs match these filters')).toBeInTheDocument();
  });

  it('renders a clear-filters action in the empty state when provided', () => {
    renderWithRouter(<JobList jobs={[]} onClearFilters={() => {}} />);
    expect(screen.getByRole('button', { name: /clear all filters/i })).toBeInTheDocument();
  });
});
