export default function StockDot({ qty, minAlert = 5, className = '' }) {
  const q = Number(qty);
  const min = Number(minAlert);
  let color = 'bg-[var(--c-success)]';
  
  if (q <= 0) color = 'bg-[var(--c-danger)]';
  else if (q <= min) color = 'bg-[var(--c-warning)]';

  return (
    <div
      className={`w-2 h-2 rounded-full shrink-0 shadow-[0_0_0_2px_var(--c-surface)] ${color} ${className}`}
      title={q <= 0 ? 'Out of stock' : q <= min ? 'Low stock' : 'In stock'}
    />
  );
}
