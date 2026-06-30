import { useState } from 'react';
import { useProfileStore } from '../store/profileStore';
import { useToastStore } from '../store/toastStore';
import { ALL_LOCATIONS, ALL_SKILLS } from '../data/mockJobs';
import { ChipGroup } from '../components/ui/ChipGroup';
import { formatLakhs, lakhsToInr } from '../utils/salary';

export function ProfilePage() {
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);
  const showToast = useToastStore((s) => s.showToast);

  const [targetRole, setTargetRole] = useState(profile.targetRole);
  const [targetSalaryLakhs, setTargetSalaryLakhs] = useState(profile.targetSalary / 100_000);
  const [yearsOfExperience, setYearsOfExperience] = useState(profile.yearsOfExperience);
  const [skills, setSkills] = useState(profile.skills);
  const [preferredLocations, setPreferredLocations] = useState(profile.preferredLocations);
  const [customSkill, setCustomSkill] = useState('');

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({
      targetRole,
      targetSalary: lakhsToInr(targetSalaryLakhs),
      yearsOfExperience,
      skills,
      preferredLocations,
    });
    showToast('Profile saved. Matching results have been updated.', 'success');
  }

  function addCustomSkill() {
    const trimmed = customSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
    }
    setCustomSkill('');
  }

  return (
    <form onSubmit={handleSave} className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-xl2 bg-white p-6 shadow-card ring-1 ring-ink-700/5 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-ink-900">Target role &amp; comp</h2>
        <p className="mt-1 text-sm text-ink-700/60">
          Used to flag jobs paying above target and to power the dashboard's match count.
        </p>

        <div className="mt-5 space-y-5">
          <div>
            <label htmlFor="target-role" className="mb-1.5 block text-sm font-medium text-ink-900">
              Target role
            </label>
            <input
              id="target-role"
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="focus-ring w-full rounded-lg border border-ink-700/10 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="target-salary" className="text-sm font-medium text-ink-900">
                Target annual salary
              </label>
              <span className="text-sm tnum font-medium text-violet-700">
                {formatLakhs(lakhsToInr(targetSalaryLakhs))}
              </span>
            </div>
            <input
              id="target-salary"
              type="range"
              min={3}
              max={80}
              step={1}
              value={targetSalaryLakhs}
              onChange={(e) => setTargetSalaryLakhs(Number(e.target.value))}
              className="w-full accent-violet-600"
            />
          </div>

          <div>
            <label htmlFor="years-exp" className="mb-1.5 block text-sm font-medium text-ink-900">
              Years of experience
            </label>
            <input
              id="years-exp"
              type="number"
              min={0}
              max={30}
              value={yearsOfExperience}
              onChange={(e) => setYearsOfExperience(Number(e.target.value))}
              className="focus-ring w-28 rounded-lg border border-ink-700/10 px-3 py-2 text-sm tnum"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl2 bg-white p-6 shadow-card ring-1 ring-ink-700/5 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-ink-900">Skills</h2>
        <p className="mt-1 text-sm text-ink-700/60">
          The skill-gap engine compares this list against each job's required skills.
        </p>

        <div className="mt-4">
          <ChipGroup label="Common skills" options={ALL_SKILLS} selected={skills} onChange={setSkills} />
        </div>

        <div className="mt-4">
          <label htmlFor="custom-skill" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-700/50">
            Add another skill
          </label>
          <div className="flex gap-2">
            <input
              id="custom-skill"
              type="text"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomSkill();
                }
              }}
              placeholder="e.g. Rust"
              className="focus-ring flex-1 rounded-lg border border-ink-700/10 px-3 py-2 text-sm"
            />
            <button
              type="button"
              onClick={addCustomSkill}
              className="focus-ring rounded-lg bg-ink-700/5 px-4 py-2 text-sm font-medium text-ink-900 hover:bg-ink-700/10"
            >
              Add
            </button>
          </div>
        </div>

        {skills.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-700/50">
              Your current skills ({skills.length})
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => setSkills(skills.filter((s) => s !== skill))}
                    aria-label={`Remove ${skill}`}
                    className="focus-ring rounded text-violet-700/50 hover:text-violet-700"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="rounded-xl2 bg-white p-6 shadow-card ring-1 ring-ink-700/5 sm:p-8">
        <h2 className="font-display text-lg font-semibold text-ink-900">Preferred locations</h2>
        <p className="mt-1 text-sm text-ink-700/60">
          Used to highlight relevant alerts; does not restrict the dashboard's totals.
        </p>
        <div className="mt-4">
          <ChipGroup
            label="Locations"
            options={ALL_LOCATIONS}
            selected={preferredLocations}
            onChange={setPreferredLocations}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="focus-ring rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
        >
          Save profile
        </button>
      </div>
    </form>
  );
}
