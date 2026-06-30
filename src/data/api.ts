import type { Job } from '../types';
import { mockJobs } from './mockJobs';

// Mock API layer. Every function here returns a Promise and shapes its
// response the way a real REST/GraphQL client would, so swapping this
// module for `fetch('/api/jobs')` later requires no changes in callers —
// only this file needs to change.

const SIMULATED_LATENCY_MS = 450;
// Flip to a small probability (e.g. 0.05) to exercise error states during development.
const SIMULATED_FAILURE_RATE = 0;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function fetchJobs(): Promise<Job[]> {
  await delay(SIMULATED_LATENCY_MS);
  if (Math.random() < SIMULATED_FAILURE_RATE) {
    throw new ApiError('Could not reach the jobs service. Check your connection and try again.');
  }
  return mockJobs;
}

export async function fetchJobById(id: string): Promise<Job | null> {
  await delay(SIMULATED_LATENCY_MS / 2);
  const job = mockJobs.find((j) => j.id === id);
  return job ?? null;
}
