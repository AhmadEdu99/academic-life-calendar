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

interface StateFlagMeta {
  code: string;
  background: string;
}

function getStateFlagMeta(state: MalaysiaStateItem): StateFlagMeta {
  const key = `${state.id} ${state.name}`.toLowerCase();

  if (key.includes('johor')) {
    return {
      code: 'JHR',
      background:
        'linear-gradient(90deg, #C8102E 0% 50%, transparent 50%) 0 0 / 100% 50% no-repeat, #002B7F',
    };
  }
  if (key.includes('kedah')) {
    return {
      code: 'KDH',
      background:
        'radial-gradient(circle at 30% 30%, #F4C430 0% 18%, #007A3D 19% 27%, #C8102E 28% 100%)',
    };
  }
  if (key.includes('kelantan')) {
    return {
      code: 'KTN',
      background:
        'radial-gradient(circle at 50% 50%, #FFFFFF 0% 24%, #D21034 25% 100%)',
    };
  }
  if (key.includes('melaka') || key.includes('malacca')) {
    return {
      code: 'MLK',
      background:
        'linear-gradient(90deg, #0032A0 0% 50%, transparent 50%) 0 0 / 100% 50% no-repeat, linear-gradient(180deg, #CE1126 0% 50%, #FFFFFF 50% 100%)',
    };
  }
  if (key.includes('sembilan')) {
    return {
      code: 'NSN',
      background:
        'linear-gradient(135deg, #171717 0% 24%, #CE1126 24% 44%, #FCD116 44% 100%)',
    };
  }
  if (key.includes('pahang')) {
    return {
      code: 'PHG',
      background:
        'linear-gradient(180deg, #FFFFFF 0% 50%, #171717 50% 100%)',
    };
  }
  if (key.includes('pinang') || key.includes('penang')) {
    return {
      code: 'PNG',
      background:
        'linear-gradient(90deg, #38B6FF 0% 34%, #FFFFFF 34% 66%, #FFD100 66% 100%)',
    };
  }
  if (key.includes('perak')) {
    return {
      code: 'PRK',
      background:
        'linear-gradient(180deg, #FFFFFF 0% 33%, #FFD100 33% 67%, #171717 67% 100%)',
    };
  }
  if (key.includes('perlis')) {
    return {
      code: 'PLS',
      background:
        'linear-gradient(180deg, #FFD100 0% 50%, #0038A8 50% 100%)',
    };
  }
  if (key.includes('sabah')) {
    return {
      code: 'SBH',
      background:
        'linear-gradient(90deg, #58B8F0 0% 48%, transparent 48%) 0 0 / 100% 48% no-repeat, linear-gradient(180deg, #0052B4 0% 34%, #FFFFFF 34% 67%, #CE1126 67% 100%)',
    };
  }
  if (key.includes('sarawak')) {
    return {
      code: 'SWK',
      background:
        'linear-gradient(135deg, #FFD100 0% 35%, #171717 35% 50%, #CE1126 50% 65%, #FFD100 65% 100%)',
    };
  }
  if (key.includes('selangor')) {
    return {
      code: 'SGR',
      background:
        'conic-gradient(#FFD100 0deg 90deg, #CE1126 90deg 180deg, #FFD100 180deg 270deg, #CE1126 270deg 360deg)',
    };
  }
  if (key.includes('terengganu')) {
    return {
      code: 'TRG',
      background:
        'radial-gradient(circle at 50% 50%, #171717 0% 54%, #FFFFFF 55% 100%)',
    };
  }
  if (key.includes('kuala lumpur') || key.includes('kl')) {
    return {
      code: 'KL',
      background:
        'linear-gradient(180deg, #CE1126 0% 14%, #FFFFFF 14% 26%, #0032A0 26% 74%, #FFFFFF 74% 86%, #CE1126 86% 100%)',
    };
  }
  if (key.includes('labuan')) {
    return {
      code: 'LBN',
      background:
        'linear-gradient(180deg, #CE1126 0% 33%, #FFFFFF 33% 67%, #0032A0 67% 100%)',
    };
  }
  if (key.includes('putrajaya')) {
    return {
      code: 'PJY',
      background:
        'linear-gradient(90deg, #0032A0 0% 25%, #FFD100 25% 75%, #0032A0 75% 100%)',
    };
  }

  return {
    code: state.name.slice(0, 3).toUpperCase(),
    background: 'linear-gradient(135deg, #0032A0 0%, #CE1126 50%, #FFD100 100%)',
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
  const [selectedCompareStateId, setSelectedCompareStateId] = useState<string | null>(null);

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

  const selectedCompareItem = useMemo(
    () => compareRows.find((r) => r.state.id === selectedCompareStateId) || null,
    [compareRows, selectedCompareStateId]
  );

  const compareHoneycombRows = useMemo(() => {
    const rows: Array<typeof compareRows> = [];
    for (let i = 0; i < compareRows.length; i += 4) {
      rows.push(compareRows.slice(i, i + 4));
    }
    return rows;
  }, [compareRows]);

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
      {/* HEADER */}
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
          <div className="rounded-[28px] bg-[#F2F3F6] dark:bg-[#1A1D24] border border-[#E2E5EC] dark:border-[#2E323C] shadow-[0_14px_32px_-20px_rgba(15,23,42,0.18)] p-5 sm:p-6 space-y-5">
            {/* Tajuk Utama Besar */}
            <div className="text-center space-y-1">
              <h3 className="takwim-sf-display text-[26px] sm:text-[30px] font-bold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
                Hari Ini Cuti?
              </h3>
              <p className="text-[12px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9CA3AF]">
                {formatDisplayDate(checkerDate)}
              </p>
            </div>

            {/* Kad Keputusan (Hijau Estetik untuk Cuti, Merah Estetik untuk Bekerja/Sekolah) */}
            <div
              className={`rounded-[22px] border px-4 pt-9 pb-5 text-center space-y-3 transition-colors duration-200 ${
                checkerIsOff
                  ? 'bg-[#E7F3EC] dark:bg-[#162C23] border-[#C5E0D0] dark:border-[#284E3E]'
                  : 'bg-[#F6E9E8] dark:bg-[#2E1B1D] border-[#E6C7C4] dark:border-[#4F2D30]'
              }`}
            >
              {/* Emoji Kekal di Tengah + Ruangan Chat iMessage Putih Timbul di Atas Kanan */}
              <div className="flex justify-center">
                <div className="relative inline-flex items-center justify-center">
                  <div
                    role="img"
                    aria-label={checkerIsOff ? 'Cuti gembira' : 'Hari bekerja atau sekolah sedih'}
                    className={`w-16 h-16 rounded-[22px] border flex items-center justify-center text-[36px] leading-none select-none transition-colors ${
                      checkerIsOff
                        ? 'bg-[#D7EAE0] dark:bg-[#1F3C30] border-[#21513B]/10 dark:border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_18px_-10px_rgba(20,60,42,0.28)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_22px_-10px_rgba(0,0,0,0.45)]'
                        : 'bg-[#ECD7D5] dark:bg-[#3D2427] border-[#9B3E36]/10 dark:border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_8px_18px_-10px_rgba(95,32,28,0.25)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_22px_-10px_rgba(0,0,0,0.45)]'
                    }`}
                  >
                    {checkerIsOff ? '😄' : '😔'}
                  </div>

                  {/* Ruangan Chat Gaya iMessage Putih (Atas Kanan & Timbul Sedikit Atas Emoji) */}
                  <div className="absolute -top-6 left-[52%] sm:left-[62%] z-20 pointer-events-none select-none">
                    <div className="relative bg-white text-[#1D1D1F] px-3 py-1.5 rounded-[16px] rounded-bl-[5px] shadow-[0_8px_20px_-6px_rgba(0,0,0,0.22),0_2px_6px_-2px_rgba(0,0,0,0.08)] border border-black/[0.05]">
                      <p className="text-[11.5px] sm:text-[12px] font-semibold tracking-[-0.015em] leading-snug whitespace-nowrap">
                        {checkerIsOff ? 'Okay jom zus!' : 'Buat-buat tak nampak.'}
                      </p>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        className="absolute -bottom-[1px] -left-[5px] w-3 h-3 text-white fill-current"
                      >
                        <path d="M12 0v12H0c4.8 0 7.2-3.4 7.6-8.4L12 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-[0.06em] ${
                    checkerIsOff
                      ? 'bg-[#21513B] text-white dark:bg-[#34D399] dark:text-[#0C2119]'
                      : 'bg-[#A6443C] text-white dark:bg-[#F87171] dark:text-[#2A0E10]'
                  }`}
                >
                  {checkerResult.verdict}
                </span>

                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    checkerResult.status === 'Verified'
                      ? 'bg-white/80 text-[#245940] dark:bg-white/[0.1] dark:text-[#A7F3D0]'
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

              <h4 className="takwim-sf-display text-[20px] sm:text-[22px] font-bold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                {checkerResult.title}
              </h4>

              {checkerResult.source && (
                <div
                  className={`pt-2 border-t flex items-center justify-center gap-2 text-[10.5px] ${
                    checkerIsOff
                      ? 'border-[#21513B]/10 dark:border-white/[0.08]'
                      : 'border-[#9B3E36]/12 dark:border-white/[0.08]'
                  }`}
                >
                  <span className="font-medium text-[#5B6460] dark:text-[#B5BDC9] truncate">
                    {checkerResult.source}
                  </span>
                  {checkerResult.url && (
                    <a
                      href={checkerResult.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1 font-semibold hover:underline shrink-0 ${
                        checkerIsOff
                          ? 'text-[#1F513A] dark:text-[#6EE7B7]'
                          : 'text-[#9B3E36] dark:text-[#FCA5A5]'
                      }`}
                    >
                      <span>Sumber</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Pemilih Tarikh & Negeri */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-[16px] bg-[#E6E8EE] dark:bg-[#232731] border border-[#D9DCE4] dark:border-[#323744]">
                <Calendar className="w-4 h-4 text-[#6E6E73] dark:text-[#9CA3AF] shrink-0" />
                <input
                  type="date"
                  value={checkerDate}
                  onChange={(e) => onChangeCheckerDate(e.target.value)}
                  className="w-full bg-transparent text-[12.5px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none"
                />
              </label>

              <label className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-[16px] bg-[#E6E8EE] dark:bg-[#232731] border border-[#D9DCE4] dark:border-[#323744]">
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

      {/* 4. BANDING (APPLE WATCH HONEYCOMB 16 NEGERI) */}
      {activeTab === 'compare' && (
        <section className="max-w-xl mx-auto rounded-[30px] bg-[#F2F3F6] dark:bg-[#1A1D24] border border-[#E2E5EC] dark:border-[#2E323C] shadow-[0_14px_34px_-22px_rgba(15,23,42,0.2)] p-5 sm:p-6 space-y-5">
          {/* Tajuk + Pemilih Perayaan */}
          <div className="text-center space-y-3">
            <h3 className="takwim-sf-display text-[24px] sm:text-[28px] font-bold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
              Negeri mana yang cuti?{' '}
              <span aria-hidden="true" className="inline-block align-baseline">
                🤔
              </span>
            </h3>

            <div className="flex justify-center">
              <label className="relative inline-flex items-center w-full max-w-[280px]">
                <select
                  value={effectiveFestival}
                  onChange={(e) => {
                    onChangeCompareFestival(e.target.value);
                    setSelectedCompareStateId(null);
                  }}
                  className="w-full appearance-none pl-4 pr-9 py-2.5 rounded-full bg-white dark:bg-[#232731] border border-black/[0.07] dark:border-white/[0.1] shadow-[0_6px_16px_-10px_rgba(15,23,42,0.18)] text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] text-center focus:outline-none cursor-pointer"
                >
                  {uniqueFestivalNames.map((name) => (
                    <option key={name} value={name} className="bg-white dark:bg-[#1E2026]">
                      {name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#86868B] absolute right-3.5 pointer-events-none" />
              </label>
            </div>
          </div>

          {/* Apple Watch Honeycomb Cluster (Bulat-bulat Kecil, Ditekan Baru Besar) */}
          <div className="rounded-[26px] bg-[#E8EBF1]/80 dark:bg-[#14171D] border border-black/[0.05] dark:border-white/[0.07] px-3 py-6 sm:px-5 sm:py-7">
            <div className="flex flex-col items-center gap-3 sm:gap-3.5">
              {compareHoneycombRows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className={`flex items-center justify-center gap-3 sm:gap-4 ${
                    rowIndex % 2 === 0
                      ? '-translate-x-2.5 sm:-translate-x-3.5'
                      : 'translate-x-2.5 sm:translate-x-3.5'
                  }`}
                >
                  {row.map(({ state, isHol, isUnconfirmed, isKpm }) => {
                    const flag = getStateFlagMeta(state);
                    const isSelected = selectedCompareStateId === state.id;
                    const isOff = isHol || isKpm;

                    const ringClass = isKpm
                      ? 'ring-[2.5px] ring-[#14B8A6] ring-offset-2 ring-offset-[#E8EBF1] dark:ring-offset-[#14171D]'
                      : isHol
                        ? 'ring-[2.5px] ring-[#10B981] ring-offset-2 ring-offset-[#E8EBF1] dark:ring-offset-[#14171D]'
                        : isUnconfirmed
                          ? 'ring-2 ring-[#F59E0B] ring-offset-2 ring-offset-[#E8EBF1] dark:ring-offset-[#14171D]'
                          : 'ring-1 ring-black/[0.14] dark:ring-white/[0.14]';

                    return (
                      <button
                        key={state.id}
                        type="button"
                        onClick={() =>
                          setSelectedCompareStateId((prev) =>
                            prev === state.id ? null : state.id
                          )
                        }
                        aria-pressed={isSelected}
                        aria-label={`${state.name}: ${
                          isKpm
                            ? 'Cuti Tambahan KPM'
                            : isHol
                              ? 'Cuti'
                              : isUnconfirmed
                                ? 'Belum Disahkan'
                                : 'Tidak Bercuti'
                        }`}
                        style={{
                          transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                        }}
                        className={`relative w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] rounded-full cursor-pointer select-none transition-all duration-300 focus:outline-none ${ringClass} ${
                          isSelected
                            ? 'scale-[1.34] z-30 opacity-100 saturate-100 shadow-[0_18px_32px_-8px_rgba(0,0,0,0.42)]'
                            : isOff || isUnconfirmed
                              ? 'scale-100 z-10 opacity-100 hover:scale-[1.1] shadow-[0_8px_18px_-10px_rgba(15,23,42,0.35)]'
                              : 'scale-[0.92] z-10 opacity-45 saturate-[0.35] hover:opacity-80 hover:scale-100'
                        }`}
                      >
                        {/* Corak Warna Bendera Rasmi Negeri / Wilayah */}
                        <span
                          aria-hidden="true"
                          style={{ background: flag.background }}
                          className="absolute inset-0 rounded-full overflow-hidden"
                        >
                          <span
                            className="absolute inset-0 rounded-full"
                            style={{
                              background:
                                'radial-gradient(circle at 30% 22%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.08) 38%, rgba(0,0,0,0.16) 100%)',
                            }}
                          />
                        </span>

                        {/* Kod Ringkas Negeri di Tengah Bulatan */}
                        <span className="relative z-10 inline-flex items-center justify-center px-1.5 py-[2px] rounded-full bg-black/55 backdrop-blur-[4px] border border-white/25 text-white text-[10px] sm:text-[11px] font-bold tracking-[0.03em] leading-none shadow-xs">
                          {flag.code}
                        </span>

                        {/* Penanda Mikro Status Cuti / Semak */}
                        {isOff && (
                          <span
                            aria-hidden="true"
                            className={`absolute -bottom-0.5 -right-0.5 z-20 w-[18px] h-[18px] rounded-full border-2 border-[#E8EBF1] dark:border-[#14171D] flex items-center justify-center text-white shadow-xs ${
                              isKpm ? 'bg-[#0F766E]' : 'bg-[#10B981]'
                            }`}
                          >
                            {isKpm ? (
                              <GraduationCap className="w-2.5 h-2.5" />
                            ) : (
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            )}
                          </span>
                        )}

                        {!isOff && isUnconfirmed && (
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-0.5 -right-0.5 z-20 w-[18px] h-[18px] rounded-full border-2 border-[#E8EBF1] dark:border-[#14171D] bg-[#F59E0B] flex items-center justify-center text-white shadow-xs"
                          >
                            <AlertCircle className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Kad Fokus Apple Watch Apabila Bulatan Ditekan */}
          {selectedCompareItem ? (() => {
            const { state, isHol, isUnconfirmed, isKpm } = selectedCompareItem;
            const flag = getStateFlagMeta(state);
            const isOff = isHol || isKpm;

            return (
              <div className="rounded-[22px] bg-white dark:bg-[#232731] border border-black/[0.06] dark:border-white/[0.1] shadow-[0_12px_26px_-14px_rgba(15,23,42,0.22)] px-4 py-3.5 flex items-center gap-3.5">
                <div
                  style={{ background: flag.background }}
                  className={`relative w-12 h-12 rounded-full shrink-0 overflow-hidden shadow-sm ${
                    isKpm
                      ? 'ring-2 ring-[#14B8A6] ring-offset-2 ring-offset-white dark:ring-offset-[#232731]'
                      : isHol
                        ? 'ring-2 ring-[#10B981] ring-offset-2 ring-offset-white dark:ring-offset-[#232731]'
                        : isUnconfirmed
                          ? 'ring-2 ring-[#F59E0B] ring-offset-2 ring-offset-white dark:ring-offset-[#232731]'
                          : 'ring-1 ring-black/15 dark:ring-white/15'
                  }`}
                >
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 22%, rgba(255,255,255,0.38) 0%, transparent 55%, rgba(0,0,0,0.14) 100%)',
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="takwim-sf-display text-[15px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                      {state.name}
                    </p>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#9CA3AF] shrink-0">
                      Kump. {state.group}
                    </span>
                  </div>
                  <p
                    className={`mt-0.5 text-[12px] font-semibold ${
                      isKpm
                        ? 'text-[#0F766E] dark:text-[#5EEAD4]'
                        : isHol
                          ? 'text-[#1F513A] dark:text-[#6EE7B7]'
                          : isUnconfirmed
                            ? 'text-[#B45309] dark:text-[#FBBF24]'
                            : 'text-[#86868B] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {isKpm
                      ? 'Cuti Tambahan KPM'
                      : isHol
                        ? 'Cuti Umum'
                        : isUnconfirmed
                          ? 'Belum Disahkan'
                          : 'Tidak Bercuti'}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 ${
                    isOff
                      ? 'bg-[#E7F3EC] text-[#1F513A] dark:bg-[#17352B] dark:text-[#6EE7B7]'
                      : isUnconfirmed
                        ? 'bg-[#FEF3E6] text-[#B45309] dark:bg-[#3B2A1E] dark:text-[#FBBF24]'
                        : 'bg-[#F6E9E8] text-[#9B3E36] dark:bg-[#382120] dark:text-[#FCA5A5]'
                  }`}
                >
                  {isKpm ? (
                    <GraduationCap className="w-4 h-4" />
                  ) : isHol ? (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  ) : isUnconfirmed ? (
                    <AlertCircle className="w-4 h-4" />
                  ) : (
                    <X className="w-4 h-4" />
                  )}
                </span>
              </div>
            );
          })() : (
            <p className="text-center text-[11.5px] font-medium text-[#86868B] dark:text-[#8E95A5]">
              Ketik mana-mana bulatan negeri untuk besarkan
            </p>
          )}

          {/* Petunjuk Cuti atau Tidak */}
          <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-semibold text-[#424245] dark:text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] ring-2 ring-[#10B981]/25" />
              <span>Cuti</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0F766E] ring-2 ring-[#14B8A6]/25" />
              <span>Cuti KPM</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#86868B] dark:text-[#8E95A5]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#9CA3AF]/50 ring-1 ring-black/15 dark:ring-white/20" />
              <span>Tidak Cuti</span>
            </span>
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
