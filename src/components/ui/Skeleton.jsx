export function Skeleton({ className = '', style }) {
  return (
    <div 
      className={`skeleton rounded-[var(--radius-md)] ${className}`}
      style={style}
    />
  );
}

export function ProductSkeleton() {
  return (
    <div className="p-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <Skeleton className="h-4 w-3/4 mb-3" />
      <Skeleton className="h-3 w-1/2 mb-4" />
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-[var(--color-divider)]">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-8 w-24 rounded-[var(--radius-full)]" />
      </div>
    </div>
  );
}
