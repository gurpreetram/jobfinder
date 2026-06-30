import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterPanel } from '../components/filters/FilterPanel';
import { useFiltersStore } from '../store/filtersStore';

describe('FilterPanel', () => {
  beforeEach(() => {
    useFiltersStore.getState().resetFilters();
  });

  it('renders the search input and key filter groups', () => {
    render(<FilterPanel />);
    expect(screen.getByRole('searchbox', { name: /search jobs/i })).toBeInTheDocument();
    expect(screen.getByText('Company tier')).toBeInTheDocument();
    expect(screen.getByText('Location')).toBeInTheDocument();
    expect(screen.getByText('Experience level')).toBeInTheDocument();
  });

  it('updates the search filter in the store when typing', async () => {
    const user = userEvent.setup();
    render(<FilterPanel />);
    const search = screen.getByRole('searchbox', { name: /search jobs/i });
    await user.type(search, 'Razorpay');
    expect(useFiltersStore.getState().filters.search).toBe('Razorpay');
  });

  it('toggles a company tier chip on click', async () => {
    const user = userEvent.setup();
    render(<FilterPanel />);
    const startupChip = screen.getByRole('button', { name: 'Startup' });
    await user.click(startupChip);
    expect(useFiltersStore.getState().filters.tiers).toContain('Startup');
    await user.click(startupChip);
    expect(useFiltersStore.getState().filters.tiers).not.toContain('Startup');
  });

  it('toggles verified-only checkbox', async () => {
    const user = userEvent.setup();
    render(<FilterPanel />);
    const checkbox = screen.getByRole('checkbox', { name: /verified sources only/i });
    await user.click(checkbox);
    expect(useFiltersStore.getState().filters.verifiedOnly).toBe(true);
  });

  it('shows a "Clear all" action only when filters are active', async () => {
    const user = userEvent.setup();
    render(<FilterPanel />);
    expect(screen.queryByText('Clear all')).not.toBeInTheDocument();

    const search = screen.getByRole('searchbox', { name: /search jobs/i });
    await user.type(search, 'test');
    expect(screen.getByText('Clear all')).toBeInTheDocument();
  });

  it('resets filters when "Clear all" is clicked', async () => {
    const user = userEvent.setup();
    render(<FilterPanel />);
    const search = screen.getByRole('searchbox', { name: /search jobs/i });
    await user.type(search, 'test');
    await user.click(screen.getByText('Clear all'));
    expect(useFiltersStore.getState().filters.search).toBe('');
  });
});
