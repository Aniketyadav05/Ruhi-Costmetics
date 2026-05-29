import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

export const Select = forwardRef(({ icon: Icon, error, className = '', children, ...props }, ref) => {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none">
          <Icon size={18} />
        </div>
      )}
      <select
        ref={ref}
        className={`w-full h-[40px] px-3 bg-[var(--color-input)] border ${error ? 'border-[var(--color-danger)]' : 'border-[var(--color-input-border)]'} rounded-[var(--radius-md)] text-[var(--color-text)] text-[var(--text-base)] outline-none transition-all focus:border-[var(--color-input-focus)] focus:ring-[3px] focus:ring-[var(--color-primary)]/15 appearance-none cursor-pointer ${Icon ? 'pl-9' : ''} pr-9 ${className}`}
        {...props}
      >
        {children}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none">
        <ChevronDown size={16} />
      </div>
      {error && <p className="mt-1.5 text-xs text-[var(--color-danger)] font-medium">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';
