import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Pause,
  Play,
  Plus,
} from 'lucide-react';

export interface ScheduleFeedItem {
  id: string;
  title: string;
  startDate: string;
  endDate?: string;
  startTime?: string;
  location?: string;
  category: string;
  sourceType?: string;
  notes?: string;
}

interface CurrentMonthAutoFeedProps {
  items: ScheduleFeedItem[];
  todayISO: string;
  selectedYear: number;
  categories: Record<string, { color?: string; bg?: string; dot?: string }>;
  onSelectDate: (isoDate: string) => void;
  onOpenCalendar: () => void;
  onAddEvent: () => void;
}

const MONTHS_MY = [
  'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
  'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember',
];
const DAYS_MY = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];

function parseISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function daysDiff(fromISO: string, toISO: string): number {
  const a = parseISO(fromISO).getTime();
  const b = parseISO(toISO).getTime();
  return Math.round((b - a) / 86400000);
}

function formatShortDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${(MONTHS_MY[(m || 1) - 1] || '').slice(0, 3)} ${y}`;
}

function getAccentColor(sourceType?: string, category?: string): string {
  if (sourceType === 'holiday' || category === 'Cuti Umum') return '#CB8654';
  if (sourceType === 'school_break' || category === 'Akademik') return '#7C4A2D';
  if (sourceType === 'vacation' || category === 'Percutian') return '#7E8E64';
  if (sourceType === 'flight' || category === 'Penerbangan') return '#B65148';
  if (sourceType === 'payday' || category === 'Gaji') return '#5B7C6A';
  return '#7C4A2D';
}

export const CurrentMonthAutoFeed: React.FC<CurrentMonthAutoFeedProps> = ({
  items,
  todayISO,
  selectedYear,
  categories,
  onSelectDate,
  onOpenCalendar,
  onAddEvent,
}) => {
  const initialYM = useMemo(() => {
    const nowYM = todayISO.slice(0, 7);
    if (items.some((it) => it.startDate.startsWith(nowYM))) return nowYM;
    const sameMonthSelectedYear = `${selectedYear}-${todayISO.slice(5, 7)}`;
    if (items.some((it) => it.startDate.startsWith(sameMonthSelectedYear))) {
      return sameMonthSelectedYear;
    }
    const sorted = [...items].sort((a, b) => a.startDate.localeCompare(b.startDate));
    const upcoming = sorted.find((it) => (it.endDate || it.startDate) >= todayISO);
    if (upcoming) return upcoming.startDate.slice(0, 7);
    if (sorted.length > 0) return sorted[0].startDate.slice(0, 7);
    return `${selectedYear}-01`;
  }, [items, todayISO, selectedYear]);

  const [activeYM, setActiveYM] = useState<string>(initialYM);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [phase, setPhase] = useState<'enter' | 'visible' | 'exit'>('enter');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [showAll, setShowAll] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef<boolean>(false);

  const stepItemManual = (delta: number) => {
    if (monthItems.length <= 1) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('exit');
    timerRef.current = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + delta + monthItems.length) % monthItems.length);
      setPhase('enter');
    }, 320);
  };

  useEffect(() => {
    setActiveYM(initialYM);
  }, [initialYM]);

  const monthItems = useMemo(() => {
    return items
      .filter((it) => {
        const startYM = it.startDate.slice(0, 7);
        const endYM = (it.endDate || it.startDate).slice(0, 7);
        return startYM === activeYM || endYM === activeYM || (startYM < activeYM && endYM > activeYM);
      })
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [items, activeYM]);

  useEffect(() => {
    setActiveIndex(0);
    setPhase('enter');
  }, [activeYM, monthItems.length]);

  const shiftMonth = (delta: number) => {
    const [y, m] = activeYM.split('-').map(Number);
    const next = new Date(y, (m || 1) - 1 + delta, 1);
    const ny = next.getFullYear();
    const nm = String(next.getMonth() + 1).padStart(2, '0');
    setActiveYM(`${ny}-${nm}`);
  };

  const jumpToIndex = (targetIdx: number) => {
    if (targetIdx === activeIndex || monthItems.length <= 1) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('exit');
    timerRef.current = window.setTimeout(() => {
      setActiveIndex(targetIdx);
      setPhase('enter');
    }, 420);
  };

  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (monthItems.length === 0) return;

    if (phase === 'enter') {
      timerRef.current = window.setTimeout(() => {
        setPhase('visible');
      }, 560);
    } else if (phase === 'visible') {
      if (monthItems.length <= 1 || isPaused || isHovered) return;
      timerRef.current = window.setTimeout(() => {
        setPhase('exit');
      }, 3600);
    } else if (phase === 'exit') {
      timerRef.current = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % monthItems.length);
        setPhase('enter');
      }, 430);
    }

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [phase, monthItems.length, isPaused, isHovered]);

  const [dispYear, dispMonth] = activeYM.split('-').map(Number);
  const monthLabel = MONTHS_MY[(dispMonth || 1) - 1] || '';
  const currentItem = monthItems[activeIndex] || monthItems[0] || null;

  const renderCountdown = (item: ScheduleFeedItem) => {
    const diff = daysDiff(todayISO, item.startDate);
    if (diff === 0) return 'Hari ini';
    if (diff === 1) return 'Esok';
    if (diff > 1) return `${diff} hari lagi`;
    if ((item.endDate || item.startDate) >= todayISO) return 'Sedang berlangsung';
    return 'Selesai';
  };

  return (
    <section className="terra-card overflow-hidden">
      <div
        className="px-4 py-3.5 border-b flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--terra-border)' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="hidden lg:flex relative h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7C4A2D] opacity-60" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7C4A2D]" />
          </span>
          <div className="min-w-0">
            <h2 className="takwim-sf-display text-sm sm:text-base font-bold tracking-tight truncate" style={{ color: 'var(--terra-text)' }}>
              Jadual Bulan Semasa
            </h2>
            <div className="flex items-center gap-1 mt-0.5">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Bulan sebelumnya"
                className="hidden lg:inline-flex p-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" style={{ color: 'var(--terra-muted)' }} />
              </button>
              <span className="text-[11px] font-semibold terra-tabular" style={{ color: 'var(--terra-muted)' }}>
                {monthLabel} {dispYear}
              </span>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Bulan seterusnya"
                className="hidden lg:inline-flex p-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" style={{ color: 'var(--terra-muted)' }} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {monthItems.length > 1 && (
            <>
              <span
                className="hidden lg:inline-flex text-[11px] font-bold px-2 py-1 rounded-full terra-tabular"
                style={{
                  backgroundColor: 'var(--terra-surface-2)',
                  color: 'var(--terra-muted)',
                }}
              >
                {activeIndex + 1}/{monthItems.length}
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Mainkan automatik' : 'Jeda automatik'}
                className="hidden lg:inline-flex p-1.5 rounded-full border hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
                style={{ borderColor: 'var(--terra-border)', color: 'var(--terra-text)' }}
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onOpenCalendar}
            className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#7C4A2D] dark:text-[#DF9B80] pl-1 cursor-pointer"
          >
            <span>Kalendar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        className="p-4 sm:p-5"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={(e) => {
          setIsHovered(true);
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
          didSwipeRef.current = false;
        }}
        onTouchEnd={(e) => {
          setIsHovered(false);
          const startX = touchStartXRef.current;
          const endX = e.changedTouches[0]?.clientX ?? null;
          touchStartXRef.current = null;
          if (startX !== null && endX !== null) {
            const diffX = endX - startX;
            if (Math.abs(diffX) > 36) {
              didSwipeRef.current = true;
              stepItemManual(diffX < 0 ? 1 : -1);
            }
          }
        }}
      >
        {!currentItem ? (
          <div
            className="rounded-2xl border border-dashed p-6 text-center space-y-2"
            style={{ borderColor: 'var(--terra-border)' }}
          >
            <Calendar className="w-6 h-6 mx-auto opacity-50" style={{ color: 'var(--terra-muted)' }} />
            <p className="text-xs font-semibold" style={{ color: 'var(--terra-muted)' }}>
              Tiada jadual direkodkan untuk {monthLabel} {dispYear}.
            </p>
            <button
              type="button"
              onClick={onAddEvent}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7C4A2D] dark:text-[#DF9B80] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah Acara
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            <div className="takwim-popup-stage relative overflow-hidden min-h-[126px] sm:min-h-[132px] flex items-center">
              {(() => {
                const [, mNum, dNum] = currentItem.startDate.split('-').map(Number);
                const monthShort = (MONTHS_MY[(mNum || 1) - 1] || '').slice(0, 3);
                const dayName = DAYS_MY[parseISO(currentItem.startDate).getDay()] || '';
                const accent = getAccentColor(currentItem.sourceType, currentItem.category);
                const animClass =
                  phase === 'enter'
                    ? 'takwim-popup-enter'
                    : phase === 'exit'
                    ? 'takwim-popup-exit'
                    : 'takwim-popup-visible';

                return (
                  <button
                    key={`${currentItem.id}-${activeIndex}`}
                    type="button"
                    onClick={() => {
                      if (didSwipeRef.current) {
                        didSwipeRef.current = false;
                        return;
                      }
                      onSelectDate(currentItem.startDate);
                    }}
                    className={`${animClass} w-full text-left relative overflow-hidden rounded-2xl border p-4 sm:p-4.5 shadow-sm hover:shadow-md transition-shadow cursor-pointer`}
                    style={{
                      backgroundColor: 'var(--terra-surface-2)',
                      borderColor: 'var(--terra-border)',
                    }}
                  >
                    <span
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full"
                      style={{ backgroundColor: accent }}
                    />

                    <div className="flex items-center gap-3.5 pl-2">
                      <div
                        className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 border shadow-xs terra-tabular"
                        style={{
                          backgroundColor: 'var(--terra-surface)',
                          borderColor: 'var(--terra-border)',
                        }}
                      >
                        <span className="text-[10px] font-extrabold uppercase tracking-wider leading-none" style={{ color: accent }}>
                          {monthShort}
                        </span>
                        <span className="text-xl font-extrabold leading-tight mt-0.5" style={{ color: 'var(--terra-text)' }}>
                          {String(dNum || '').padStart(2, '0')}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              categories[currentItem.category]?.bg || 'bg-[#7C4A2D]/10 text-[#7C4A2D]'
                            }`}
                          >
                            {currentItem.category}
                          </span>
                          <span className="text-[10px] font-semibold terra-tabular" style={{ color: 'var(--terra-muted)' }}>
                            • {renderCountdown(currentItem)}
                          </span>
                        </div>

                        <p className="text-sm sm:text-base font-bold leading-snug line-clamp-2" style={{ color: 'var(--terra-text)' }}>
                          {currentItem.title}
                        </p>

                        <p className="text-[11px] truncate terra-tabular" style={{ color: 'var(--terra-muted)' }}>
                          {dayName}
                          {currentItem.endDate && currentItem.endDate !== currentItem.startDate
                            ? ` – ${formatShortDate(currentItem.endDate)}`
                            : ''}
                          {currentItem.startTime ? ` • ${currentItem.startTime}` : ''}
                          {currentItem.location ? ` • ${currentItem.location}` : ''}
                        </p>
                      </div>
                    </div>

                    {monthItems.length > 1 && phase === 'visible' && !isPaused && !isHovered && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-black/5 dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full takwim-progress-bar origin-left"
                          style={{ backgroundColor: accent }}
                        />
                      </div>
                    )}
                  </button>
                );
              })()}
            </div>

            <div className="hidden lg:flex items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-1.5 overflow-x-auto terra-no-scrollbar py-1">
                {monthItems.slice(0, 10).map((it, idx) => (
                  <button
                    key={it.id}
                    type="button"
                    aria-label={`Papar jadual ${idx + 1}`}
                    onClick={() => jumpToIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[#7C4A2D] dark:bg-[#DF9B80]'
                        : 'w-1.5 bg-black/15 dark:bg-white/20 hover:bg-black/30'
                    }`}
                  />
                ))}
                {monthItems.length > 10 && (
                  <span className="text-[10px] font-semibold pl-1" style={{ color: 'var(--terra-muted)' }}>
                    +{monthItems.length - 10}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowAll((s) => !s)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#7C4A2D] dark:text-[#DF9B80] shrink-0 cursor-pointer"
              >
                <span>{showAll ? 'Tutup senarai' : `Semua (${monthItems.length})`}</span>
                {showAll ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {showAll && (
              <div
                className="hidden lg:block rounded-2xl border divide-y overflow-hidden terra-animate-in"
                style={{ borderColor: 'var(--terra-border)' }}
              >
                {monthItems.map((it, idx) => {
                  const [, mNum, dNum] = it.startDate.split('-').map(Number);
                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => onSelectDate(it.startDate)}
                      className={`w-full text-left px-3.5 py-2.5 flex items-center gap-3 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition cursor-pointer ${
                        idx === activeIndex ? 'bg-[#7C4A2D]/[0.06] dark:bg-[#DF9B80]/[0.08]' : ''
                      }`}
                    >
                      <span className="text-xs font-extrabold w-12 shrink-0 terra-tabular text-[#7C4A2D] dark:text-[#DF9B80]">
                        {String(dNum || '').padStart(2, '0')} {(MONTHS_MY[(mNum || 1) - 1] || '').slice(0, 3)}
                      </span>
                      <span className="text-xs font-semibold flex-1 truncate" style={{ color: 'var(--terra-text)' }}>
                        {it.title}
                      </span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${categories[it.category]?.bg || ''}`}>
                        {it.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
