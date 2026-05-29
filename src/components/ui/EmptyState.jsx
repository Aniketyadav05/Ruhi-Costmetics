import { Package } from 'lucide-react';

export default function EmptyState({ icon: Icon = Package, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
      <div className="w-12 h-12 rounded-full bg-[var(--color-surface-secondary)] flex items-center justify-center mb-3 text-[var(--color-text-tertiary)]">
        <Icon size={24} />
      </div>
      <p className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</p>
      {description && <p className="text-xs text-[var(--color-text-secondary)] mt-1 max-w-[240px]">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
