import React, { useEffect, useState } from 'react';

const HARI_MY = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
const BULAN_MY = [
  'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
  'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember',
];

interface TerraDigitalClockProps {
  compact?: boolean;
  displayYear?: number;
}

export const TerraDigitalClock: React.FC<TerraDigitalClockProps> = ({
  compact = false,
  displayYear = 2027,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  const dashOffset = 100 - (now.getSeconds() / 60) * 100;
  const dateLabel = `${HARI_MY[now.getDay()]}, ${now.getDate()} ${BULAN_MY[now.getMonth()]} ${displayYear}`;

  if (compact) {
    return (
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border"
        style={{
          backgroundColor: 'var(--terra-surface)',
          borderColor: 'var(--terra-border)',
          color: 'var(--terra-text)',
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--terra-primary)' }}
        />
        <span className="terra-digital-font font-bold">
          {hh}:{mm}<span className="opacity-55">:{ss}</span>
        </span>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl px-4 py-3.5 border min-w-[225px]"
      style={{
        backgroundColor: 'var(--terra-surface-2)',
        borderColor: 'var(--terra-border)',
      }}
    >
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <span
          className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase flex items-center gap-1.5"
          style={{ color: 'var(--terra-muted)' }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: 'var(--terra-primary)' }}
          />
          MYT • UTC+8
        </span>
        <svg className="w-4 h-4 -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="15.5"
            fill="none"
            stroke="var(--terra-border-strong)"
            strokeWidth="3"
          />
          <circle
            cx="18"
            cy="18"
            r="15.5"
            fill="none"
            stroke="var(--terra-primary)"
            strokeWidth="3"
            strokeDasharray="100"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex items-baseline gap-1" style={{ color: 'var(--terra-text)' }}>
        <span className="terra-digital-font text-3xl leading-none font-bold tracking-tight">
          {hh}
          <span className="opacity-45 mx-0.5">:</span>
          {mm}
        </span>
        <span
          className="terra-digital-font text-sm font-bold ml-0.5"
          style={{ color: 'var(--terra-primary)' }}
        >
          :{ss}
        </span>
      </div>

      <p className="text-[11px] font-medium mt-1.5" style={{ color: 'var(--terra-muted)' }}>
        {dateLabel}
      </p>
    </div>
  );
};
