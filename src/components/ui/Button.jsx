import { Loader2 } from 'lucide-react';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  isLoading = false,
  disabled = false,
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-sans font-medium rounded-[var(--radius-md)] transition-all duration-200 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-primary)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:shadow-none';
  
  const sizes = {
    sm: 'h-[36px] px-[16px] text-[13px]',
    md: 'h-[44px] px-[20px] text-[14px]',
    lg: 'h-[52px] px-[24px] text-[15px]',
  };

  const variants = {
    primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary)]/90 hover:shadow-md shadow-sm border border-transparent',
    secondary: 'bg-[var(--color-bg-sec)] text-[var(--color-text)] hover:bg-[var(--color-hover)] border border-[var(--color-border-strong)]',
    ghost: 'bg-transparent text-[var(--color-text-sec)] hover:bg-[var(--color-hover)] hover:text-[var(--color-text)]',
    danger: 'bg-[var(--color-danger)] text-white hover:bg-[var(--color-danger)]/90 hover:shadow-md shadow-sm border border-transparent',
  };

  return (
    <button 
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 size={18} className="mr-2 animate-spin text-current opacity-70" />}
      {children}
    </button>
  );
}
