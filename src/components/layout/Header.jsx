import { RefreshCw, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { Tooltip } from '../ui/Tooltip';

export default function Header({ title, showGreeting = false, maxWidth = 'max-w-7xl mx-auto' }) {
  const { shopName } = useAuth();
  const { refresh, isInitializing } = useData();
  const { theme, toggleTheme } = useTheme();

  // Dashboard specific header (Greeting & Date & Theme)
  if (showGreeting) {
    const dateStr = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    
    return (
      <header className="sticky top-0 z-40 w-full bg-[var(--color-surface)] border-b border-[var(--color-border)] h-[64px] sm:h-[72px] flex items-center justify-center transition-colors">
        <div className={`w-full h-full flex items-center justify-between px-4 sm:px-[var(--space-6)] ${maxWidth}`}>
          <div className="flex flex-col justify-center">
            <h1 className="text-[18px] sm:text-[20px] font-bold text-[var(--color-text)] tracking-tight leading-none">
              Good morning, {shopName}
            </h1>
            <span className="text-[12px] sm:text-[13px] font-medium text-[var(--color-text-muted)] mt-1">{dateStr}</span>
          </div>
          <div className="flex items-center gap-3">
            <Tooltip content={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'} position="left">
              <button
                onClick={toggleTheme}
                className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[var(--color-text-sec)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)] transition-all duration-200 active:scale-[0.95] outline-none shadow-sm border border-[var(--color-border)]/50 bg-[var(--color-bg-sec)]"
              >
                {theme === 'dark' ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
              </button>
            </Tooltip>
          </div>
        </div>
      </header>
    );
  }

  // Standard Page Header
  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--color-surface)] border-b border-[var(--color-border)] h-[64px] sm:h-[72px] flex items-center justify-center transition-colors">
      <div className={`w-full h-full flex items-center justify-between px-4 sm:px-[var(--space-6)] ${maxWidth}`}>
        <div className="flex items-center gap-3">
          <h1 className="text-[18px] sm:text-[20px] font-bold text-[var(--color-text)] tracking-tight whitespace-nowrap truncate">
            {title}
          </h1>
        </div>
        <Tooltip content="Sync Data" position="left">
          <button
            onClick={() => refresh()}
            disabled={isInitializing}
            className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-[var(--color-text-sec)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)] transition-all duration-200 active:scale-[0.95] outline-none shadow-sm border border-[var(--color-border)]/50 bg-[var(--color-bg-sec)] ${isInitializing ? 'animate-spin text-[var(--color-primary)]' : ''}`}
          >
            <RefreshCw size={18} strokeWidth={2} />
          </button>
        </Tooltip>
      </div>
    </header>
  );
}
