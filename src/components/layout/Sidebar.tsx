import { NavLink } from 'react-router-dom';
import { useAlerts } from '../../hooks/useAlerts';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: DashboardIcon },
  { to: '/jobs', label: 'Jobs', icon: JobsIcon },
  { to: '/alerts', label: 'Alerts', icon: AlertsIcon, showBadge: true },
  { to: '/saved', label: 'Saved jobs', icon: SavedIcon },
  { to: '/profile', label: 'Profile', icon: ProfileIcon },
];

interface SidebarProps {
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const alerts = useAlerts();
  const alertCount = new Set([
    ...alerts.newMatches.map((a) => a.job.id),
    ...alerts.highSkillOverlap.map((a) => a.job.id),
  ]).size;

  return (
    <div className="flex h-full flex-col bg-ink-950 text-white">
      <div className="flex items-center gap-2.5 px-5 pb-2 pt-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400 to-indigo-500 font-display text-sm font-bold">
          S
        </div>
        <div>
          <p className="font-display text-base font-semibold leading-tight">Sentinel</p>
          <p className="text-[0.7rem] leading-tight text-white/40">AI Jobs · India</p>
        </div>
      </div>

      <nav className="mt-6 flex-1 space-y-1 px-3" aria-label="Main navigation">
        {NAV_ITEMS.map(({ to, label, icon: Icon, showBadge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `focus-ring group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-white/55 hover:bg-white/5 hover:text-white/90'
              }`
            }
          >
            <span className="flex items-center gap-3">
              <Icon className="h-[1.1rem] w-[1.1rem]" />
              {label}
            </span>
            {showBadge && alertCount > 0 && (
              <span className="rounded-full bg-amber-400 px-1.5 py-0.5 text-[0.65rem] font-semibold text-ink-950">
                {alertCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mx-3 mb-5 rounded-xl bg-white/5 p-3.5">
        <p className="text-xs font-medium text-white/70">Data freshness</p>
        <p className="mt-1 text-[0.7rem] text-white/40">
          Verified sources are checked against the original posting before being marked verified.
        </p>
      </div>
    </div>
  );
}

function DashboardIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M3 13.5h6.5V21H3v-7.5zM14.5 3H21v6.5h-6.5V3zM3 3h6.5v6.5H3V3zM14.5 13.5H21V21h-6.5v-7.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function JobsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M4 8.5A2 2 0 016 6.5h12a2 2 0 012 2V18a2 2 0 01-2 2H6a2 2 0 01-2-2V8.5zM9 6.5V5a2 2 0 012-2h2a2 2 0 012 2v1.5M4 12h16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function AlertsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 4a5 5 0 00-5 5v3.5L5 16h14l-2-3.5V9a5 5 0 00-5-5zM9.5 19a2.5 2.5 0 005 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function SavedIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M6 4.5h12V21l-6-3.75L6 21V4.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function ProfileIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20a7.5 7.5 0 0115 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
