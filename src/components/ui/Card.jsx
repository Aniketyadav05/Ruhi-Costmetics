export function Card({ children, className = '', onClick, padding = 'p-[20px] sm:px-[24px]' }) {
  return (
    <div 
      onClick={onClick}
      className={`bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-base)] ${padding} ${onClick ? 'cursor-pointer hover:bg-[var(--color-hover)] transition-colors' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
