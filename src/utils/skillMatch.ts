import type { MatchTier, SkillMatchResult } from '../types';

/**
 * Normalizes a skill string for case/whitespace-insensitive comparison.
 * "pytorch", "PyTorch", " PyTorch " should all match the same skill.
 */
function normalizeSkill(skill: string): string {
  return skill.trim().toLowerCase();
}

/**
 * Classifies a 0-100 match score into the product's three-tier system.
 * strong: 70%+, partial: 40-69%, low: below 40%.
 */
export function classifyMatchTier(score: number): MatchTier {
  if (score >= 70) return 'strong';
  if (score >= 40) return 'partial';
  return 'low';
}

/**
 * Compares a user's skill set against a job's required skills.
 *
 * Returns matched skills, missing skills, a 0-100 score, and a tier.
 * An empty requiredSkills list is treated as a full (100%) match, since
 * there is nothing to be missing — this avoids a divide-by-zero and
 * matches the intuitive "no requirements, no gap" reading.
 */
export function calculateSkillMatch(
  userSkills: string[],
  requiredSkills: string[]
): SkillMatchResult {
  if (requiredSkills.length === 0) {
    return { matchedSkills: [], missingSkills: [], matchScore: 100, matchTier: 'strong' };
  }

  const normalizedUserSkills = new Set(userSkills.map(normalizeSkill));

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const required of requiredSkills) {
    if (normalizedUserSkills.has(normalizeSkill(required))) {
      matchedSkills.push(required);
    } else {
      missingSkills.push(required);
    }
  }

  const matchScore = Math.round((matchedSkills.length / requiredSkills.length) * 100);
  const matchTier = classifyMatchTier(matchScore);

  return { matchedSkills, missingSkills, matchScore, matchTier };
}
