export function Spinner({ size = 'md', className = '' }) {
  const s = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-8 w-8' : 'h-5 w-5';
  return (
    <svg className={`animate-spin ${s} text-[var(--c-accent)] ${className}`} viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center h-[60vh]">
      <Spinner size="lg" />
    </div>
  );
}

export function SkeletonLine({ w = 'w-full' }) {
  return <div className={`h-3 bg-[var(--c-surface-sunken)] rounded ${w} skeleton`} />;
}

export function SkeletonCard() {
  return (
    <div className="bg-[var(--c-surface)] rounded-[var(--r-lg)] border border-[var(--c-border-subtle)] p-3 space-y-2">
      <SkeletonLine w="w-3/4" />
      <SkeletonLine w="w-1/2" />
    </div>
  );
}
