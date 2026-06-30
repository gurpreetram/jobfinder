import { describe, it, expect } from 'vitest';
import { calculateSkillMatch, classifyMatchTier } from '../utils/skillMatch';

describe('classifyMatchTier', () => {
  it('classifies 70 and above as strong', () => {
    expect(classifyMatchTier(70)).toBe('strong');
    expect(classifyMatchTier(100)).toBe('strong');
  });

  it('classifies 40-69 as partial', () => {
    expect(classifyMatchTier(40)).toBe('partial');
    expect(classifyMatchTier(69)).toBe('partial');
  });

  it('classifies below 40 as low', () => {
    expect(classifyMatchTier(39)).toBe('low');
    expect(classifyMatchTier(0)).toBe('low');
  });
});

describe('calculateSkillMatch', () => {
  it('returns a 100% strong match when required skills is empty', () => {
    const result = calculateSkillMatch(['Python'], []);
    expect(result.matchScore).toBe(100);
    expect(result.matchTier).toBe('strong');
    expect(result.missingSkills).toEqual([]);
  });

  it('computes matched and missing skills correctly', () => {
    const result = calculateSkillMatch(
      ['Python', 'SQL'],
      ['Python', 'SQL', 'PyTorch', 'AWS']
    );
    expect(result.matchedSkills).toEqual(['Python', 'SQL']);
    expect(result.missingSkills).toEqual(['PyTorch', 'AWS']);
    expect(result.matchScore).toBe(50);
    expect(result.matchTier).toBe('partial');
  });

  it('is case- and whitespace-insensitive', () => {
    const result = calculateSkillMatch([' python ', 'PYTORCH'], ['Python', 'PyTorch']);
    expect(result.matchedSkills).toEqual(['Python', 'PyTorch']);
    expect(result.matchScore).toBe(100);
  });

  it('returns a full miss when user has none of the required skills', () => {
    const result = calculateSkillMatch(['Excel'], ['Python', 'PyTorch']);
    expect(result.matchedSkills).toEqual([]);
    expect(result.missingSkills).toEqual(['Python', 'PyTorch']);
    expect(result.matchScore).toBe(0);
    expect(result.matchTier).toBe('low');
  });

  it('rounds the score to the nearest whole percent', () => {
    // 1 of 3 = 33.33...% -> rounds to 33
    const result = calculateSkillMatch(['Python'], ['Python', 'SQL', 'AWS']);
    expect(result.matchScore).toBe(33);
  });

  it('treats duplicate user skills as a single contribution', () => {
    const result = calculateSkillMatch(['Python', 'Python'], ['Python', 'SQL']);
    expect(result.matchedSkills).toEqual(['Python']);
    expect(result.matchScore).toBe(50);
  });
});
