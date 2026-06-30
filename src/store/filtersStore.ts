import { create } from 'zustand';
import type { JobFilters } from '../types';
import { createDefaultFilters } from '../utils/filterJobs';

interface FiltersState {
  filters: JobFilters;
  setFilters: (partial: Partial<JobFilters>) => void;
  resetFilters: () => void;
  replaceFilters: (filters: JobFilters) => void;
}

export const useFiltersStore = create<FiltersState>((set) => ({
  filters: createDefaultFilters(),
  setFilters: (partial) => set((state) => ({ filters: { ...state.filters, ...partial } })),
  resetFilters: () => set({ filters: createDefaultFilters() }),
  replaceFilters: (filters) => set({ filters }),
}));
