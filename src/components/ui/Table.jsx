export function Table({ children, className = '' }) {
  return (
    <div className={`w-full overflow-x-auto rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] ${className}`}>
      <table className="w-full text-left border-collapse min-w-[600px]">
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children }) {
  return (
    <thead className="bg-[var(--color-bg-sec)] border-b border-[var(--color-border)]">
      <tr>{children}</tr>
    </thead>
  );
}

export function TableHeader({ children, className = '' }) {
  return (
    <th className={`px-4 py-3 text-[13px] font-medium text-[var(--color-text-muted)] uppercase tracking-wider ${className}`}>
      {children}
    </th>
  );
}

export function TableBody({ children }) {
  return <tbody className="divide-y divide-[var(--color-divider)]">{children}</tbody>;
}

export function TableRow({ children, className = '', onClick }) {
  return (
    <tr 
      onClick={onClick}
      className={`h-[48px] transition-colors ${onClick ? 'cursor-pointer hover:bg-[var(--color-hover)]' : 'hover:bg-[var(--color-hover)]'} ${className}`}
    >
      {children}
    </tr>
  );
}

export function TableCell({ children, className = '' }) {
  return (
    <td className={`px-4 py-3 text-[var(--text-sm)] text-[var(--color-text-sec)] align-middle ${className}`}>
      {children}
    </td>
  );
}
