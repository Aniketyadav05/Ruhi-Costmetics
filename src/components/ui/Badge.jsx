export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-[var(--color-bg-sec)] text-[var(--color-text-sec)]',
    success: 'bg-[#F0FBF6] dark:bg-[var(--color-success)]/15 text-[var(--color-success)]',
    warning: 'bg-[#FFF8EC] dark:bg-[var(--color-warning)]/15 text-[var(--color-warning)]',
    danger:  'bg-[#FFF1F1] dark:bg-[var(--color-danger)]/15 text-[var(--color-danger)]',
    primary: 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
  };

  return (
    <span className={`inline-flex items-center px-[10px] py-[3px] rounded-[var(--radius-full)] text-[var(--text-xs)] font-medium transition-colors ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
