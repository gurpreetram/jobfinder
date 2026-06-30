import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SavedJobEntry } from '../types';

interface SavedJobsState {
  savedJobs: SavedJobEntry[];
  isSaved: (jobId: string) => boolean;
  isApplied: (jobId: string) => boolean;
  toggleSave: (jobId: string) => void;
  setApplied: (jobId: string, applied: boolean) => void;
}

export const useSavedJobsStore = create<SavedJobsState>()(
  persist(
    (set, get) => ({
      savedJobs: [],
      isSaved: (jobId) => get().savedJobs.some((entry) => entry.jobId === jobId),
      isApplied: (jobId) =>
        get().savedJobs.some((entry) => entry.jobId === jobId && entry.applied),
      toggleSave: (jobId) => {
        const exists = get().savedJobs.some((entry) => entry.jobId === jobId);
        if (exists) {
          set((state) => ({
            savedJobs: state.savedJobs.filter((entry) => entry.jobId !== jobId),
          }));
        } else {
          set((state) => ({
            savedJobs: [
              ...state.savedJobs,
              { jobId, savedAt: new Date().toISOString(), applied: false },
            ],
          }));
        }
      },
      setApplied: (jobId, applied) => {
        set((state) => {
          const exists = state.savedJobs.some((entry) => entry.jobId === jobId);
          if (!exists) {
            return {
              savedJobs: [
                ...state.savedJobs,
                { jobId, savedAt: new Date().toISOString(), applied },
              ],
            };
          }
          return {
            savedJobs: state.savedJobs.map((entry) =>
              entry.jobId === jobId ? { ...entry, applied } : entry
            ),
          };
        });
      },
    }),
    { name: 'ai-jobs-india:saved-jobs' }
  )
);
