import { forwardRef, useState } from 'react';

export const Input = forwardRef(({ icon: Icon, trailingIcon: TrailingIcon, label, error, className = '', containerClass = '', ...props }, ref) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`w-full ${containerClass}`}>
      {label && (
        <label className="block text-[13px] font-medium text-[var(--color-text-sec)] mb-1.5 transition-colors duration-200 group-focus-within:text-[var(--color-primary)]">
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-200 ${isFocused ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`}>
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          onFocus={(e) => {
            setIsFocused(true);
            if (props.onFocus) props.onFocus(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            if (props.onBlur) props.onBlur(e);
          }}
          className={`w-full h-[44px] px-3 bg-[var(--color-input)] border ${error ? 'border-[var(--color-danger)]' : 'border-[var(--color-input-border)]'} rounded-[var(--radius-md)] text-[var(--color-text)] text-[14px] placeholder:text-[var(--color-text-muted)] outline-none transition-all duration-200 hover:border-[var(--color-border-strong)] focus:border-[var(--color-primary)] focus:bg-[var(--color-surface)] focus:ring-[4px] focus:ring-[var(--color-primary)]/10 shadow-sm ${Icon ? 'pl-10' : ''} ${TrailingIcon ? 'pr-10' : ''} ${className}`}
          {...props}
        />
        {TrailingIcon && (
          <div className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-200 ${isFocused ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`}>
            <TrailingIcon size={18} />
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-[12px] text-[var(--color-danger)] font-medium animate-in fade-in slide-in-from-top-1 duration-200">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
