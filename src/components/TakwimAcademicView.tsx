import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  GraduationCap,
  Plus,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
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

function formatCompactDate(iso: string) {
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
  const sizeRef = useRef<{ w: number; h: number; r: number }>({ w: 360, h: 270, r: 54 });
  const bodiesRef = useRef<BubblePhysicsBody[]>([]);
  const [bubbleDiameter, setBubbleDiameter] = useState(110);

  const bubbles: BubbleItemConfig[] = useMemo(
    () => [
      {
        id: 'school',
        value: totalSchoolDays,
        marqueeText: `HARI SEKOLAH · ${totalSchoolWeeks} MINGGU · `,
        accentClass: 'text-[#B65148] dark:text-[#F4B8B0]',
        tintClass: 'takwim-stat-bubble-terracotta',
        anchorX: 0.27,
        anchorY: 0.30,
        phase: 0.4,
      },
      {
        id: 'remaining',
        value: remainingSchoolDays,
        marqueeText: 'BAKI HARI · SESI 2027 · ',
        accentClass: 'text-[#B45309] dark:text-[#FCD34D]',
        tintClass: 'takwim-stat-bubble-amber',
        anchorX: 0.73,
        anchorY: 0.30,
        phase: 1.9,
      },
      {
        id: 'breaks',
        value: totalBreakDays,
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
        marqueeText: 'CUTI KPM · PERAYAAN · ',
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
      const h = Math.max(240, rect.height);
      const diameter = Math.round(Math.max(104, Math.min(128, Math.min(w * 0.36, h * 0.44))));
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

        // Tarikan spring lembut agar kekal seimbang selepas lari
        b.vx += (targetX - b.x) * 0.011;
        b.vy += (targetY - b.y) * 0.011;

        // Fizik lari daripada sentuhan/kursor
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

      // Perlanggaran lembut antara buih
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

        // Pantulan dinding lembut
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
      className="takwim-bubble-arena relative w-full h-[272px] sm:h-[296px] rounded-[28px] overflow-hidden select-none touch-pan-y"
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
          <span
            className={`takwim-sf-display text-[38px] sm:text-[44px] font-black leading-none tracking-[-0.04em] terra-tabular ${b.accentClass}`}
          >
            <CountUpNumber value={b.value} />
          </span>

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
  const [termFilter, setTermFilter] = useState<'all' | 'school' | 'break'>('all');
  const [inlineZoom, setInlineZoom] = useState(1);
  const [lensOpen, setLensOpen] = useState(false);
  const [lensZoom, setLensZoom] = useState(1.25);
  const [focusedTermId, setFocusedTermId] = useState<string | null>(null);
  const pinchStartDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef<number>(1.25);

  const filteredTerms = useMemo(() => {
    if (termFilter === 'all') return kpm.terms;
    return kpm.terms.filter((t) => t.type === termFilter);
  }, [kpm.terms, termFilter]);

  const focusedTerm = useMemo(
    () => kpm.terms.find((t) => t.id === focusedTermId) || null,
    [kpm.terms, focusedTermId]
  );

  const openLensForTerm = (termId: string | null) => {
    setFocusedTermId(termId);
    setLensZoom(termId ? 1.35 : 1.2);
    setLensOpen(true);
  };

  const handleLensTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDistRef.current = Math.hypot(dx, dy);
      pinchStartZoomRef.current = lensZoom;
    }
  };

  const handleLensTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartDistRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchStartDistRef.current;
      const next = Math.max(1, Math.min(2.2, Number((pinchStartZoomRef.current * ratio).toFixed(2))));
      setLensZoom(next);
    }
  };

  const handleLensTouchEnd = () => {
    pinchStartDistRef.current = null;
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header Ringkas Takwim — Tanpa Penjelasan Panjang */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="min-w-0">
          <h2 className="takwim-sf-display text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
            Takwim {kpm.year}
          </h2>
          <p className="text-[11.5px] font-semibold text-[#8C4730] dark:text-[#DF9B80] truncate">
            Kumpulan {kpm.group} · {stateName}
          </p>
        </div>

        {/* Penukar Ringkas KPM / Tersuai */}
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
          {/* 1. STATISTIK INTERAKTIF BERBENTUK BUIH (LARI BILA DISENTUH) */}
          <TakwimBubbleStats
            totalSchoolDays={kpm.totalSchoolDays}
            totalSchoolWeeks={kpm.totalSchoolWeeks}
            remainingSchoolDays={remainingSchoolDays}
            totalBreakDays={kpm.totalBreakDays}
            totalBreakWeeks={kpm.totalBreakWeeks}
            additionalCount={kpmAdditionalHolidays.length}
          />

          {/* 2. JADUAL PENGGAL & CUTI PERSEKOLAHAN INTERAKTIF + KANTA MATA & ZOOM */}
          <section className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <h3 className="takwim-sf-display text-[13px] font-bold uppercase tracking-[0.07em] text-[#6E6E73] dark:text-[#9BA1AE]">
                Jadual Penggal & Cuti
              </h3>

              <div className="flex items-center gap-1.5">
                {/* Kawalan Zoom Terus */}
                <div className="takwim-cal-slide-bubble inline-flex items-center p-0.5 rounded-full">
                  <button
                    type="button"
                    onClick={() => setInlineZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                    aria-label="Kecilkan jadual"
                    className="p-1.5 rounded-full text-[#4B4F56] dark:text-[#D1D5DB] hover:bg-black/5 dark:hover:bg-white/10 active:scale-90 transition cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-1.5 text-[10.5px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {Math.round(inlineZoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setInlineZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                    aria-label="Besarkan jadual"
                    className="p-1.5 rounded-full text-[#4B4F56] dark:text-[#D1D5DB] hover:bg-black/5 dark:hover:bg-white/10 active:scale-90 transition cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Butang Kanta Mata (Buka Zoom Skrin Penuh) */}
                <button
                  type="button"
                  onClick={() => openLensForTerm(null)}
                  style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold shadow-[0_8px_18px_-6px_rgba(182,81,72,0.58)] active:scale-95 transition cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5 stroke-[2.4]" />
                  <span>Kanta</span>
                </button>
              </div>
            </div>

            {/* Penapis Kompak Semua / Sekolah / Cuti */}
            <div className="flex items-center px-1">
              <div className="takwim-cal-slide-bubble inline-flex items-center p-1 rounded-full">
                {(
                  [
                    { id: 'all', label: 'Semua' },
                    { id: 'school', label: 'Sekolah' },
                    { id: 'break', label: 'Cuti' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTermFilter(tab.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                      termFilter === tab.id
                        ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-xs'
                        : 'text-[#6E6E73] dark:text-[#9BA1AE]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Senarai Jadual Penggal (Boleh Zoom Terus & Ketik untuk Kanta Fokus) */}
            <div className="takwim-agenda-group rounded-[24px] overflow-x-auto">
              <div
                style={{
                  width: `${Math.round(inlineZoom * 100)}%`,
                  fontSize: `${(inlineZoom * 100).toFixed(0)}%`,
                }}
                className="divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80 transition-[width] duration-200"
              >
                {filteredTerms.map((term) => {
                  const isBreak = term.type === 'break';
                  return (
                    <button
                      key={term.id}
                      type="button"
                      onClick={() => openLensForTerm(term.id)}
                      className={`w-full text-left flex items-center gap-3 px-3.5 py-3 transition cursor-pointer hover:bg-[#F5F5F7]/85 dark:hover:bg-[#272A32]/70 ${
                        isBreak ? 'bg-[#5B7C6A]/[0.06] dark:bg-[#5B7C6A]/[0.12]' : ''
                      }`}
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          isBreak ? 'bg-[#5B7C6A]' : 'bg-[#B65148]'
                        }`}
                      />

                      <div className="flex-1 min-w-0">
                        <p className="takwim-sf-display text-[0.88em] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                          {cleanTermTitle(term.name)}
                        </p>
                        <p className="text-[0.74em] font-medium terra-tabular text-[#6E6E73] dark:text-[#9BA1AE] mt-0.5 truncate">
                          {formatCompactDate(term.start)} – {formatCompactDate(term.end)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[0.68em] font-bold terra-tabular ${
                            isBreak
                              ? 'bg-[#5B7C6A]/15 text-[#3D6147] dark:bg-[#5B7C6A]/30 dark:text-[#A9CEB1]'
                              : 'bg-[#B65148]/12 text-[#9B3E36] dark:bg-[#B65148]/25 dark:text-[#F4B8B0]'
                          }`}
                        >
                          {term.days}h · {term.weeks}m
                        </span>
                        <span className="p-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.07] text-[#8C4730] dark:text-[#DF9B80]">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. CUTI TAMBAHAN KPM — TARIKH DI KIRI, DESKRIPSI DI KANAN */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h3 className="takwim-sf-display text-[13px] font-bold uppercase tracking-[0.07em] text-[#6E6E73] dark:text-[#9BA1AE]">
                Cuti Tambahan KPM
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0D9488]/12 text-[#0F766E] dark:bg-[#0D9488]/25 dark:text-[#99F6E4] text-[11px] font-bold terra-tabular">
                {kpmAdditionalHolidays.length} hari
              </span>
            </div>

            {kpmAdditionalHolidays.length === 0 ? (
              <div className="takwim-agenda-group rounded-[24px] px-5 py-8 text-center">
                <p className="text-sm font-semibold text-[#6E6E73] dark:text-[#9BA1AE]">
                  Tiada cuti tambahan direkodkan.
                </p>
              </div>
            ) : (
              <div className="takwim-agenda-group rounded-[24px] overflow-hidden divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80">
                {kpmAdditionalHolidays.map((hol) => {
                  const p = parseIsoParts(hol.date);
                  const festivalTitle = cleanFestivalTitle(hol.name);
                  return (
                    <button
                      key={hol.id}
                      type="button"
                      onClick={() => onSelectDate(hol.date)}
                      className="w-full text-left flex items-center gap-3.5 px-3.5 py-3 hover:bg-[#F5F5F7]/85 dark:hover:bg-[#272A32]/70 active:scale-[0.995] transition cursor-pointer"
                    >
                      {/* KIRI: Jubin Tarikh Apple Premium */}
                      <div className="takwim-apple-date-tile w-[56px] shrink-0 rounded-[14px] overflow-hidden text-center select-none">
                        <div className="bg-[#0D9488] text-white text-[9px] font-extrabold uppercase tracking-[0.09em] py-[3px] leading-none">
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

                      {/* KANAN: Deskripsi Ringkas & Berkualiti */}
                      <div className="flex-1 min-w-0">
                        <p className="takwim-sf-display text-[14.5px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                          {festivalTitle}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2 min-w-0">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold leading-tight shrink-0 bg-[#0D9488]/14 text-[#0F766E] dark:bg-[#0D9488]/25 dark:text-[#99F6E4]">
                            Cuti KPM
                          </span>
                          <span className="text-[11.5px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9BA1AE] truncate">
                            {formatCompactDate(hol.date)}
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

      {/* ================================================================== */}
      {/* MODAL KANTA ZOOM INTERAKTIF (PINCH-TO-ZOOM + SLIDER + FOKUS PENGGAL) */}
      {/* ================================================================== */}
      {lensOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-2.5 sm:p-5 bg-black/55 backdrop-blur-md">
          <div className="bg-white/95 dark:bg-[#1A1C22]/95 backdrop-blur-2xl rounded-[28px] w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-white/60 dark:border-[#2E323C] terra-modal-in">
            {/* Toolbar Kanta Atas */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#E5E7EB]/80 dark:border-[#2E323C] shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#B65148]/12 dark:bg-[#B65148]/25 text-[#B65148] dark:text-[#DF9B80] inline-flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="takwim-sf-display text-[15px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
                    Kanta Jadual Penggal {kpm.year}
                  </h3>
                  <p className="text-[10.5px] font-semibold text-[#6E6E73] dark:text-[#9BA1AE]">
                    Kumpulan {kpm.group} · {stateName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setLensZoom((z) => Math.max(1, Number((z - 0.2).toFixed(2))))}
                  aria-label="Zoom keluar"
                  className="p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#323642] cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="min-w-[44px] text-center text-[12px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {Math.round(lensZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setLensZoom((z) => Math.min(2.2, Number((z + 0.2).toFixed(2))))}
                  aria-label="Zoom masuk"
                  className="p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#323642] cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLensZoom(1);
                    setFocusedTermId(null);
                  }}
                  aria-label="Set semula zoom"
                  className="p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#323642] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLensOpen(false)}
                  aria-label="Tutup kanta"
                  className="p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#323642] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Peluncur Zoom Halus */}
            <div className="px-4 py-2 bg-[#F8F9FB] dark:bg-[#22252E] border-b border-[#E5E7EB]/70 dark:border-[#2E323C] flex items-center gap-3 shrink-0">
              <ZoomOut className="w-3.5 h-3.5 text-[#86868B] shrink-0" />
              <input
                type="range"
                min={100}
                max={220}
                step={5}
                value={Math.round(lensZoom * 100)}
                onChange={(e) => setLensZoom(Number(e.target.value) / 100)}
                aria-label="Tahap zoom jadual penggal"
                className="flex-1 accent-[#B65148] cursor-pointer"
              />
              <ZoomIn className="w-3.5 h-3.5 text-[#B65148] shrink-0" />
            </div>

            {/* Kad Fokus Kanta (jika satu penggal/cuti dipilih) */}
            {focusedTerm && (
              <div className="px-4 pt-3 pb-1 shrink-0">
                <div className="rounded-2xl p-3.5 bg-[#FFF5F2] dark:bg-[#B65148]/15 border border-[#B65148]/25 flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mb-1 ${
                        focusedTerm.type === 'break'
                          ? 'bg-[#5B7C6A]/20 text-[#3D6147] dark:text-[#A9CEB1]'
                          : 'bg-[#B65148]/18 text-[#9B3E36] dark:text-[#F4B8B0]'
                      }`}
                    >
                      {focusedTerm.type === 'break' ? 'Cuti Persekolahan' : 'Sesi Persekolahan'}
                    </span>
                    <p className="takwim-sf-display text-[16px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {cleanTermTitle(focusedTerm.name)}
                    </p>
                    <p className="text-[12.5px] font-semibold terra-tabular text-[#6E6E73] dark:text-[#D1D5DB] mt-0.5">
                      {formatCompactDate(focusedTerm.start)} – {formatCompactDate(focusedTerm.end)} · {focusedTerm.days} hari ({focusedTerm.weeks} minggu)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLensOpen(false);
                      onJumpToMonth(focusedTerm.start);
                    }}
                    style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
                    className="px-3.5 py-2 rounded-full text-[11.5px] font-bold shadow-sm active:scale-95 transition cursor-pointer shrink-0"
                  >
                    Buka di Kalendar
                  </button>
                </div>
              </div>
            )}

            {/* Kanvas Jadual Boleh Zoom & Tatal */}
            <div
              onTouchStart={handleLensTouchStart}
              onTouchMove={handleLensTouchMove}
              onTouchEnd={handleLensTouchEnd}
              className="flex-1 overflow-auto p-4"
            >
              <div
                style={{
                  width: `${Math.round(lensZoom * 100)}%`,
                  fontSize: `${(lensZoom * 100).toFixed(0)}%`,
                }}
                className="rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] overflow-hidden bg-white dark:bg-[#1E2026] transition-[width] duration-150"
              >
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#F4F5F7] dark:bg-[#272A32] text-[#6E6E73] dark:text-[#9BA1AE] uppercase text-[0.7em] font-bold">
                    <tr>
                      <th className="px-3.5 py-2.5">Penggal / Cuti</th>
                      <th className="px-3.5 py-2.5">Mula</th>
                      <th className="px-3.5 py-2.5">Akhir</th>
                      <th className="px-3.5 py-2.5 text-right">Tempoh</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80 text-[0.82em]">
                    {kpm.terms.map((t) => {
                      const isBreak = t.type === 'break';
                      const isFocused = focusedTermId === t.id;
                      return (
                        <tr
                          key={t.id}
                          onClick={() => setFocusedTermId(t.id)}
                          className={`cursor-pointer transition ${
                            isFocused
                              ? 'bg-[#B65148]/14 dark:bg-[#B65148]/26'
                              : isBreak
                              ? 'bg-[#5B7C6A]/[0.08] dark:bg-[#5B7C6A]/[0.15]'
                              : 'hover:bg-[#F5F5F7]/70 dark:hover:bg-[#272A32]/60'
                          }`}
                        >
                          <td className="px-3.5 py-3 font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                            <span className="inline-flex items-center gap-2">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  isBreak ? 'bg-[#5B7C6A]' : 'bg-[#B65148]'
                                }`}
                              />
                              <span>{cleanTermTitle(t.name)}</span>
                            </span>
                          </td>
                          <td className="px-3.5 py-3 terra-tabular text-[#4B4F56] dark:text-[#D1D5DB] whitespace-nowrap">
                            {formatCompactDate(t.start)}
                          </td>
                          <td className="px-3.5 py-3 terra-tabular text-[#4B4F56] dark:text-[#D1D5DB] whitespace-nowrap">
                            {formatCompactDate(t.end)}
                          </td>
                          <td className="px-3.5 py-3 text-right terra-tabular font-bold whitespace-nowrap">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[0.85em] ${
                                isBreak
                                  ? 'bg-[#5B7C6A]/18 text-[#3D6147] dark:text-[#A9CEB1]'
                                  : 'bg-[#B65148]/14 text-[#9B3E36] dark:text-[#F4B8B0]'
                              }`}
                            >
                              {t.days}h · {t.weeks}m
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
