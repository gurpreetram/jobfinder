import { useMemo } from 'react';
import { useJobsStore } from '../store/jobsStore';
import { useProfileStore } from '../store/profileStore';
import { calculateSkillMatch } from '../utils/skillMatch';
import type { Job } from '../types';

export interface JobAlert {
  job: Job;
  matchScore: number;
  missingSkills: string[];
}

export interface AlertGroups {
  newMatches: JobAlert[];
  highSkillOverlap: JobAlert[];
  aboveTargetSalary: JobAlert[];
  missingSkillsAlerts: JobAlert[];
}

const RECENT_DAYS = 7;

/**
 * Buckets jobs into the four alert categories the Alerts page surfaces.
 * A job can appear in more than one bucket — e.g. a recent posting that
 * also pays above target salary belongs in both.
 */
export function useAlerts(): AlertGroups {
  const jobs = useJobsStore((s) => s.jobs);
  const profile = useProfileStore((s) => s.profile);

  return useMemo(() => {
    const now = Date.now();
    const newMatches: JobAlert[] = [];
    const highSkillOverlap: JobAlert[] = [];
    const aboveTargetSalary: JobAlert[] = [];
    const missingSkillsAlerts: JobAlert[] = [];

    for (const job of jobs) {
      const { matchScore, missingSkills } = calculateSkillMatch(profile.skills, job.requiredSkills);
      const alert: JobAlert = { job, matchScore, missingSkills };

      const daysSincePosted = (now - new Date(job.postedAt).getTime()) / (1000 * 60 * 60 * 24);
      if (daysSincePosted <= RECENT_DAYS && matchScore >= 40) {
        newMatches.push(alert);
      }
      if (matchScore >= 70) {
        highSkillOverlap.push(alert);
      }
      if (job.salaryMax > profile.targetSalary) {
        aboveTargetSalary.push(alert);
      }
      if (missingSkills.length > 0 && matchScore >= 40) {
        missingSkillsAlerts.push(alert);
      }
    }

    const byScoreDesc = (a: JobAlert, b: JobAlert) => b.matchScore - a.matchScore;

    return {
      newMatches: newMatches.sort(byScoreDesc),
      highSkillOverlap: highSkillOverlap.sort(byScoreDesc),
      aboveTargetSalary: aboveTargetSalary.sort((a, b) => b.job.salaryMax - a.job.salaryMax),
      missingSkillsAlerts: missingSkillsAlerts.sort(byScoreDesc),
    };
  }, [jobs, profile]);
}
