import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Clock,
  GraduationCap,
  Plus,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

export interface TakwimTermItem {
  id: string;
  name: string;
  type: 'school' | 'break';
  start: string;
  end: string;
  days: number;
  weeks: number;
}

export interface TakwimKpmSchedule {
  year: number;
  group: string;
  totalSchoolDays: number;
  totalSchoolWeeks: number;
  totalBreakDays: number;
  totalBreakWeeks: number;
  terms: TakwimTermItem[];
}

export interface TakwimAdditionalHoliday {
  id: string;
  name: string;
  date: string;
}

interface TakwimAcademicViewProps {
  kpm: TakwimKpmSchedule;
  stateName: string;
  remainingSchoolDays: number;
  kpmAdditionalHolidays: TakwimAdditionalHoliday[];
  customInstitution: boolean;
  onToggleCustomInstitution: (next: boolean) => void;
  onSelectDate: (iso: string) => void;
  onJumpToMonth: (iso: string) => void;
  onAddEvent: () => void;
}

type TakwimFilterTab = 'all' | 'school' | 'break' | 'additional';
type KpiKey = 'school' | 'remaining' | 'break' | 'additional';

interface UnifiedTakwimItem {
  id: string;
  kind: 'school' | 'break' | 'additional';
  title: string;
  startDate: string;
  endDate?: string;
  days?: number;
  weeks?: number;
}

const MONTH_SHORT_MY = ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGO', 'SEP', 'OKT', 'NOV', 'DIS'];
const MONTH_TITLE_MY = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const DAY_SHORT_MY = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];

function parseIsoParts(iso: string) {
  const [yStr, mStr, dStr] = iso.split('-');
  const y = Number(yStr) || 2027;
  const m = Math.max(1, Math.min(12, Number(mStr) || 1));
  const d = Math.max(1, Math.min(31, Number(dStr) || 1));
  const dt = new Date(y, m - 1, d);
  return {
    year: y,
    monthIndex: m - 1,
    day: d,
    monthShort: MONTH_SHORT_MY[m - 1] || 'JAN',
    monthTitle: MONTH_TITLE_MY[m - 1] || 'Jan',
    weekday: DAY_SHORT_MY[dt.getDay()] || '',
  };
}

function formatShortDayMonth(iso: string) {
  const p = parseIsoParts(iso);
  return `${p.day} ${p.monthTitle}`;
}

function formatFullDate(iso: string) {
  const p = parseIsoParts(iso);
  return `${p.day} ${p.monthTitle} ${p.year}`;
}

function cleanTermTitle(name: string) {
  return name
    .replace(/,\s*Tahun\s*202\d/i, '')
    .replace(/\s*Tahun\s*202\d/i, '')
    .replace(/\s*202\d$/i, '')
    .trim();
}

function cleanFestivalTitle(raw: string) {
  const inside = raw.match(/\(([^)]+)\)/);
  if (inside && inside[1]) {
    return inside[1].trim();
  }
  return raw.replace(/^Cuti Tambahan KPM\s*/i, '').trim() || raw;
}

function CountUpNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(value);
      prevRef.current = value;
      return;
    }

    const from = prevRef.current;
    const duration = 520;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = value;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return <>{display}</>;
}

interface KpiCardMeta {
  id: KpiKey;
  label: string;
  value: number;
  unit: string;
  indicator: string;
  dotColor: string;
  progressPct?: number;
  icon: React.ComponentType<{ className?: string }>;
}

interface TakwimKpiCardsProps {
  kpm: TakwimKpmSchedule;
  stateName: string;
  remainingSchoolDays: number;
  kpmAdditionalHolidays: TakwimAdditionalHoliday[];
  onApplyFilter: (tab: TakwimFilterTab) => void;
  onSelectDate: (iso: string) => void;
  onJumpToMonth: (iso: string) => void;
}

const TakwimKpiCards: React.FC<TakwimKpiCardsProps> = ({
  kpm,
  stateName,
  remainingSchoolDays,
  kpmAdditionalHolidays,
  onApplyFilter,
  onSelectDate,
  onJumpToMonth,
}) => {
  const [selectedKpi, setSelectedKpi] = useState<KpiKey | null>(null);

  const schoolTerms = useMemo(
    () => kpm.terms.filter((t) => t.type === 'school'),
    [kpm.terms]
  );

  const breakTerms = useMemo(
    () => kpm.terms.filter((t) => t.type === 'break'),
    [kpm.terms]
  );

  const totalTakwimDays = kpm.totalSchoolDays + kpm.totalBreakDays;
  const schoolSharePct =
    totalTakwimDays > 0 ? Math.round((kpm.totalSchoolDays / totalTakwimDays) * 100) : 0;
  const breakSharePct =
    totalTakwimDays > 0 ? Math.round((kpm.totalBreakDays / totalTakwimDays) * 100) : 0;

  const safeRemaining = Math.max(0, Math.min(kpm.totalSchoolDays, remainingSchoolDays));
  const completedSchoolDays = Math.max(0, kpm.totalSchoolDays - safeRemaining);
  const remainingPct =
    kpm.totalSchoolDays > 0 ? Math.round((safeRemaining / kpm.totalSchoolDays) * 100) : 0;
  const completedPct =
    kpm.totalSchoolDays > 0 ? Math.round((completedSchoolDays / kpm.totalSchoolDays) * 100) : 0;

  const longestBreak = useMemo(() => {
    if (breakTerms.length === 0) return null;
    return breakTerms.reduce((best, cur) => (cur.days > best.days ? cur : best), breakTerms[0]);
  }, [breakTerms]);

  const cards: KpiCardMeta[] = useMemo(
    () => [
      {
        id: 'school',
        label: 'Persekolahan',
        value: kpm.totalSchoolDays,
        unit: 'hari',
        indicator: `${kpm.totalSchoolWeeks} minggu · ${schoolSharePct}%`,
        dotColor: 'bg-[#B65148]',
        icon: BookOpen,
      },
      {
        id: 'remaining',
        label: 'Baki Sekolah',
        value: safeRemaining,
        unit: 'hari',
        indicator:
          completedSchoolDays === 0
            ? `${remainingPct}% berbaki`
            : `${completedPct}% selesai`,
        dotColor: 'bg-[#B45309]',
        progressPct: completedPct,
        icon: Clock,
      },
      {
        id: 'break',
        label: 'Cuti Penggal',
        value: kpm.totalBreakDays,
        unit: 'hari',
        indicator: `${kpm.totalBreakWeeks} minggu · ${breakTerms.length} tempoh`,
        dotColor: 'bg-[#5B7C6A]',
        icon: Sun,
      },
      {
        id: 'additional',
        label: 'Tambahan KPM',
        value: kpmAdditionalHolidays.length,
        unit: 'hari',
        indicator: `Kumpulan ${kpm.group}`,
        dotColor: 'bg-[#0D9488]',
        icon: Sparkles,
      },
    ],
    [
      kpm.totalSchoolDays,
      kpm.totalSchoolWeeks,
      kpm.totalBreakDays,
      kpm.totalBreakWeeks,
      kpm.group,
      schoolSharePct,
      safeRemaining,
      completedSchoolDays,
      remainingPct,
      completedPct,
      breakTerms.length,
      kpmAdditionalHolidays.length,
    ]
  );

  const selectedCard = useMemo(
    () => cards.find((c) => c.id === selectedKpi) || null,
    [cards, selectedKpi]
  );

  const handleCardToggle = (id: KpiKey) => {
    setSelectedKpi((prev) => (prev === id ? null : id));
  };

  return (
    <section aria-label="Ringkasan Statistik Takwim" className="space-y-3">
      {/* 4 Columns pada skrin besar, 2x2 Grid pada mobile */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
        {cards.map((card) => {
          const Icon = card.icon;
          const isSelected = selectedKpi === card.id;

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardToggle(card.id)}
              aria-expanded={isSelected}
              className={`group relative text-left flex flex-col justify-between rounded-[20px] p-3.5 sm:p-4 min-h-[128px] sm:min-h-[138px] border transition-all duration-200 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/25 dark:focus-visible:ring-white/30 active:scale-[0.985] ${
                isSelected
                  ? 'bg-white dark:bg-[#22242C] border-[#1D1D1F]/20 dark:border-white/25 shadow-[0_10px_26px_-14px_rgba(0,0,0,0.18)] dark:shadow-[0_12px_28px_-14px_rgba(0,0,0,0.55)] -translate-y-[1px]'
                  : 'bg-[#FAFAFC]/95 dark:bg-[#1B1D23]/95 border-black/[0.06] dark:border-white/[0.07] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-white dark:hover:bg-[#20222A] hover:border-black/[0.11] dark:hover:border-white/[0.14] hover:-translate-y-[2px] hover:shadow-[0_12px_26px_-16px_rgba(0,0,0,0.16)] dark:hover:shadow-[0_14px_28px_-16px_rgba(0,0,0,0.5)]'
              }`}
            >
              {/* Baris Atas: Ikon Minimal & Penunjuk Interaksi */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-[10px] bg-black/[0.04] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-[#F5F5F7] transition-colors duration-200 group-hover:bg-black/[0.065] dark:group-hover:bg-white/[0.1]">
                  <Icon className="w-[15px] h-[15px] stroke-[1.9]" />
                </span>
                <ArrowUpRight
                  className={`w-3.5 h-3.5 transition-all duration-200 ${
                    isSelected
                      ? 'text-[#1D1D1F] dark:text-[#F5F5F7] opacity-90 translate-x-[1px] -translate-y-[1px]'
                      : 'text-[#86868B] dark:text-[#8E93A0] opacity-45 group-hover:opacity-90 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]'
                  }`}
                />
              </div>

              {/* Bahagian Tengah: Angka Statistik Besar + Unit & Label */}
              <div className="mt-3">
                <div className="flex items-baseline gap-1 leading-none">
                  <span className="takwim-sf-display text-[26px] sm:text-[30px] font-bold tracking-[-0.035em] terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                    <CountUpNumber value={card.value} />
                  </span>
                  <span className="text-[11px] sm:text-[11.5px] font-semibold text-[#6E6E73] dark:text-[#98989D]">
                    {card.unit}
                  </span>
                </div>
                <p className="mt-1 text-[12px] sm:text-[12.5px] font-semibold tracking-[-0.01em] text-[#424245] dark:text-[#D1D5DB] truncate">
                  {card.label}
                </p>
              </div>

              {/* Baris Bawah: Indikator Ringkas & Bar Progres Halus (jika tersedia) */}
              <div className="mt-2.5 pt-2 border-t border-black/[0.045] dark:border-white/[0.06] space-y-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${card.dotColor}`} />
                  <span className="text-[10.5px] sm:text-[11px] font-medium terra-tabular text-[#6E6E73] dark:text-[#98989D] truncate">
                    {card.indicator}
                  </span>
                </div>
                {typeof card.progressPct === 'number' && (
                  <div className="h-[3px] w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden">
                    <div
                      style={{ width: `${Math.max(card.progressPct, 4)}%` }}
                      className="h-full rounded-full bg-[#1D1D1F]/70 dark:bg-[#F5F5F7]/75 transition-all duration-300"
                    />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Panel Butiran Statistik Apabila Kad Diklik */}
      {selectedCard && (
        <div className="rounded-[22px] border border-black/[0.07] dark:border-white/[0.09] bg-white/95 dark:bg-[#1C1E25]/95 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.18)] dark:shadow-[0_16px_36px_-20px_rgba(0,0,0,0.6)] overflow-hidden transition-all duration-200">
          {/* Header Panel Butiran */}
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-black/[0.05] dark:border-white/[0.07]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className={`w-2 h-2 rounded-full shrink-0 ${selectedCard.dotColor}`} />
              <div className="min-w-0">
                <h3 className="takwim-sf-display text-[14.5px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                  Butiran {selectedCard.label} · {kpm.year}
                </h3>
                <p className="text-[11px] font-medium text-[#6E6E73] dark:text-[#98989D] truncate">
                  Kumpulan {kpm.group} · {stateName}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedKpi(null)}
              aria-label="Tutup butiran statistik"
              className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/[0.045] dark:bg-white/[0.07] text-[#6E6E73] dark:text-[#A1A1AA] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] hover:text-[#1D1D1F] dark:hover:text-white transition cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Kandungan Butiran Mengikut Kad */}
          <div className="p-4 space-y-3.5">
            {selectedKpi === 'school' && (
              <>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-[14px] bg-[#F5F5F7]/85 dark:bg-white/[0.04] px-3 py-2.5">
                    <p className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">Jumlah Hari</p>
                    <p className="takwim-sf-display text-[16px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {kpm.totalSchoolDays} hari
                    </p>
                  </div>
                  <div className="rounded-[14px] bg-[#F5F5F7]/85 dark:bg-white/[0.04] px-3 py-2.5">
                    <p className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">Jumlah Minggu</p>
                    <p className="takwim-sf-display text-[16px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {kpm.totalSchoolWeeks} minggu
                    </p>
                  </div>
                  <div className="rounded-[14px] bg-[#F5F5F7]/85 dark:bg-white/[0.04] px-3 py-2.5">
                    <p className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">Nisbah Takwim</p>
                    <p className="takwim-sf-display text-[16px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {schoolSharePct}%
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06] rounded-[16px] border border-black/[0.05] dark:border-white/[0.06] overflow-hidden">
                  {schoolTerms.map((term) => (
                    <button
                      key={term.id}
                      type="button"
                      onClick={() => onJumpToMonth(term.start)}
                      className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-[#F5F5F7]/80 dark:hover:bg-white/[0.04] transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                          {cleanTermTitle(term.name)}
                        </p>
                        <p className="text-[11px] terra-tabular text-[#6E6E73] dark:text-[#98989D]">
                          {formatShortDayMonth(term.start)} – {formatShortDayMonth(term.end)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[11.5px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#E5E7EB]">
                          {term.days}h · {term.weeks}m
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#86868B]" />
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onApplyFilter('school');
                      setSelectedKpi(null);
                    }}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] px-3 py-1.5 rounded-full bg-black/[0.045] dark:bg-white/[0.08] hover:bg-black/[0.08] dark:hover:bg-white/[0.13] transition cursor-pointer"
                  >
                    <span>Tapis Senarai Sekolah</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}

            {selectedKpi === 'remaining' && (
              <>
                <div className="rounded-[16px] bg-[#F5F5F7]/85 dark:bg-white/[0.04] p-3.5 space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      Progres Sesi Persekolahan {kpm.year}
                    </span>
                    <span className="text-[12px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {completedPct}% selesai
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.09] overflow-hidden">
                    <div
                      style={{ width: `${completedPct}%` }}
                      className="h-full rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] transition-all duration-300"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] terra-tabular text-[#6E6E73] dark:text-[#98989D]">
                    <span>{completedSchoolDays} hari telah berlalu</span>
                    <span>{safeRemaining} hari berbaki ({remainingPct}%)</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-[14px] border border-black/[0.05] dark:border-white/[0.06] px-3 py-2.5">
                    <p className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">Mula Sesi</p>
                    <p className="text-[13px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {schoolTerms[0] ? formatFullDate(schoolTerms[0].start) : '—'}
                    </p>
                  </div>
                  <div className="rounded-[14px] border border-black/[0.05] dark:border-white/[0.06] px-3 py-2.5">
                    <p className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">Tamat Sesi</p>
                    <p className="text-[13px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {schoolTerms.length > 0
                        ? formatFullDate(schoolTerms[schoolTerms.length - 1].end)
                        : '—'}
                    </p>
                  </div>
                </div>
              </>
            )}

            {selectedKpi === 'break' && (
              <>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-[14px] bg-[#F5F5F7]/85 dark:bg-white/[0.04] px-3 py-2.5">
                    <p className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">Jumlah Cuti</p>
                    <p className="takwim-sf-display text-[16px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {kpm.totalBreakDays} hari
                    </p>
                  </div>
                  <div className="rounded-[14px] bg-[#F5F5F7]/85 dark:bg-white/[0.04] px-3 py-2.5">
                    <p className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">Tempoh</p>
                    <p className="takwim-sf-display text-[16px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {kpm.totalBreakWeeks} minggu
                    </p>
                  </div>
                  <div className="rounded-[14px] bg-[#F5F5F7]/85 dark:bg-white/[0.04] px-3 py-2.5">
                    <p className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#98989D]">Nisbah</p>
                    <p className="takwim-sf-display text-[16px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {breakSharePct}%
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06] rounded-[16px] border border-black/[0.05] dark:border-white/[0.06] overflow-hidden">
                  {breakTerms.map((term) => (
                    <button
                      key={term.id}
                      type="button"
                      onClick={() => onJumpToMonth(term.start)}
                      className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-[#F5F5F7]/80 dark:hover:bg-white/[0.04] transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                            {cleanTermTitle(term.name)}
                          </p>
                          {longestBreak && longestBreak.id === term.id && (
                            <span className="text-[9.5px] font-semibold px-1.5 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[#424245] dark:text-[#D1D5DB] shrink-0">
                              Terpanjang
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] terra-tabular text-[#6E6E73] dark:text-[#98989D]">
                          {formatShortDayMonth(term.start)} – {formatShortDayMonth(term.end)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[11.5px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#E5E7EB]">
                          {term.days}h · {term.weeks}m
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#86868B]" />
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onApplyFilter('break');
                      setSelectedKpi(null);
                    }}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] px-3 py-1.5 rounded-full bg-black/[0.045] dark:bg-white/[0.08] hover:bg-black/[0.08] dark:hover:bg-white/[0.13] transition cursor-pointer"
                  >
                    <span>Tapis Senarai Cuti</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}

            {selectedKpi === 'additional' && (
              <>
                {kpmAdditionalHolidays.length === 0 ? (
                  <p className="text-[12.5px] text-[#6E6E73] dark:text-[#98989D] py-2">
                    Tiada rekod Cuti Tambahan KPM untuk negeri ini.
                  </p>
                ) : (
                  <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06] rounded-[16px] border border-black/[0.05] dark:border-white/[0.06] overflow-hidden max-h-[240px] overflow-y-auto">
                    {kpmAdditionalHolidays.map((hol) => {
                      const p = parseIsoParts(hol.date);
                      return (
                        <button
                          key={hol.id}
                          type="button"
                          onClick={() => onSelectDate(hol.date)}
                          className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-[#F5F5F7]/80 dark:hover:bg-white/[0.04] transition cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                              {cleanFestivalTitle(hol.name)}
                            </p>
                            <p className="text-[11px] terra-tabular text-[#6E6E73] dark:text-[#98989D]">
                              {p.weekday}, {formatFullDate(hol.date)}
                            </p>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-[#86868B] shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onApplyFilter('additional');
                      setSelectedKpi(null);
                    }}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] px-3 py-1.5 rounded-full bg-black/[0.045] dark:bg-white/[0.08] hover:bg-black/[0.08] dark:hover:bg-white/[0.13] transition cursor-pointer"
                  >
                    <span>Tapis Cuti Tambahan KPM</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

const KIND_STYLE: Record<
  UnifiedTakwimItem['kind'],
  { label: string; headerBg: string; pillBg: string }
> = {
  school: {
    label: 'Sekolah',
    headerBg: 'bg-[#B65148]',
    pillBg: 'bg-[#B65148]/12 text-[#9B3E36] dark:bg-[#B65148]/25 dark:text-[#F4B8B0]',
  },
  break: {
    label: 'Cuti Penggal',
    headerBg: 'bg-[#5B7C6A]',
    pillBg: 'bg-[#5B7C6A]/15 text-[#3D6147] dark:bg-[#5B7C6A]/30 dark:text-[#A9CEB1]',
  },
  additional: {
    label: 'Cuti Tambahan KPM',
    headerBg: 'bg-[#0D9488]',
    pillBg: 'bg-[#0D9488]/14 text-[#0F766E] dark:bg-[#0D9488]/25 dark:text-[#99F6E4]',
  },
};

export const TakwimAcademicView: React.FC<TakwimAcademicViewProps> = ({
  kpm,
  stateName,
  remainingSchoolDays,
  kpmAdditionalHolidays,
  customInstitution,
  onToggleCustomInstitution,
  onSelectDate,
  onJumpToMonth,
  onAddEvent,
}) => {
  const [activeFilter, setActiveFilter] = useState<TakwimFilterTab>('all');

  const unifiedItems: UnifiedTakwimItem[] = useMemo(() => {
    const termItems: UnifiedTakwimItem[] = kpm.terms.map((t) => ({
      id: t.id,
      kind: t.type,
      title: cleanTermTitle(t.name),
      startDate: t.start,
      endDate: t.end,
      days: t.days,
      weeks: t.weeks,
    }));

    const additionalItems: UnifiedTakwimItem[] = kpmAdditionalHolidays.map((h) => ({
      id: h.id,
      kind: 'additional',
      title: cleanFestivalTitle(h.name),
      startDate: h.date,
    }));

    const kindRank: Record<UnifiedTakwimItem['kind'], number> = {
      school: 0,
      break: 1,
      additional: 2,
    };

    return [...termItems, ...additionalItems].sort((a, b) => {
      const cmp = a.startDate.localeCompare(b.startDate);
      if (cmp !== 0) return cmp;
      return kindRank[a.kind] - kindRank[b.kind];
    });
  }, [kpm.terms, kpmAdditionalHolidays]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return unifiedItems;
    return unifiedItems.filter((item) => item.kind === activeFilter);
  }, [unifiedItems, activeFilter]);

  const FILTER_TABS: Array<{ id: TakwimFilterTab; label: string }> = [
    { id: 'all', label: 'Semua' },
    { id: 'school', label: 'Sekolah' },
    { id: 'break', label: 'Cuti' },
    { id: 'additional', label: 'Cuti Tambahan KPM' },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header Ringkas Takwim */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="min-w-0">
          <h2 className="takwim-sf-display text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
            Takwim {kpm.year}
          </h2>
          <p className="text-[11.5px] font-semibold text-[#8C4730] dark:text-[#DF9B80] truncate">
            Kumpulan {kpm.group} · {stateName}
          </p>
        </div>

        <div className="takwim-cal-slide-bubble inline-flex items-center p-1 rounded-full shrink-0">
          <button
            type="button"
            onClick={() => onToggleCustomInstitution(false)}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
              !customInstitution
                ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-xs'
                : 'text-[#6E6E73] dark:text-[#9BA1AE]'
            }`}
          >
            KPM
          </button>
          <button
            type="button"
            onClick={() => onToggleCustomInstitution(true)}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
              customInstitution
                ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-xs'
                : 'text-[#6E6E73] dark:text-[#9BA1AE]'
            }`}
          >
            Tersuai
          </button>
        </div>
      </div>

      {customInstitution ? (
        <div className="takwim-agenda-group rounded-[26px] px-6 py-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-[#B65148]/12 dark:bg-[#B65148]/25 text-[#B65148] dark:text-[#DF9B80] inline-flex items-center justify-center mx-auto">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 className="takwim-sf-display text-[17px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
            Mod Tersuai Aktif
          </h3>
          <button
            type="button"
            onClick={onAddEvent}
            style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[12.5px] font-bold shadow-[0_10px_22px_-8px_rgba(182,81,72,0.58)] active:scale-95 transition cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Acara</span>
          </button>
        </div>
      ) : (
        <>
          {/* 1. INTERACTIVE KPI CARDS (4 LAJUR DESKTOP · 2x2 MOBILE) */}
          <TakwimKpiCards
            kpm={kpm}
            stateName={stateName}
            remainingSchoolDays={remainingSchoolDays}
            kpmAdditionalHolidays={kpmAdditionalHolidays}
            onApplyFilter={setActiveFilter}
            onSelectDate={onSelectDate}
            onJumpToMonth={onJumpToMonth}
          />

          {/* 2. SENARAI BERSEPADU: SEMUA · SEKOLAH · CUTI · CUTI TAMBAHAN KPM */}
          <section className="space-y-3">
            <div className="flex items-center justify-center sm:justify-start px-0.5">
              <div className="takwim-cal-slide-bubble inline-flex items-center p-1 rounded-full max-w-full overflow-x-auto terra-no-scrollbar">
                {FILTER_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                      activeFilter === tab.id
                        ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-xs'
                        : 'text-[#6E6E73] dark:text-[#9BA1AE]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="takwim-agenda-group rounded-[24px] px-5 py-9 text-center">
                <p className="text-sm font-semibold text-[#6E6E73] dark:text-[#9BA1AE]">
                  Tiada rekod dalam kategori ini.
                </p>
              </div>
            ) : (
              <div className="takwim-agenda-group rounded-[24px] overflow-hidden divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80">
                {filteredItems.map((item) => {
                  const p = parseIsoParts(item.startDate);
                  const style = KIND_STYLE[item.kind];
                  const metaLine = item.endDate
                    ? `hingga ${formatShortDayMonth(item.endDate)} · ${item.days}h · ${item.weeks}m`
                    : formatFullDate(item.startDate);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        item.kind === 'additional'
                          ? onSelectDate(item.startDate)
                          : onJumpToMonth(item.startDate)
                      }
                      className="w-full text-left flex items-center gap-3.5 px-3.5 py-3 hover:bg-[#F5F5F7]/85 dark:hover:bg-[#272A32]/70 active:scale-[0.995] transition cursor-pointer"
                    >
                      {/* KIRI: Jubin Tarikh Gaya Apple */}
                      <div className="takwim-apple-date-tile w-[56px] shrink-0 rounded-[14px] overflow-hidden text-center select-none">
                        <div
                          className={`${style.headerBg} text-white text-[9px] font-extrabold uppercase tracking-[0.09em] py-[3px] leading-none`}
                        >
                          {p.monthShort}
                        </div>
                        <div className="bg-white dark:bg-[#242730] pt-1.5 pb-1 px-1">
                          <div className="takwim-sf-display text-[19px] font-bold leading-none terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                            {p.day}
                          </div>
                          <div className="text-[9.5px] font-semibold text-[#86868B] dark:text-[#9BA1AE] mt-0.5 leading-none">
                            {p.weekday}
                          </div>
                        </div>
                      </div>

                      {/* KANAN: Deskripsi Ringkas & Premium */}
                      <div className="flex-1 min-w-0">
                        <p className="takwim-sf-display text-[14.5px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                          {item.title}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2 min-w-0">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold leading-tight shrink-0 ${style.pillBg}`}
                          >
                            {style.label}
                          </span>
                          <span className="text-[11.5px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9BA1AE] truncate">
                            {metaLine}
                          </span>
                        </div>
                      </div>

                      <ChevronRight className="w-4 h-4 shrink-0 text-[#C7C7CC] dark:text-[#4B5160]" />
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};
