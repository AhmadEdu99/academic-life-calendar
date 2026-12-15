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
      className="relative overflow-hidden rounded-3xl p-5 sm:p-6 border terra-animate-in"
      style={{
        backgroundColor: 'var(--terra-surface)',
        borderColor: 'var(--terra-border)',
        boxShadow: 'var(--terra-shadow-sm)',
      }}
    >
      {/* Jalur aksen TERRA nipis di bahagian atas kad */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'var(--terra-grad-primary)' }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <TerraTelemetryBadge label="LIVE OVERVIEW" pulse tone="primary" />
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border"
              style={{
                backgroundColor: 'var(--terra-surface-2)',
                borderColor: 'var(--terra-border)',
                color: 'var(--terra-text)',
              }}
            >
              <MapPin className="w-3 h-3" style={{ color: 'var(--terra-primary)' }} />
              <span>{stateName}</span>
              {groupLabel && (
                <span style={{ color: 'var(--terra-muted)' }}>• Kumpulan {groupLabel}</span>
              )}
            </span>
            <span
              className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[11px] font-bold border terra-tabular"
              style={{
                backgroundColor: 'var(--terra-accent-soft)',
                borderColor: 'var(--terra-border)',
                color: 'var(--terra-accent)',
              }}
            >
              SESI {year}
            </span>
          </div>

          <div>
            <h1
              className="text-2xl sm:text-[1.75rem] font-bold tracking-tight"
              style={{ color: 'var(--terra-text)' }}
            >
              Academic &amp; Life Calendar
            </h1>
            <p
              className="text-xs sm:text-sm mt-1 flex items-center gap-1.5"
              style={{ color: 'var(--terra-muted)' }}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--terra-accent)' }} />
              <span className="italic">Where Time Meets Design.</span>
              <span className="hidden sm:inline opacity-70">• TERRA Edition</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('calendar')}
                  className="terra-btn-primary px-3.5 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>Kalendar Utama</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('academic')}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--terra-surface-2)',
                    borderColor: 'var(--terra-border)',
                    color: 'var(--terra-text)',
                  }}
                >
                  <Compass className="w-3.5 h-3.5" style={{ color: 'var(--terra-accent)' }} />
                  <span>Takwim KPM</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('vacations')}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--terra-surface-2)',
                    borderColor: 'var(--terra-border)',
                    color: 'var(--terra-text)',
                  }}
                >
                  <Plane className="w-3.5 h-3.5" style={{ color: 'var(--terra-primary)' }} />
                  <span>Percutian &amp; Bajet</span>
                </button>
              </>
            )}
            <TerraThemeToggle darkMode={darkMode} onToggle={onToggleDark} />
          </div>
        </div>

        <div className="shrink-0">
          <TerraDigitalClock displayYear={year} />
        </div>
      </div>
    </section>
  );
};
