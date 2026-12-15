import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  Calculator,
  Calendar,
  CalendarCheck,
  Check,
  ChevronDown,
  ExternalLink,
  Flag,
  GraduationCap,
  MapPin,
  Minus,
  Scale,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

export interface HolidayRecordItem {
  id: string;
  name: string;
  date: string;
  year?: number;
  category: string;
  subType?: string;
  status?: string;
  url?: string;
  source?: string;
  states?: string[];
  unconfirmedStates?: string[];
}

export interface MalaysiaStateItem {
  id: string;
  name: string;
  group: string;
}

export interface HolidayCheckResult {
  verdict: string;
  status: string;
  title: string;
  reason: string;
  source?: string;
  url?: string;
}

export interface LongWeekendItem {
  id: string;
  holiday: string;
  totalDays: number;
  tip: string;
  type: string;
  holidayDate: string;
}

export interface HolidayCalcStats {
  total: number;
  working: number;
  school: number;
  holidays: number;
  weekends: number;
}

interface TakwimHolidaysViewProps {
  holidaySubTab: string;
  onChangeSubTab: (tab: string) => void;
  selectedYear: number;
  todayISO: string;
  currentState: MalaysiaStateItem;
  malaysiaStates: MalaysiaStateItem[];
  officialHolidays: HolidayRecordItem[];
  stateHolidaysForYear: HolidayRecordItem[];
  checkerDate: string;
  onChangeCheckerDate: (iso: string) => void;
  checkerState: string;
  onChangeCheckerState: (stateId: string) => void;
  checkDateStatus: (date: string, stateId: string) => HolidayCheckResult;
  compareFestival: string;
  onChangeCompareFestival: (name: string) => void;
  longWeekendOpportunities: LongWeekendItem[];
  calcStart: string;
  onChangeCalcStart: (iso: string) => void;
  calcEnd: string;
  onChangeCalcEnd: (iso: string) => void;
  calcStats: HolidayCalcStats;
  formatDisplayDate: (iso: string) => string;
}

type NormalizedSubTab = 'checker' | 'directory' | 'compare' | 'longweekend' | 'calculator';
type CompareFilter = 'all' | 'holiday' | 'none';
type DirectoryFilter = 'all' | 'federal' | 'state' | 'kpm';

const MONTH_SHORT_MY = ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGO', 'SEP', 'OKT', 'NOV', 'DIS'];
const MONTH_TITLE_MY = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const DAY_SHORT_MY = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];

function parseIsoParts(iso: string) {
  const [yStr, mStr, dStr] = (iso || '2027-01-01').split('-');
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

function addDaysIso(iso: string, delta: number): string {
  const p = parseIsoParts(iso);
  const dt = new Date(p.year, p.monthIndex, p.day + delta);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isVerdictHoliday(verdict: string): boolean {
  const v = (verdict || '').toLowerCase();
  if (/bukan|tidak|bekerja|working|sekolah biasa/.test(v)) return false;
  return /cuti|holiday|hujung minggu|weekend|rehat/.test(v);
}

function getCategoryAccent(category: string): {
  tileBg: string;
  pillBg: string;
  shortLabel: string;
  bucket: DirectoryFilter;
} {
  const lower = (category || '').toLowerCase();
  if (lower.includes('kpm')) {
    return {
      tileBg: 'bg-[#0F766E]',
      pillBg: 'bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#2DD4BF]/18 dark:text-[#99F6E4]',
      shortLabel: 'KPM',
      bucket: 'kpm',
    };
  }
  if (lower.includes('state') || lower.includes('negeri')) {
    return {
      tileBg: 'bg-[#2C3E66]',
      pillBg: 'bg-[#2C3E66]/10 text-[#2C3E66] dark:bg-[#60A5FA]/18 dark:text-[#BFDBFE]',
      shortLabel: 'Negeri',
      bucket: 'state',
    };
  }
  return {
    tileBg: 'bg-[#B65148]',
    pillBg: 'bg-[#B65148]/12 text-[#9B3E36] dark:bg-[#F87171]/18 dark:text-[#FCA5A5]',
    shortLabel: 'Persekutuan',
    bucket: 'federal',
  };
}

function normalizeSubTab(raw: string): NormalizedSubTab {
  if (raw === 'checker') return 'checker';
  if (raw === 'compare') return 'compare';
  if (raw === 'longweekend' || raw === 'optimizer') return 'longweekend';
  if (raw === 'calculator') return 'calculator';
  return 'directory';
}

export const TakwimHolidaysView: React.FC<TakwimHolidaysViewProps> = ({
  holidaySubTab,
  onChangeSubTab,
  selectedYear,
  todayISO,
  currentState,
  malaysiaStates,
  officialHolidays,
  stateHolidaysForYear,
  checkerDate,
  onChangeCheckerDate,
  checkerState,
  onChangeCheckerState,
  checkDateStatus,
  compareFestival,
  onChangeCompareFestival,
  longWeekendOpportunities,
  calcStart,
  onChangeCalcStart,
  calcEnd,
  onChangeCalcEnd,
  calcStats,
  formatDisplayDate,
}) => {
  const activeTab = normalizeSubTab(holidaySubTab);

  const [dirSearch, setDirSearch] = useState('');
  const [dirFilter, setDirFilter] = useState<DirectoryFilter>('all');
  const [compareFilter, setCompareFilter] = useState<CompareFilter>('all');

  const todayStatus = useMemo(
    () => checkDateStatus(todayISO, currentState.id),
    [checkDateStatus, todayISO, currentState.id]
  );
  const todayIsOff = isVerdictHoliday(todayStatus.verdict);

  const checkerResult = useMemo(
    () => checkDateStatus(checkerDate, checkerState),
    [checkDateStatus, checkerDate, checkerState]
  );
  const checkerIsOff = isVerdictHoliday(checkerResult.verdict);

  const filteredDirectory = useMemo(() => {
    const q = dirSearch.trim().toLowerCase();
    return stateHolidaysForYear.filter((h) => {
      const meta = getCategoryAccent(h.category);
      if (dirFilter !== 'all' && meta.bucket !== dirFilter) return false;
      if (!q) return true;
      const p = parseIsoParts(h.date);
      return `${h.name} ${h.subType || ''} ${p.monthTitle} ${formatDisplayDate(h.date)}`
        .toLowerCase()
        .includes(q);
    });
  }, [stateHolidaysForYear, dirFilter, dirSearch, formatDisplayDate]);

  const uniqueFestivalNames = useMemo(
    () =>
      Array.from(
        new Set(
          officialHolidays
            .filter((h) => h.year === selectedYear)
            .map((h) => h.name)
        )
      ),
    [officialHolidays, selectedYear]
  );

  const effectiveFestival = uniqueFestivalNames.includes(compareFestival)
    ? compareFestival
    : uniqueFestivalNames[0] || compareFestival;

  const compareRows = useMemo(() => {
    const matching = officialHolidays.filter(
      (h) => h.year === selectedYear && h.name === effectiveFestival
    );

    return malaysiaStates.map((st) => {
      const isHol = matching.some((h) => h.states?.includes(st.id));
      const isUnconfirmed = matching.some((h) => h.unconfirmedStates?.includes(st.id));
      const isKpm = matching.some(
        (h) => h.states?.includes(st.id) && h.category === 'KPM Additional Holiday'
      );
      return {
        state: st,
        isHol,
        isUnconfirmed,
        isKpm,
      };
    });
  }, [officialHolidays, selectedYear, effectiveFestival, malaysiaStates]);

  const compareCounts = useMemo(() => {
    let offCount = 0;
    let noneCount = 0;
    for (const r of compareRows) {
      if (r.isHol || r.isKpm) offCount += 1;
      else if (!r.isUnconfirmed) noneCount += 1;
    }
    return { offCount, noneCount };
  }, [compareRows]);

  const visibleCompareRows = useMemo(() => {
    if (compareFilter === 'holiday') return compareRows.filter((r) => r.isHol || r.isKpm);
    if (compareFilter === 'none') return compareRows.filter((r) => !r.isHol && !r.isKpm);
    return compareRows;
  }, [compareRows, compareFilter]);

  const NAV_ITEMS: Array<{
    id: NormalizedSubTab;
    label: string;
    desktopLabel?: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'checker', label: 'Cuti?', icon: CalendarCheck },
    { id: 'directory', label: 'Direktori', icon: Flag },
    { id: 'compare', label: 'Banding', icon: Scale },
    { id: 'longweekend', label: 'Long', desktopLabel: 'Long Weekend', icon: Sparkles },
    { id: 'calculator', label: 'Kalkulator', icon: Calculator },
  ];

  const calcTotalSafe = Math.max(1, calcStats.total || 0);
  const workPct = Math.round(((calcStats.working || 0) / calcTotalSafe) * 100);
  const holPct = Math.round(((calcStats.holidays || 0) / calcTotalSafe) * 100);
  const wkndPct = Math.max(0, 100 - workPct - holPct);

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* HEADER + KAPSUL RINGKAS "HARI INI CUTI?" */}
      <header className="flex items-center justify-between gap-2.5 px-1">
        <div className="min-w-0">
          <h2 className="takwim-sf-display text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
            Cuti {selectedYear}
          </h2>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[11px] font-semibold text-[#1D1D1F] dark:text-[#E5E7EB] truncate">
              {currentState.name}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onChangeCheckerDate(todayISO);
            onChangeCheckerState(currentState.id);
            onChangeSubTab('checker');
          }}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_6px_18px_-10px_rgba(0,0,0,0.18)] dark:shadow-none active:scale-95 transition cursor-pointer shrink-0 ${
            todayIsOff
              ? 'bg-[#E9F7F0]/90 border-[#2D6A4F]/20 text-[#1B4D36] dark:bg-[#17352B]/80 dark:border-[#34D399]/25 dark:text-[#A7F3D0]'
              : 'bg-white/85 border-black/[0.07] text-[#1D1D1F] dark:bg-white/[0.08] dark:border-white/[0.12] dark:text-[#F5F5F7]'
          }`}
        >
          <span className="text-[13px] leading-none shrink-0" aria-hidden="true">{todayIsOff ? '😄' : '😔'}</span>
          <span className="text-[11px] font-bold tracking-[-0.01em] whitespace-nowrap">
            {todayIsOff ? 'Hari ini cuti' : 'Hari bekerja'}
          </span>
        </button>
      </header>

      {/* 1. APPLE FLOATING ICON DOCK (5 MOD RINGKAS) */}
      <nav
        aria-label="Navigasi Cuti"
        style={{
          backdropFilter: 'blur(20px) saturate(160%)',
          WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        }}
        className="grid grid-cols-5 gap-1 p-1.5 rounded-[24px] bg-white/80 dark:bg-[#1A1D24]/85 border border-black/[0.06] dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_28px_-16px_rgba(15,23,42,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_32px_-16px_rgba(0,0,0,0.5)]"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeSubTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-[18px] transition-all duration-200 cursor-pointer select-none ${
                isActive
                  ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.4)] scale-[1.01]'
                  : 'text-[#6E6E73] dark:text-[#9CA3AF] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              <Icon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] stroke-[2]" />
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[-0.01em] leading-none truncate max-w-full">
                {item.desktopLabel ? (
                  <>
                    <span className="sm:hidden">{item.label}</span>
                    <span className="hidden sm:inline">{item.desktopLabel}</span>
                  </>
                ) : (
                  item.label
                )}
              </span>
            </button>
          );
        })}
      </nav>

      {/* 2. HARI INI CUTI? */}
      {activeTab === 'checker' && (
        <section className="max-w-xl mx-auto">
          <div
            style={{
              backdropFilter: 'blur(24px) saturate(165%)',
              WebkitBackdropFilter: 'blur(24px) saturate(165%)',
            }}
            className="relative overflow-hidden rounded-[30px] bg-white/88 dark:bg-[#191C23]/92 border border-black/[0.06] dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_20px_42px_-22px_rgba(15,23,42,0.24)] p-5 sm:p-6 space-y-5"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 w-56 h-36 rounded-full blur-3xl opacity-35 dark:opacity-20 ${
                checkerIsOff
                  ? 'bg-gradient-to-br from-[#34D399] to-[#2DD4BF]'
                  : 'bg-gradient-to-br from-[#94A3B8] to-[#60A5FA]'
              }`}
            />

            {/* Tajuk Utama Besar */}
            <div className="relative z-10 text-center space-y-1">
              <h3 className="takwim-sf-display text-[26px] sm:text-[30px] font-bold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
                Hari Ini Cuti?
              </h3>
              <p className="text-[12px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9CA3AF]">
                {formatDisplayDate(checkerDate)}
              </p>
            </div>

            {/* Kad Keputusan Ringkas + Emoji Gembira / Sedih */}
            <div
              className={`relative z-10 rounded-[24px] px-4 py-5 border text-center space-y-3 ${
                checkerIsOff
                  ? 'bg-[#EEF8F2]/90 dark:bg-[#152E26]/75 border-[#3D8B68]/20 dark:border-[#34D399]/25'
                  : 'bg-[#F5F6F9]/92 dark:bg-white/[0.045] border-black/[0.05] dark:border-white/[0.08]'
              }`}
            >
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex items-center justify-center gap-3">
                  <div
                    role="img"
                    aria-label={checkerIsOff ? 'Cuti gembira' : 'Hari bekerja atau sekolah sedih'}
                    className={`w-16 h-16 rounded-[22px] flex items-center justify-center text-[34px] leading-none border shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_22px_-12px_rgba(15,23,42,0.22)] select-none shrink-0 ${
                      checkerIsOff
                        ? 'bg-white/90 dark:bg-[#1C3D31] border-[#34D399]/30'
                        : 'bg-white/90 dark:bg-[#232836] border-black/[0.07] dark:border-white/[0.12]'
                    }`}
                  >
                    {checkerIsOff ? '😄' : '😔'}
                  </div>

                  {/* Ruang Cakap Emoji */}
                  <div
                    className={`relative px-3.5 py-2 rounded-[18px] rounded-bl-[6px] border backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_8px_20px_-12px_rgba(15,23,42,0.22)] text-left ${
                      checkerIsOff
                        ? 'bg-white/92 dark:bg-[#1C3D31]/95 border-[#34D399]/35 text-[#1B4D36] dark:text-[#D1FAE5]'
                        : 'bg-white/92 dark:bg-[#232836]/95 border-black/[0.08] dark:border-white/[0.12] text-[#1D1D1F] dark:text-[#E5E7EB]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[5px] bottom-2.5 w-2.5 h-2.5 rotate-45 border-l border-b ${
                        checkerIsOff
                          ? 'bg-white/92 dark:bg-[#1C3D31] border-[#34D399]/35'
                          : 'bg-white/92 dark:bg-[#232836] border-black/[0.08] dark:border-white/[0.12]'
                      }`}
                    />
                    <p className="relative z-10 text-[12.5px] sm:text-[13px] font-bold tracking-[-0.015em] leading-snug whitespace-nowrap">
                      {checkerIsOff ? 'Okay jom zus!' : 'Buat-buat tak nampak.'}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-[0.06em] ${
                      checkerIsOff
                        ? 'bg-[#21513B] text-white dark:bg-[#34D399] dark:text-[#0C2119]'
                        : 'bg-[#1D1D1F]/10 text-[#1D1D1F] dark:bg-white/[0.1] dark:text-[#E5E7EB]'
                    }`}
                  >
                    {checkerResult.verdict}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      checkerResult.status === 'Verified'
                        ? 'bg-white/90 text-[#245940] dark:bg-[#1E3B30] dark:text-[#A7F3D0]'
                        : 'bg-[#FEF3E6] text-[#9F5E32] dark:bg-[#3B2A1E] dark:text-[#FDBA74]'
                    }`}
                  >
                    {checkerResult.status === 'Verified' ? (
                      <Check className="w-2.5 h-2.5" />
                    ) : (
                      <AlertCircle className="w-2.5 h-2.5" />
                    )}
                    <span>{checkerResult.status === 'Verified' ? 'Sah' : 'Semak'}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="takwim-sf-display text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                  {checkerResult.title}
                </h4>
                <p className="text-[12px] text-[#424245] dark:text-[#CBD5E1] leading-relaxed max-w-md mx-auto">
                  {checkerResult.reason}
                </p>
              </div>

              {checkerResult.source && (
                <div className="pt-2.5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center gap-2 text-[10.5px]">
                  <span className="font-medium text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                    {checkerResult.source}
                  </span>
                  {checkerResult.url && (
                    <a
                      href={checkerResult.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#2E4674] dark:text-[#93C5FD] hover:underline shrink-0"
                    >
                      <span>Sumber</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Pemilih Tarikh & Negeri */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-[16px] bg-black/[0.035] dark:bg-white/[0.055] border border-black/[0.05] dark:border-white/[0.08]">
                <Calendar className="w-4 h-4 text-[#6E6E73] dark:text-[#9CA3AF] shrink-0" />
                <input
                  type="date"
                  value={checkerDate}
                  onChange={(e) => onChangeCheckerDate(e.target.value)}
                  className="w-full bg-transparent text-[12.5px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none"
                />
              </label>

              <label className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-[16px] bg-black/[0.035] dark:bg-white/[0.055] border border-black/[0.05] dark:border-white/[0.08]">
                <MapPin className="w-4 h-4 text-[#6E6E73] dark:text-[#9CA3AF] shrink-0" />
                <select
                  value={checkerState}
                  onChange={(e) => onChangeCheckerState(e.target.value)}
                  className="w-full appearance-none bg-transparent pr-5 text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none cursor-pointer"
                >
                  {malaysiaStates.map((s) => (
                    <option key={s.id} value={s.id} className="bg-white dark:bg-[#1E2026]">
                      {s.name} (Kump. {s.group})
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#86868B] absolute right-3 pointer-events-none" />
              </label>
            </div>
          </div>
        </section>
      )}

      {/* 3. DIREKTORI */}
      {activeTab === 'directory' && (
        <section className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-0.5">
            <div className="takwim-cal-slide-bubble inline-flex items-center p-1 rounded-full max-w-full overflow-x-auto terra-no-scrollbar">
              {(
                [
                  { id: 'all', label: `Semua (${stateHolidaysForYear.length})` },
                  { id: 'federal', label: 'Persekutuan' },
                  { id: 'state', label: 'Negeri' },
                  { id: 'kpm', label: 'KPM' },
                ] as Array<{ id: DirectoryFilter; label: string }>
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDirFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer whitespace-nowrap shrink-0 ${
                    dirFilter === tab.id
                      ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-xs'
                      : 'text-[#6E6E73] dark:text-[#9BA1AE]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <label className="relative flex items-center sm:w-[196px]">
              <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={dirSearch}
                onChange={(e) => setDirSearch(e.target.value)}
                placeholder="Cari cuti..."
                className="w-full pl-8 pr-7 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.06] border border-black/[0.07] dark:border-white/[0.1] text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none focus:border-[#4E6799] dark:focus:border-[#60A5FA] transition"
              />
              {dirSearch && (
                <button
                  type="button"
                  onClick={() => setDirSearch('')}
                  aria-label="Padam carian"
                  className="absolute right-2.5 text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </label>
          </div>

          {filteredDirectory.length === 0 ? (
            <div className="takwim-agenda-group rounded-[26px] px-5 py-9 text-center">
              <p className="text-[13px] font-semibold text-[#6E6E73] dark:text-[#9CA3AF]">
                Tiada rekod cuti sepadan.
              </p>
            </div>
          ) : (
            <div className="takwim-agenda-group rounded-[26px] overflow-hidden divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80">
              {filteredDirectory.map((h) => {
                const p = parseIsoParts(h.date);
                const meta = getCategoryAccent(h.category);
                const isVerified = h.status === 'Verified';

                return (
                  <div
                    key={h.id}
                    className="flex items-center gap-3.5 px-3.5 py-3 hover:bg-[#F5F5F7]/80 dark:hover:bg-[#272A32]/65 transition"
                  >
                    <div className="takwim-apple-date-tile w-[54px] shrink-0 rounded-[15px] overflow-hidden text-center select-none">
                      <div
                        className={`${meta.tileBg} text-white text-[9px] font-extrabold uppercase tracking-[0.09em] py-[3px] leading-none`}
                      >
                        {p.monthShort}
                      </div>
                      <div className="bg-white dark:bg-[#242730] pt-1.5 pb-1 px-1">
                        <div className="takwim-sf-display text-[18px] font-bold leading-none terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {p.day}
                        </div>
                        <div className="text-[9.5px] font-semibold text-[#86868B] dark:text-[#9BA1AE] mt-0.5 leading-none">
                          {p.weekday}
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="takwim-sf-display text-[14px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                        {h.name}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${meta.pillBg}`}
                        >
                          {h.subType || meta.shortLabel}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            isVerified
                              ? 'bg-[#E9F7F0] text-[#245940] dark:bg-[#19352C] dark:text-[#A7F3D0]'
                              : 'bg-[#FEF3E6] text-[#9F5E32] dark:bg-[#3B2A1E] dark:text-[#FDBA74]'
                          }`}
                        >
                          {isVerified ? (
                            <Check className="w-2.5 h-2.5" />
                          ) : (
                            <AlertCircle className="w-2.5 h-2.5" />
                          )}
                          <span>{isVerified ? 'Sah' : 'Semak'}</span>
                        </span>
                      </div>
                    </div>

                    {h.url && (
                      <a
                        href={h.url}
                        target="_blank"
                        rel="noreferrer"
                        title={h.source || 'Sumber Rasmi'}
                        aria-label={`Sumber ${h.name}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/[0.04] dark:bg-white/[0.07] text-[#6E6E73] dark:text-[#9CA3AF] hover:bg-black/[0.08] dark:hover:bg-white/[0.14] hover:text-[#1D1D1F] dark:hover:text-white transition shrink-0"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* 4. BANDING (16 NEGERI RINGKAS & BERIKON) */}
      {activeTab === 'compare' && (
        <section
          style={{
            backdropFilter: 'blur(22px) saturate(155%)',
            WebkitBackdropFilter: 'blur(22px) saturate(155%)',
          }}
          className="rounded-[28px] bg-white/85 dark:bg-[#191C23]/90 border border-black/[0.06] dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_38px_-20px_rgba(15,23,42,0.2)] p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[13px] bg-[#EEF3FC] dark:bg-[#232F46] text-[#2C3E66] dark:text-[#93C5FD] border border-[#4E6799]/15 dark:border-white/[0.1] shrink-0">
                <Scale className="w-[18px] h-[18px]" />
              </span>
              <div>
                <h3 className="takwim-sf-display text-[16px] font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
                  Banding
                </h3>
                <div className="mt-0.5 flex items-center gap-2 text-[11px] font-semibold">
                  <span className="text-[#1F513A] dark:text-[#6EE7B7]">
                    {compareCounts.offCount} Cuti
                  </span>
                  <span className="text-[#6E6E73] dark:text-[#9CA3AF]">
                    {compareCounts.noneCount} Tidak
                  </span>
                </div>
              </div>
            </div>

            <label className="relative flex items-center sm:min-w-[230px]">
              <select
                value={effectiveFestival}
                onChange={(e) => onChangeCompareFestival(e.target.value)}
                className="w-full appearance-none pl-3.5 pr-8 py-2 rounded-full bg-black/[0.045] dark:bg-white/[0.07] border border-black/[0.06] dark:border-white/[0.1] text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none cursor-pointer"
              >
                {uniqueFestivalNames.map((name) => (
                  <option key={name} value={name} className="bg-white dark:bg-[#1E2026]">
                    {name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#86868B] absolute right-3 pointer-events-none" />
            </label>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-black/[0.045] dark:bg-white/[0.06]">
            {(
              [
                { id: 'all', label: '16 Negeri' },
                { id: 'holiday', label: `Cuti (${compareCounts.offCount})` },
                { id: 'none', label: `Tidak (${compareCounts.noneCount})` },
              ] as Array<{ id: CompareFilter; label: string }>
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCompareFilter(f.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer ${
                  compareFilter === f.id
                    ? 'bg-white dark:bg-[#2A2F3D] text-[#1D1D1F] dark:text-white shadow-xs'
                    : 'text-[#6E6E73] dark:text-[#9CA3AF]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {visibleCompareRows.map(({ state, isHol, isUnconfirmed, isKpm }) => {
              const isCurrent = state.id === currentState.id;

              const tileTone = isKpm
                ? 'bg-[#E9F7F4]/90 dark:bg-[#15312F]/75 border-[#0F766E]/20 dark:border-[#2DD4BF]/25'
                : isHol
                  ? 'bg-[#EEF8F2]/90 dark:bg-[#152E26]/75 border-[#2D6A4F]/20 dark:border-[#34D399]/25'
                  : isUnconfirmed
                    ? 'bg-[#FEF6EC]/90 dark:bg-[#342519]/70 border-[#D97706]/25 dark:border-[#F59E0B]/25'
                    : 'bg-black/[0.025] dark:bg-white/[0.035] border-black/[0.05] dark:border-white/[0.07]';

              const badgeTone = isKpm
                ? 'bg-[#0F766E] text-white dark:bg-[#2DD4BF] dark:text-[#0B2321]'
                : isHol
                  ? 'bg-[#21513B] text-white dark:bg-[#34D399] dark:text-[#0C2119]'
                  : isUnconfirmed
                    ? 'bg-[#D97706] text-white dark:bg-[#FBBF24] dark:text-[#2B1B09]'
                    : 'bg-black/[0.08] text-[#6E6E73] dark:bg-white/[0.1] dark:text-[#9CA3AF]';

              return (
                <div
                  key={state.id}
                  className={`rounded-[18px] p-3 border transition ${tileTone} ${
                    isCurrent ? 'ring-2 ring-[#2C3E66]/35 dark:ring-[#60A5FA]/40' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <p className="text-[12px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug truncate">
                      {state.name}
                    </p>
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${badgeTone}`}
                    >
                      {isKpm ? (
                        <GraduationCap className="w-3 h-3" />
                      ) : isHol ? (
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      ) : isUnconfirmed ? (
                        <AlertCircle className="w-3 h-3" />
                      ) : (
                        <Minus className="w-3 h-3" />
                      )}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-1">
                    <span
                      className={`text-[10.5px] font-semibold ${
                        isKpm
                          ? 'text-[#0F766E] dark:text-[#5EEAD4]'
                          : isHol
                            ? 'text-[#1F513A] dark:text-[#6EE7B7]'
                            : isUnconfirmed
                              ? 'text-[#9F5E32] dark:text-[#FDBA74]'
                              : 'text-[#86868B] dark:text-[#8E95A5]'
                      }`}
                    >
                      {isKpm ? 'KPM' : isHol ? 'Cuti' : isUnconfirmed ? 'Semak' : 'Tidak'}
                    </span>

                    <span className="text-[9.5px] font-semibold px-1.5 py-0.5 rounded-full bg-white/70 dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#9CA3AF]">
                      {state.group}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. LONG WEEKEND */}
      {activeTab === 'longweekend' && (
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-[12px] bg-[#FEF3E6] dark:bg-[#35261A] text-[#C26A2D] dark:text-[#FDBA74]">
                <Sparkles className="w-4 h-4" />
              </span>
              <h3 className="takwim-sf-display text-[16px] font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                Long Weekend
              </h3>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[11px] font-semibold terra-tabular text-[#424245] dark:text-[#D1D5DB]">
              {longWeekendOpportunities.length} Peluang
            </span>
          </div>

          {longWeekendOpportunities.length === 0 ? (
            <div className="takwim-agenda-group rounded-[26px] px-5 py-9 text-center">
              <p className="text-[13px] font-semibold text-[#6E6E73] dark:text-[#9CA3AF]">
                Tiada cadangan long weekend untuk tahun ini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {longWeekendOpportunities.map((op) => {
                const p = parseIsoParts(op.holidayDate);
                return (
                  <article
                    key={op.id}
                    className="rounded-[24px] bg-white/85 dark:bg-[#191C23]/90 border border-black/[0.06] dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_12px_26px_-18px_rgba(15,23,42,0.22)] p-4 flex items-start gap-3.5"
                  >
                    <div className="w-12 h-12 rounded-[16px] bg-gradient-to-b from-[#D98245] to-[#B65148] text-white flex flex-col items-center justify-center shrink-0 shadow-[0_8px_18px_-8px_rgba(182,81,72,0.6)] select-none">
                      <span className="takwim-sf-display text-[18px] font-bold leading-none terra-tabular">
                        {op.totalDays}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-[0.08em] opacity-90 mt-0.5">
                        Hari
                      </span>
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="takwim-sf-display text-[14px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                          {op.holiday}
                        </h4>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FEF3E6] dark:bg-[#35261A] text-[#B45E25] dark:text-[#FDBA74] text-[10px] font-bold terra-tabular shrink-0">
                          {p.day} {p.monthTitle}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#424245] dark:text-[#CBD5E1] leading-snug">
                        {op.tip}
                      </p>
                      <span className="inline-flex items-center text-[10.5px] font-semibold text-[#86868B] dark:text-[#8E95A5]">
                        {op.type}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* 6. KALKULATOR */}
      {activeTab === 'calculator' && (
        <section
          style={{
            backdropFilter: 'blur(22px) saturate(155%)',
            WebkitBackdropFilter: 'blur(22px) saturate(155%)',
          }}
          className="max-w-xl mx-auto rounded-[28px] bg-white/85 dark:bg-[#191C23]/90 border border-black/[0.06] dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_38px_-20px_rgba(15,23,42,0.2)] p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[13px] bg-[#FCEEEB] dark:bg-[#382120] text-[#B65148] dark:text-[#FCA5A5] border border-[#B65148]/15 dark:border-white/[0.1] shrink-0">
                <Calculator className="w-[18px] h-[18px]" />
              </span>
              <h3 className="takwim-sf-display text-[16px] font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                Kalkulator
              </h3>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-black/[0.045] dark:bg-white/[0.06]">
              {[
                { label: '30H', end: addDaysIso(calcStart || todayISO, 29) },
                { label: '90H', end: addDaysIso(calcStart || todayISO, 89) },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onChangeCalcEnd(preset.end)}
                  className="px-2.5 py-1 rounded-full text-[10.5px] font-semibold text-[#424245] dark:text-[#D1D5DB] hover:bg-white dark:hover:bg-[#2A2F3D] transition cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="rounded-[18px] bg-black/[0.035] dark:bg-white/[0.055] border border-black/[0.05] dark:border-white/[0.08] px-3 py-2 space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#86868B] block">
                Mula
              </span>
              <input
                type="date"
                value={calcStart}
                onChange={(e) => onChangeCalcStart(e.target.value)}
                className="w-full bg-transparent text-[12.5px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none"
              />
            </label>

            <label className="rounded-[18px] bg-black/[0.035] dark:bg-white/[0.055] border border-black/[0.05] dark:border-white/[0.08] px-3 py-2 space-y-0.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#86868B] block">
                Tamat
              </span>
              <input
                type="date"
                value={calcEnd}
                onChange={(e) => onChangeCalcEnd(e.target.value)}
                className="w-full bg-transparent text-[12.5px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none"
              />
            </label>
          </div>

          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden flex">
              <div style={{ width: `${workPct}%` }} className="bg-[#2C3E66] dark:bg-[#60A5FA]" />
              <div style={{ width: `${holPct}%` }} className="bg-[#B65148] dark:bg-[#F87171]" />
              <div style={{ width: `${wkndPct}%` }} className="bg-[#3D8B68] dark:bg-[#34D399]" />
            </div>
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#6E6E73] dark:text-[#9CA3AF]">
              <span>Jumlah {calcStats.total} hari</span>
              <span className="terra-tabular">{workPct}% kerja</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {[
              {
                label: 'Jumlah',
                value: calcStats.total,
                icon: Calendar,
                tone: 'bg-black/[0.035] dark:bg-white/[0.05] text-[#1D1D1F] dark:text-[#F5F5F7]',
                iconTone: 'text-[#6E6E73] dark:text-[#9CA3AF]',
              },
              {
                label: 'Bekerja',
                value: calcStats.working,
                icon: Briefcase,
                tone: 'bg-[#EEF3FC]/85 dark:bg-[#1E2A3D]/70 text-[#2C3E66] dark:text-[#BFDBFE]',
                iconTone: 'text-[#2C3E66] dark:text-[#93C5FD]',
              },
              {
                label: 'Sekolah',
                value: calcStats.school,
                icon: GraduationCap,
                tone: 'bg-[#E9F7F4]/85 dark:bg-[#16312E]/70 text-[#0F766E] dark:text-[#99F6E4]',
                iconTone: 'text-[#0F766E] dark:text-[#5EEAD4]',
              },
              {
                label: 'Cuti Umum',
                value: calcStats.holidays,
                icon: Flag,
                tone: 'bg-[#FCEEEB]/85 dark:bg-[#382120]/70 text-[#9B3E36] dark:text-[#FCA5A5]',
                iconTone: 'text-[#B65148] dark:text-[#F87171]',
              },
              {
                label: 'Hujung Minggu',
                value: calcStats.weekends,
                icon: Sun,
                tone: 'bg-[#EEF8F2]/85 dark:bg-[#152E26]/70 text-[#1F513A] dark:text-[#A7F3D0]',
                iconTone: 'text-[#2D6A4F] dark:text-[#6EE7B7]',
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`rounded-[20px] p-3.5 border border-black/[0.04] dark:border-white/[0.07] ${stat.tone}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold opacity-80">{stat.label}</span>
                    <Icon className={`w-3.5 h-3.5 ${stat.iconTone}`} />
                  </div>
                  <p className="takwim-sf-display text-[24px] font-bold leading-none terra-tabular mt-2">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
