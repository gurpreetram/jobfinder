import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { JobDetailPage } from '../pages/JobDetailPage';
import { useProfileStore } from '../store/profileStore';
import { mockJobs } from '../data/mockJobs';

function renderJobDetail(jobId: string) {
  return render(
    <MemoryRouter initialEntries={[`/jobs/${jobId}`]}>
      <Routes>
        <Route path="/jobs/:id" element={<JobDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('JobDetailPage', () => {
  beforeEach(() => {
    useProfileStore.setState({
      profile: {
        targetRole: 'ML Engineer',
        targetSalary: 2500000,
        skills: ['Python', 'PyTorch', 'MLOps'],
        yearsOfExperience: 4,
        preferredLocations: ['Bengaluru'],
      },
    });
  });

  it('renders job title, company, and description once loaded', async () => {
    const job = mockJobs[0];
    renderJobDetail(job.id);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: job.title })).toBeInTheDocument();
    });
    expect(screen.getByText(`${job.company} · ${job.location}`)).toBeInTheDocument();
    expect(screen.getByText(job.description)).toBeInTheDocument();
  });

  it('shows matched and missing skills based on profile', async () => {
    const job = mockJobs[0]; // requires Python, PyTorch, MLOps, AWS, SQL, Docker
    renderJobDetail(job.id);

    await waitFor(() => {
      expect(screen.getByText('Matched skills')).toBeInTheDocument();
    });
    expect(screen.getByText('Missing skills')).toBeInTheDocument();
    expect(screen.getByText('AWS')).toBeInTheDocument();
  });

  it('renders an apply link and source link', async () => {
    const job = mockJobs[0];
    renderJobDetail(job.id);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /apply now/i })).toHaveAttribute('href', job.applyUrl);
    });
    expect(screen.getByRole('link', { name: /view original source/i })).toHaveAttribute(
      'href',
      job.sourceUrl
    );
  });

  it('renders a not-found state for an unknown job id', async () => {
    renderJobDetail('does-not-exist');
    await waitFor(() => {
      expect(screen.getByText('Job not found')).toBeInTheDocument();
    });
  });
});
