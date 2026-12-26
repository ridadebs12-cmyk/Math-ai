import type { AppTab, DarijaScript } from '../types/math';
import { UI_COPY } from '../data/curriculum';

interface HeaderProps {
  activeTab: AppTab;
  script: DarijaScript;
  onSelectTab: (tab: AppTab) => void;
  onNewQuestion: () => void;
}

export function Header({ activeTab, script, onSelectTab, onNewQuestion }: HeaderProps) {
  const t = UI_COPY[script];

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'ask', label: t.navAsk },
    { id: 'examples', label: t.navExamples },
    { id: 'history', label: t.navHistory },
    { id: 'how', label: t.navHow },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('ask')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-[#0284C7] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 rounded"
        >
          MathDarija
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Navigation principale"
          dir={script === 'arabic' ? 'rtl' : 'ltr'}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 rounded ${
                  isActive
                    ? 'text-slate-900'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#0284C7]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onNewQuestion}
            className="rounded-lg bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 min-h-[40px]"
          >
            {t.newQuestion}
          </button>
        </div>
      </div>

      {/* Compact mobile tab strip (only below md, well within 15% sticky height cap) */}
      <nav
        className="flex md:hidden items-center justify-around border-t border-slate-100 bg-white px-2"
        aria-label="Mobile navigation"
        dir={script === 'arabic' ? 'rtl' : 'ltr'}
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex-1 py-2.5 text-center text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? 'text-[#0284C7]' : 'text-slate-500'
              }`}
            >
              {item.label}
              {isActive && (
                <span
                  className="absolute inset-x-4 bottom-0 h-0.5 bg-[#0284C7]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
