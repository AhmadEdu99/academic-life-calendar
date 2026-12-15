import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, GraduationCap, Plus } from 'lucide-react';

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
    const duration = 680;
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

interface BubbleItemConfig {
  id: string;
  value: number;
  unit: string;
  marqueeText: string;
  accentClass: string;
  tintClass: string;
  anchorX: number;
  anchorY: number;
  phase: number;
}

interface BubblePhysicsBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
}

const TakwimBubbleStats: React.FC<{
  totalSchoolDays: number;
  totalSchoolWeeks: number;
  remainingSchoolDays: number;
  totalBreakDays: number;
  totalBreakWeeks: number;
  additionalCount: number;
}> = ({
  totalSchoolDays,
  totalSchoolWeeks,
  remainingSchoolDays,
  totalBreakDays,
  totalBreakWeeks,
  additionalCount,
}) => {
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const bubbleRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -999, y: -999, active: false });
  const sizeRef = useRef<{ w: number; h: number; r: number }>({ w: 360, h: 276, r: 58 });
  const bodiesRef = useRef<BubblePhysicsBody[]>([]);
  const [bubbleDiameter, setBubbleDiameter] = useState(116);

  const bubbles: BubbleItemConfig[] = useMemo(
    () => [
      {
        id: 'school',
        value: totalSchoolDays,
        unit: 'hari',
        marqueeText: `PERSEKOLAHAN · ${totalSchoolWeeks} MINGGU · `,
        accentClass: 'text-[#B65148] dark:text-[#F4B8B0]',
        tintClass: 'takwim-stat-bubble-terracotta',
        anchorX: 0.27,
        anchorY: 0.30,
        phase: 0.4,
      },
      {
        id: 'remaining',
        value: remainingSchoolDays,
        unit: 'hari',
        marqueeText: 'BAKI SEKOLAH · SESI 2027 · ',
        accentClass: 'text-[#B45309] dark:text-[#FCD34D]',
        tintClass: 'takwim-stat-bubble-amber',
        anchorX: 0.73,
        anchorY: 0.30,
        phase: 1.9,
      },
      {
        id: 'breaks',
        value: totalBreakDays,
        unit: 'hari',
        marqueeText: `CUTI PENGGAL · ${totalBreakWeeks} MINGGU · `,
        accentClass: 'text-[#3D6147] dark:text-[#A9CEB1]',
        tintClass: 'takwim-stat-bubble-sage',
        anchorX: 0.27,
        anchorY: 0.72,
        phase: 3.4,
      },
      {
        id: 'additional',
        value: additionalCount,
        unit: 'hari',
        marqueeText: 'CUTI TAMBAHAN KPM · ',
        accentClass: 'text-[#0F766E] dark:text-[#99F6E4]',
        tintClass: 'takwim-stat-bubble-teal',
        anchorX: 0.73,
        anchorY: 0.72,
        phase: 4.9,
      },
    ],
    [totalSchoolDays, totalSchoolWeeks, remainingSchoolDays, totalBreakDays, totalBreakWeeks, additionalCount]
  );

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const updateBounds = () => {
      const rect = arena.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = Math.max(250, rect.height);
      const diameter = Math.round(Math.max(112, Math.min(134, Math.min(w * 0.38, h * 0.45))));
      const r = diameter / 2;
      sizeRef.current = { w, h, r };
      setBubbleDiameter(diameter);

      if (bodiesRef.current.length !== bubbles.length) {
        bodiesRef.current = bubbles.map((b) => ({
          x: b.anchorX * w,
          y: b.anchorY * h,
          vx: 0,
          vy: 0,
          scale: 1,
        }));
      }
    };

    updateBounds();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateBounds) : null;
    if (ro) ro.observe(arena);

    let rafId = 0;
    const step = (now: number) => {
      const { w, h, r } = sizeRef.current;
      const bodies = bodiesRef.current;
      const pad = 10;
      const t = now * 0.0014;
      const ptr = pointerRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const cfg = bubbles[i];
        if (!cfg) continue;

        const targetX = cfg.anchorX * w + Math.cos(t + cfg.phase) * 9;
        const targetY = cfg.anchorY * h + Math.sin(t * 1.15 + cfg.phase) * 8;

        b.vx += (targetX - b.x) * 0.011;
        b.vy += (targetY - b.y) * 0.011;

        if (ptr.active) {
          const dx = b.x - ptr.x;
          const dy = b.y - ptr.y;
          const dist = Math.hypot(dx, dy);
          const triggerDist = r * 2.05;
          if (dist < triggerDist) {
            const safeDist = Math.max(dist, 1);
            const force = ((triggerDist - dist) / triggerDist) * 4.4;
            const nx = dist < 4 ? Math.cos(cfg.phase + t * 4) : dx / safeDist;
            const ny = dist < 4 ? Math.sin(cfg.phase + t * 4) : dy / safeDist;
            b.vx += nx * force;
            b.vy += ny * force;
            b.scale = Math.min(1.09, b.scale + 0.035);
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          const minDist = r * 2 + 8;
          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;
            a.vx -= nx * 0.65;
            a.vy -= ny * 0.65;
            b.vx += nx * 0.65;
            b.vy += ny * 0.65;
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.vx *= 0.89;
        b.vy *= 0.89;
        b.x += b.vx;
        b.y += b.vy;
        b.scale += (1 - b.scale) * 0.14;

        if (b.x < r + pad) {
          b.x = r + pad;
          b.vx = Math.abs(b.vx) * 0.72;
        } else if (b.x > w - r - pad) {
          b.x = w - r - pad;
          b.vx = -Math.abs(b.vx) * 0.72;
        }

        if (b.y < r + pad) {
          b.y = r + pad;
          b.vy = Math.abs(b.vy) * 0.72;
        } else if (b.y > h - r - pad) {
          b.y = h - r - pad;
          b.vy = -Math.abs(b.vy) * 0.72;
        }

        const el = bubbleRefs.current[i];
        if (el) {
          const tx = (b.x - r).toFixed(1);
          const ty = (b.y - r).toFixed(1);
          const sc = b.scale.toFixed(3);
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`;
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
    };
  }, [bubbles]);

  const impulseFlee = (clientX: number, clientY: number, burst = false) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    pointerRef.current = { x: px, y: py, active: true };

    if (burst) {
      const bodies = bodiesRef.current;
      const { r } = sizeRef.current;
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const dx = b.x - px;
        const dy = b.y - py;
        const dist = Math.hypot(dx, dy);
        if (dist < r * 2.1) {
          const angle = dist < 8 ? Math.random() * Math.PI * 2 : Math.atan2(dy, dx);
          const strength = 15 + Math.random() * 5;
          b.vx += Math.cos(angle) * strength;
          b.vy += Math.sin(angle) * strength;
          b.scale = 1.11;
        }
      }
    }
  };

  const fleeBubbleIndex = (idx: number, e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const arena = arenaRef.current;
    const b = bodiesRef.current[idx];
    if (!arena || !b) return;
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const dx = b.x - px;
    const dy = b.y - py;
    const dist = Math.hypot(dx, dy);
    const angle = dist < 10 ? Math.random() * Math.PI * 2 : Math.atan2(dy, dx);
    b.vx += Math.cos(angle) * 18;
    b.vy += Math.sin(angle) * 18;
    b.scale = 1.12;
  };

  return (
    <div
      ref={arenaRef}
      onPointerMove={(e) => impulseFlee(e.clientX, e.clientY, false)}
      onPointerDown={(e) => impulseFlee(e.clientX, e.clientY, true)}
      onPointerUp={() => {
        pointerRef.current.active = false;
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className="takwim-bubble-arena relative w-full h-[278px] sm:h-[300px] rounded-[28px] overflow-hidden select-none touch-pan-y"
    >
      {bubbles.map((b, idx) => (
        <button
          key={b.id}
          ref={(el) => {
            bubbleRefs.current[idx] = el;
          }}
          type="button"
          onPointerDown={(e) => fleeBubbleIndex(idx, e)}
          style={{
            width: `${bubbleDiameter}px`,
            height: `${bubbleDiameter}px`,
          }}
          className={`takwim-stat-bubble ${b.tintClass} absolute top-0 left-0 rounded-full flex flex-col items-center justify-center p-2 cursor-pointer will-change-transform focus:outline-none`}
        >
          {/* Nombor Besar Disatukan Dengan Unit Hari */}
          <div className={`inline-flex items-baseline justify-center gap-0.5 leading-none ${b.accentClass}`}>
            <span className="takwim-sf-display text-[32px] sm:text-[38px] font-black tracking-[-0.04em] terra-tabular">
              <CountUpNumber value={b.value} />
            </span>
            <span className="text-[10.5px] sm:text-[11.5px] font-extrabold tracking-[-0.01em] opacity-90">
              {b.unit}
            </span>
          </div>

          <div className="mt-2 w-[84%] overflow-hidden rounded-full bg-white/55 dark:bg-black/25 px-1 py-0.5">
            <div className="takwim-bubble-marquee-track text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-[#4B4F56] dark:text-[#E5E7EB]">
              <span>{b.marqueeText}</span>
              <span aria-hidden="true">{b.marqueeText}</span>
            </div>
          </div>
        </button>
      ))}
    </div>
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
          {/* 1. STATISTIK INTERAKTIF BERBENTUK BUIH (NOMBOR + HARI DISATUKAN) */}
          <TakwimBubbleStats
            totalSchoolDays={kpm.totalSchoolDays}
            totalSchoolWeeks={kpm.totalSchoolWeeks}
            remainingSchoolDays={remainingSchoolDays}
            totalBreakDays={kpm.totalBreakDays}
            totalBreakWeeks={kpm.totalBreakWeeks}
            additionalCount={kpmAdditionalHolidays.length}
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
