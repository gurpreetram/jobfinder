import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFiltersStore } from '../store/filtersStore';
import { createDefaultFilters } from '../utils/filterJobs';
import { filtersToSearchParams, searchParamsToFilters } from '../utils/urlParams';

/**
 * Keeps the filters store and the URL query string in sync in both
 * directions: on mount, URL params hydrate the store (so a shared link
 * reproduces the same filtered view); after that, store changes are
 * written back to the URL so the current view stays shareable/bookmarkable.
 */
export function useFiltersUrlSync() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useFiltersStore((s) => s.filters);
  const replaceFilters = useFiltersStore((s) => s.replaceFilters);
  const hasHydrated = useRef(false);

  useEffect(() => {
    if (hasHydrated.current) return;
    hasHydrated.current = true;
    if (searchParams.toString()) {
      replaceFilters(searchParamsToFilters(searchParams, createDefaultFilters()));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hasHydrated.current) return;
    const next = filtersToSearchParams(filters);
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);
}
