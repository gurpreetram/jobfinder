import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProfile } from '../types';

interface ProfileState {
  profile: UserProfile;
  updateProfile: (partial: Partial<UserProfile>) => void;
}

const defaultProfile: UserProfile = {
  targetRole: 'Machine Learning Engineer',
  targetSalary: 2500000,
  skills: ['Python', 'SQL', 'Machine Learning'],
  yearsOfExperience: 2,
  preferredLocations: ['Bengaluru'],
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      updateProfile: (partial) =>
        set((state) => ({ profile: { ...state.profile, ...partial } })),
    }),
    { name: 'ai-jobs-india:profile' }
  )
);
