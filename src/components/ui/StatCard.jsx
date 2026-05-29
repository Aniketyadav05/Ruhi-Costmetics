import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export function StatCard({ title, value, icon: Icon, trend, trendLabel, className = '' }) {
  // Try to parse prefix from value (e.g., '₹' or '$')
  let prefix = '';
  let rawValue = value;
  
  if (typeof value === 'string') {
    const match = value.match(/^([^0-9]+)/);
    if (match) {
      prefix = match[1];
      rawValue = value.replace(/^[^0-9]+/, '');
    }
  }

  return (
    <div className={`group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-xl)] shadow-sm hover:shadow-[var(--shadow-raised)] p-5 flex flex-col transition-all duration-300 hover:border-[var(--color-border-strong)] ${className}`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-wider">
          {title}
        </h3>
        {Icon && (
          <div className="text-[var(--color-primary)] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
            <Icon size={20} />
          </div>
        )}
      </div>
      
      <div className="mt-1 flex items-baseline gap-3">
        <span className="text-[28px] font-semibold text-[var(--color-text)] tracking-tight">
          <AnimatedCounter prefix={prefix} value={rawValue} />
        </span>
      </div>

      {trend !== undefined && (
        <div className="mt-3 flex items-center gap-1.5 text-[12px]">
          {trend > 0 ? (
            <span className="flex items-center text-[var(--color-success)] font-medium">
              <TrendingUp size={14} className="mr-1" />
              +{trend}%
            </span>
          ) : trend < 0 ? (
            <span className="flex items-center text-[var(--color-danger)] font-medium">
              <TrendingDown size={14} className="mr-1" />
              {trend}%
            </span>
          ) : (
            <span className="flex items-center text-[var(--color-text-muted)] font-medium">
              <Minus size={14} className="mr-1" />
              0%
            </span>
          )}
          {trendLabel && <span className="text-[var(--color-text-muted)]">{trendLabel}</span>}
        </div>
      )}
    </div>
  );
}
