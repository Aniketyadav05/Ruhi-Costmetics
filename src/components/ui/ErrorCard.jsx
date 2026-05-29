import { WifiOff, AlertTriangle } from 'lucide-react';
import { Button } from './Button';

export function ErrorCard({ icon: Icon = AlertTriangle, title = 'Error', message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-sm">
      <div className="w-12 h-12 bg-[var(--color-danger)]/10 text-[var(--color-danger)] rounded-full flex items-center justify-center mb-4">
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-semibold text-[var(--color-text)] mb-1">{title}</h3>
      <p className="text-[var(--color-text-sec)] mb-6 max-w-sm">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="ghost" className="border-[var(--color-border-strong)]">
          Retry
        </Button>
      )}
    </div>
  );
}
