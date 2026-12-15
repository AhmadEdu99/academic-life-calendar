import React from 'react';
import { CalendarDays, Compass, MapPin, Plane, Sparkles } from 'lucide-react';
import { TerraDigitalClock } from './TerraDigitalClock';
import { TerraTelemetryBadge } from './TerraTelemetryBadge';
import { TerraThemeToggle } from './TerraThemeToggle';

interface TerraDashboardHeroProps {
  stateName?: string;
  groupLabel?: string;
  year?: number;
  darkMode: boolean;
  onToggleDark: () => void;
  onNavigate?: (tabId: string) => void;
}

export const TerraDashboardHero: React.FC<TerraDashboardHeroProps> = ({
  stateName = 'Malaysia',
  groupLabel,
  year = 2027,
  darkMode,
  onToggleDark,
  onNavigate,
}) => {
  return (
    <section
      className="relative overflow-hidden rounded-3xl p-5 sm:p-7 border shadow-lg terra-animate-in"
      style={{
        background: 'var(--terra-grad-hero)',
        borderColor: 'rgba(255, 252, 246, 0.18)',
        boxShadow: 'var(--terra-shadow-md)',
      }}
    >
      {/* Subtle Futuristic Grid & Orbital Lines Inside Hero */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,252,246,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,252,246,0.22) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <svg
        aria-hidden="true"
        className="absolute -right-12 -bottom-16 w-72 h-72 opacity-20 pointer-events-none"
        viewBox="0 0 280 280"
        fill="none"
      >
        <circle cx="140" cy="140" r="120" stroke="#FFFCF6" strokeWidth="0.9" strokeDasharray="4 6" />
        <circle cx="140" cy="140" r="82" stroke="#DF9B80" strokeWidth="0.9" />
        <circle cx="260" cy="140" r="4" fill="#FFFCF6" />
      </svg>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-3 max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <TerraTelemetryBadge label="LIVE OVERVIEW" pulse tone="light" />
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FFFCF6]/12 text-[#FFFCF6] border border-[#FFFCF6]/20">
              <MapPin className="w-3 h-3 text-[#DF9B80]" />
              <span>{stateName}</span>
              {groupLabel && <span className="opacity-75">• Kumpulan {groupLabel}</span>}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-mono text-[11px] font-bold bg-[#FFFCF6]/12 text-[#FFFCF6] border border-[#FFFCF6]/20 terra-tabular">
              SESI {year}
            </span>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FFFCF6]">
              Academic &amp; Life Calendar
            </h1>
            <p className="text-xs sm:text-sm text-[#FFFCF6]/85 mt-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#DF9B80] shrink-0" />
              <span className="italic tracking-wide">Where Time Meets Design.</span>
              <span className="opacity-70 hidden sm:inline">— TERRA Edition</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('calendar')}
                  className="px-3.5 py-2 rounded-full bg-[#FFFCF6] text-[#3B332C] hover:bg-[#E8DFCD] text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <CalendarDays className="w-3.5 h-3.5 text-[#B65148]" />
                  <span>Kalendar Utama</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('academic')}
                  className="px-3.5 py-2 rounded-full bg-[#FFFCF6]/14 hover:bg-[#FFFCF6]/22 text-[#FFFCF6] border border-[#FFFCF6]/24 text-xs font-semibold inline-flex items-center gap-1.5 backdrop-blur-sm cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-[#DF9B80]" />
                  <span>Takwim KPM</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('vacations')}
                  className="px-3.5 py-2 rounded-full bg-[#FFFCF6]/14 hover:bg-[#FFFCF6]/22 text-[#FFFCF6] border border-[#FFFCF6]/24 text-xs font-semibold inline-flex items-center gap-1.5 backdrop-blur-sm cursor-pointer"
                >
                  <Plane className="w-3.5 h-3.5 text-[#DF9B80]" />
                  <span>Percutian &amp; Bajet</span>
                </button>
              </>
            )}
            <TerraThemeToggle darkMode={darkMode} onToggle={onToggleDark} variant="hero" />
          </div>
        </div>

        <div className="shrink-0">
          <TerraDigitalClock displayYear={year} />
        </div>
      </div>
    </section>
  );
};
