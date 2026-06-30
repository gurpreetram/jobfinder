import { create } from 'zustand';
import type { FetchStatus, Job } from '../types';
import { fetchJobs } from '../data/api';

interface JobsState {
  jobs: Job[];
  status: FetchStatus;
  error: string | null;
  loadJobs: () => Promise<void>;
}

export const useJobsStore = create<JobsState>((set) => ({
  jobs: [],
  status: 'idle',
  error: null,
  loadJobs: async () => {
    set({ status: 'loading', error: null });
    try {
      const jobs = await fetchJobs();
      set({ jobs, status: 'success' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong loading jobs.';
      set({ status: 'error', error: message });
    }
  },
}));
