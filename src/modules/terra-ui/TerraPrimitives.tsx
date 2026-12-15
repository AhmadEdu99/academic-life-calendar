import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface TerraCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  padded?: 'none' | 'sm' | 'md' | 'lg';
}

export const TerraCard: React.FC<TerraCardProps> = ({
  interactive = false,
  padded = 'md',
  className = '',
  children,
  ...rest
}) => {
  const padMap = { none: '', sm: 'p-3.5', md: 'p-4 sm:p-5', lg: 'p-5 sm:p-6' };
  return (
    <div
      className={`terra-card ${interactive ? 'terra-card-lift cursor-pointer' : ''} ${padMap[padded]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

interface TerraButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
}

export const TerraButton: React.FC<TerraButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const sizeCls = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs sm:text-sm';
  const variantCls =
    variant === 'primary'
      ? 'terra-btn-primary font-bold'
      : variant === 'danger'
      ? 'bg-[#B65148]/12 text-[#B65148] dark:text-[#DF9B80] border border-[#DF9B80]/50 hover:bg-[#B65148]/20 font-semibold'
      : variant === 'ghost'
      ? 'hover:bg-black/5 dark:hover:bg-white/5 font-semibold'
      : 'border font-semibold';

  const style: React.CSSProperties | undefined =
    variant === 'secondary'
      ? {
          backgroundColor: 'var(--terra-surface-2)',
          borderColor: 'var(--terra-border)',
          color: 'var(--terra-text)',
        }
      : undefined;

  return (
    <button
      type={rest.type ?? 'button'}
      style={style}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${sizeCls} ${variantCls} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

interface TerraSectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const TerraSectionHeader: React.FC<TerraSectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  action,
}) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
    <div className="space-y-1">
      {eyebrow && <span className="terra-telemetry">{eyebrow}</span>}
      <h2 className="text-lg sm:text-xl font-bold tracking-tight" style={{ color: 'var(--terra-text)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs sm:text-sm" style={{ color: 'var(--terra-muted)' }}>
          {subtitle}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

interface TerraEmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const TerraEmptyState: React.FC<TerraEmptyStateProps> = ({
  icon,
  title,
  description,
  action,
}) => (
  <TerraCard padded="lg" className="text-center flex flex-col items-center justify-center gap-2.5">
    {icon && (
      <div
        className="w-11 h-11 rounded-2xl flex items-center justify-center"
        style={{ backgroundColor: 'var(--terra-surface-2)', color: 'var(--terra-primary)' }}
      >
        {icon}
      </div>
    )}
    <h3 className="text-sm font-bold" style={{ color: 'var(--terra-text)' }}>
      {title}
    </h3>
    <p className="text-xs max-w-sm" style={{ color: 'var(--terra-muted)' }}>
      {description}
    </p>
    {action && <div className="pt-1">{action}</div>}
  </TerraCard>
);

interface TerraModalShellProps {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const TerraModalShell: React.FC<TerraModalShellProps> = ({
  open,
  title,
  subtitle,
  onClose,
  maxWidthClass = 'max-w-lg',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`terra-card terra-modal-in w-full ${maxWidthClass} max-h-[88vh] overflow-y-auto p-5 sm:p-6`}
      >
        <div
          className="flex items-start justify-between gap-3 pb-3.5 mb-4 border-b"
          style={{ borderColor: 'var(--terra-border)' }}
        >
          <div>
            <h3 className="text-base font-bold" style={{ color: 'var(--terra-text)' }}>
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs mt-0.5" style={{ color: 'var(--terra-muted)' }}>
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer shrink-0"
            style={{
              backgroundColor: 'var(--terra-surface-2)',
              borderColor: 'var(--terra-border)',
              color: 'var(--terra-muted)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
