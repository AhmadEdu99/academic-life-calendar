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
  const secProgress = (now.getSeconds() / 60) * 100;
  const dashOffset = 100 - secProgress;
  const dateLabel = `${HARI_MY[now.getDay()]}, ${now.getDate()} ${BULAN_MY[now.getMonth()]} ${displayYear}`;

  if (compact) {
    return (
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border"
        style={{
          backgroundColor: 'var(--terra-surface-2)',
          borderColor: 'var(--terra-border)',
          color: 'var(--terra-text)',
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--terra-primary)' }}
        />
        <span className="terra-digital-font font-bold">
          {hh}:{mm}<span className="opacity-60">:{ss}</span>
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl px-4 py-3.5 border backdrop-blur-md min-w-[235px]"
      style={{
        backgroundColor: 'rgba(33, 31, 27, 0.24)',
        borderColor: 'rgba(255, 252, 246, 0.22)',
      }}
    >
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <span className="font-mono text-[10px] font-bold tracking-[0.15em] uppercase text-[#FFFCF6]/80 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DF9B80] animate-pulse" />
          CHRONO • MYT
        </span>
        {/* Analog-Inspired Orbital Seconds Ring */}
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-[#FFFCF6]/70">UTC+8</span>
          <svg className="w-4 h-4 -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="rgba(255,252,246,0.22)"
              strokeWidth="3"
            />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="#DF9B80"
              strokeWidth="3"
              strokeDasharray="100"
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="flex items-baseline gap-1 text-[#FFFCF6]">
        <span className="terra-digital-font text-3xl sm:text-[2.25rem] leading-none font-bold tracking-tight">
          {hh}
          <span className="opacity-70 mx-0.5">:</span>
          {mm}
        </span>
        <span className="terra-digital-font text-sm sm:text-base font-semibold text-[#DF9B80] ml-1">
          {ss}
        </span>
      </div>

      <p className="text-[11px] text-[#FFFCF6]/85 font-medium mt-1.5 tracking-wide">
        {dateLabel}
      </p>
    </div>
  );
};
