interface TopBarProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
}

export function TopBar({ title, subtitle, onMenuClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-ink-700/8 bg-paper/90 px-4 py-4 backdrop-blur sm:px-8">
      <button
        type="button"
        onClick={onMenuClick}
        className="focus-ring -ml-1 flex h-9 w-9 items-center justify-center rounded-lg text-ink-700 hover:bg-ink-700/5 lg:hidden"
        aria-label="Open navigation menu"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M4 6h16M4 12h16M4 18h16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <div className="min-w-0 flex-1">
        <h1 className="truncate font-display text-xl font-semibold text-ink-900 sm:text-2xl">
          {title}
        </h1>
        {subtitle && <p className="mt-0.5 text-sm text-ink-700/60">{subtitle}</p>}
      </div>
    </header>
  );
}
