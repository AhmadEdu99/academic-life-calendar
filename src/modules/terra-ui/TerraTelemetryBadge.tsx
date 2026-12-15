import React from 'react';

interface TerraTelemetryBadgeProps {
  label: string;
  pulse?: boolean;
  tone?: 'primary' | 'accent' | 'success' | 'light';
}

export const TerraTelemetryBadge: React.FC<TerraTelemetryBadgeProps> = ({
  label,
  pulse = false,
  tone = 'primary',
}) => {
  const styles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--terra-primary-soft)',
      color: 'var(--terra-primary)',
      borderColor: 'var(--terra-border)',
    },
    accent: {
      backgroundColor: 'var(--terra-accent-soft)',
      color: 'var(--terra-accent)',
      borderColor: 'var(--terra-border)',
    },
    success: {
      backgroundColor: 'var(--terra-success-soft)',
      color: 'var(--terra-success)',
      borderColor: 'var(--terra-border)',
    },
    light: {
      backgroundColor: 'rgba(255, 252, 246, 0.14)',
      color: '#FFFCF6',
      borderColor: 'rgba(255, 252, 246, 0.28)',
    },
  };

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] font-bold tracking-[0.13em] uppercase border"
      style={styles[tone]}
    >
      <span
        className={'w-1.5 h-1.5 rounded-full ' + (pulse ? 'animate-pulse' : '')}
        style={{
          backgroundColor:
            tone === 'light'
              ? '#DF9B80'
              : tone === 'success'
              ? 'var(--terra-success)'
              : tone === 'accent'
              ? 'var(--terra-accent)'
              : 'var(--terra-primary)',
        }}
      />
      <span>{label}</span>
    </span>
  );
};
