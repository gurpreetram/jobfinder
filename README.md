# Sentinel — AI Jobs India

A real-time tracking dashboard for AI/ML jobs in India: salary-band filtering, company tiers, verified-source badges, and a skill-gap matching engine that compares your profile against each listing.

## Stack

- **React 18** + **TypeScript**, built with **Vite**
- **Tailwind CSS** for styling
- **React Router v6** for navigation, with filters synced to the URL
- **Zustand** for state (with `persist` middleware for profile + saved jobs in `localStorage`)
- **Vitest** + **React Testing Library** for tests

## Install

```bash
npm install
```

## Run (development)

```bash
npm run dev
```

Open the URL Vite prints (defaults to `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # serve the production build locally
```

## Run tests

```bash
npm test           # run once
npm run test:watch # watch mode
```

52 tests across 6 files: unit tests for the skill-match engine, salary parsing/formatting, and filter/sort logic, plus component tests for the filter panel, job list rendering, and job detail rendering.

## Type-check only

```bash
npm run lint
```

## Project structure

```
src/
  components/
    ui/        — Badges, SummaryCard, Toast, States (empty/loading/error), SearchInput, ChipGroup
    layout/    — AppShell, Sidebar, TopBar
    jobs/      — JobCard, JobList
    filters/   — FilterPanel
  pages/       — DashboardPage, JobsPage, JobDetailPage, AlertsPage, SavedJobsPage, ProfilePage
  store/       — jobsStore, filtersStore, profileStore, savedJobsStore, toastStore (Zustand)
  hooks/       — useFilteredJobs, useDashboardStats, useAlerts, useFiltersUrlSync
  utils/       — skillMatch.ts, salary.ts, filterJobs.ts, urlParams.ts, date.ts
  data/        — mockJobs.ts (25 realistic India AI job listings), api.ts (mock async API layer)
  types/       — all shared TypeScript types
  __tests__/   — unit + component tests
```

## Swapping in a real API

Everything funnels through `src/data/api.ts` — `fetchJobs()` and `fetchJobById()`. Replace the bodies of those two functions with real `fetch` calls (or your client of choice); every store, hook, and component already consumes them as async functions, so no other file needs to change.

## Notable design decisions

- **Skill match scoring**: `calculateSkillMatch` in `utils/skillMatch.ts` is a pure function — case/whitespace-insensitive comparison, returns matched/missing skills plus a 0–100 score classified as strong (70%+), partial (40–69%), or low (<40%).
- **Salary filtering uses range overlap, not containment** — a job paying ₹20L–₹35L still matches a "₹30L+" filter, which is the behavior a job-seeker expects, even though the job's range isn't fully inside the filter's range.
- **Filters sync to the URL** (`?q=&role=&minSalary=&tiers=…`) so a filtered view is shareable and survives a refresh.
- **Profile and saved jobs persist to `localStorage`** via Zustand's `persist` middleware; clearing browser storage resets them to defaults.
- **Mock API has artificial latency** (`SIMULATED_LATENCY_MS` in `data/api.ts`) so loading states are visible in dev, and a `SIMULATED_FAILURE_RATE` knob to exercise the error state on demand.
