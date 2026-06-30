import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { ToastContainer } from '../ui/Toast';

const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  '/': { title: 'Dashboard', subtitle: 'A snapshot of the AI job market in India, right now.' },
  '/jobs': { title: 'Jobs', subtitle: 'Search and filter every tracked listing.' },
  '/alerts': { title: 'Alerts', subtitle: 'Jobs worth your attention, grouped by why they matter.' },
  '/saved': { title: 'Saved jobs', subtitle: 'Roles you bookmarked, and what you have applied to.' },
  '/profile': { title: 'Profile', subtitle: 'Tune the inputs the matching engine uses.' },
};

export function AppShell() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();

  const meta =
    PAGE_META[location.pathname] ??
    (location.pathname.startsWith('/jobs/')
      ? { title: 'Job details', subtitle: 'Full listing, source, and skill-match breakdown.' }
      : { title: 'Sentinel', subtitle: '' });

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="fixed inset-y-0 left-0 w-64">
          <Sidebar />
        </div>
      </aside>

      {/* Mobile sidebar drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink-950/50"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 left-0 w-64">
            <Sidebar onNavigate={() => setMobileNavOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar title={meta.title} subtitle={meta.subtitle} onMenuClick={() => setMobileNavOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
