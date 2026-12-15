import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronRight,
  Clock,
  FileText,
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

interface StatFileFolder {
  id: KpiKey;
  code: string;
  label: string;
  value: number;
  unit: string;
  sheetMeta: string;
  accentDot: string;
  accentBar: string;
  accentText: string;
  folderBackClass: string;
  folderFrontClass: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface TakwimStatFilesProps {
  kpm: TakwimKpmSchedule;
  stateName: string;
  remainingSchoolDays: number;
  kpmAdditionalHolidays: TakwimAdditionalHoliday[];
  onApplyFilter: (tab: TakwimFilterTab) => void;
  onSelectDate: (iso: string) => void;
  onJumpToMonth: (iso: string) => void;
}

const TakwimStatFiles: React.FC<TakwimStatFilesProps> = ({
  kpm,
  stateName,
  remainingSchoolDays,
  kpmAdditionalHolidays,
  onApplyFilter,
  onSelectDate,
  onJumpToMonth,
}) => {
  const [selectedFile, setSelectedFile] = useState<KpiKey | null>(null);
  const [renderedFile, setRenderedFile] = useState<KpiKey | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Animasi tarik keluar (masuk) & simpan semula (keluar)
  useEffect(() => {
    if (selectedFile) {
      setRenderedFile(selectedFile);
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setModalOpen(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    setModalOpen(false);
    const timer = window.setTimeout(() => {
      setRenderedFile(null);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [selectedFile]);

  // Tutup dengan kekunci Escape & kunci skrol latar belakang
  useEffect(() => {
    if (!renderedFile) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedFile(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [renderedFile]);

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
  const approxRemainingWeeks = Math.ceil(safeRemaining / 5);

  const longestSchoolTerm = useMemo(() => {
    if (schoolTerms.length === 0) return null;
    return schoolTerms.reduce((best, cur) => (cur.days > best.days ? cur : best), schoolTerms[0]);
  }, [schoolTerms]);

  const avgSchoolTermDays =
    schoolTerms.length > 0 ? Math.round(kpm.totalSchoolDays / schoolTerms.length) : 0;

  const longestBreak = useMemo(() => {
    if (breakTerms.length === 0) return null;
    return breakTerms.reduce((best, cur) => (cur.days > best.days ? cur : best), breakTerms[0]);
  }, [breakTerms]);

  const topFestivalAdditional = useMemo(() => {
    if (kpmAdditionalHolidays.length === 0) return null;
    const counts = new Map<string, number>();
    for (const h of kpmAdditionalHolidays) {
      const label = cleanFestivalTitle(h.name);
      counts.set(label, (counts.get(label) || 0) + 1);
    }
    let bestName = '';
    let bestCount = 0;
    counts.forEach((count, name) => {
      if (count > bestCount) {
        bestName = name;
        bestCount = count;
      }
    });
    return { name: bestName, count: bestCount, distinctFestivals: counts.size };
  }, [kpmAdditionalHolidays]);

  const folders: StatFileFolder[] = useMemo(
    () => [
      {
        id: 'school',
        code: '01',
        label: 'Persekolahan',
        value: kpm.totalSchoolDays,
        unit: 'hari',
        sheetMeta: `${kpm.totalSchoolWeeks}m · ${schoolSharePct}%`,
        accentDot: 'bg-[#B65148]',
        accentBar: 'bg-[#B65148]',
        accentText: 'text-[#9B3E36] dark:text-[#F4B8B0]',
        folderBackClass: 'bg-[#E9E2DD] dark:bg-[#272326]',
        folderFrontClass: 'bg-[#F3EEEB] dark:bg-[#2D282C]',
        icon: BookOpen,
      },
      {
        id: 'remaining',
        code: '02',
        label: 'Baki Sekolah',
        value: safeRemaining,
        unit: 'hari',
        sheetMeta:
          completedSchoolDays === 0 ? `${remainingPct}% baki` : `${completedPct}% selesai`,
        accentDot: 'bg-[#B45309]',
        accentBar: 'bg-[#B45309]',
        accentText: 'text-[#9A4708] dark:text-[#FCD34D]',
        folderBackClass: 'bg-[#ECE6DA] dark:bg-[#272520]',
        folderFrontClass: 'bg-[#F5F0E6] dark:bg-[#2E2B25]',
        icon: Clock,
      },
      {
        id: 'break',
        code: '03',
        label: 'Cuti Penggal',
        value: kpm.totalBreakDays,
        unit: 'hari',
        sheetMeta: `${kpm.totalBreakWeeks}m · ${breakTerms.length} sesi`,
        accentDot: 'bg-[#5B7C6A]',
        accentBar: 'bg-[#5B7C6A]',
        accentText: 'text-[#3D6147] dark:text-[#A9CEB1]',
        folderBackClass: 'bg-[#E2E9E4] dark:bg-[#212724]',
        folderFrontClass: 'bg-[#EDF2EE] dark:bg-[#272F2B]',
        icon: Sun,
      },
      {
        id: 'additional',
        code: '04',
        label: 'Tambahan KPM',
        value: kpmAdditionalHolidays.length,
        unit: 'hari',
        sheetMeta: `Kumpulan ${kpm.group}`,
        accentDot: 'bg-[#0D9488]',
        accentBar: 'bg-[#0D9488]',
        accentText: 'text-[#0F766E] dark:text-[#99F6E4]',
        folderBackClass: 'bg-[#E0EAE9] dark:bg-[#1F2728]',
        folderFrontClass: 'bg-[#ECF3F2] dark:bg-[#253031]',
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

  const modalFolder = useMemo(
    () => folders.find((f) => f.id === renderedFile) || null,
    [folders, renderedFile]
  );

  // Dapatan satu baris yang padat & informatif
  const conciseInsight = useMemo(() => {
    if (!renderedFile) return '';
    if (renderedFile === 'school') {
      return longestSchoolTerm
        ? `Paling panjang: ${cleanTermTitle(longestSchoolTerm.name)} (${longestSchoolTerm.days} hari).`
        : `Merangkumi ${schoolSharePct}% keseluruhan takwim ${kpm.year}.`;
    }
    if (renderedFile === 'remaining') {
      if (completedSchoolDays === 0) {
        return `Sesi penuh ${safeRemaining} hari (~${approxRemainingWeeks} minggu) dijadualkan.`;
      }
      if (safeRemaining === 0) {
        return `Keseluruhan sesi ${kpm.year} telah tamat.`;
      }
      return `${completedPct}% selesai · anggaran ~${approxRemainingWeeks} minggu lagi.`;
    }
    if (renderedFile === 'break') {
      return longestBreak
        ? `Cuti terpanjang: ${cleanTermTitle(longestBreak.name)} (${longestBreak.days} hari).`
        : `${breakTerms.length} tempoh cuti (${breakSharePct}% takwim).`;
    }
    if (kpmAdditionalHolidays.length === 0) {
      return `Tiada cuti tambahan KPM direkodkan untuk ${stateName}.`;
    }
    return topFestivalAdditional
      ? `Terbanyak: ${topFestivalAdditional.name} (${topFestivalAdditional.count} hari).`
      : `${kpmAdditionalHolidays.length} hari diperuntukkan bagi Kumpulan ${kpm.group}.`;
  }, [
    renderedFile,
    longestSchoolTerm,
    schoolSharePct,
    kpm.year,
    kpm.group,
    completedSchoolDays,
    safeRemaining,
    approxRemainingWeeks,
    completedPct,
    longestBreak,
    breakTerms.length,
    breakSharePct,
    kpmAdditionalHolidays.length,
    stateName,
    topFestivalAdditional,
  ]);

  const closeModal = () => setSelectedFile(null);

  return (
    <section aria-label="Fail Statistik Takwim">
      {/* 4 Fail dalam 1 Baris (Desktop) · 2x2 Grid (Mobile) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
        {folders.map((folder) => {
          const Icon = folder.icon;
          const isSelected = selectedFile === folder.id;

          return (
            <button
              key={folder.id}
              type="button"
              onClick={() => setSelectedFile(folder.id)}
              aria-haspopup="dialog"
              aria-expanded={isSelected}
              className="group relative text-left pt-3 cursor-pointer focus:outline-none select-none"
            >
              <div className="relative h-[138px] sm:h-[146px] w-full">
                {/* 1. Telinga Fail */}
                <div
                  className={`absolute top-[10px] left-0 h-[20px] w-[46%] rounded-t-[10px] border border-b-0 border-black/[0.07] dark:border-white/[0.09] px-2.5 flex items-center gap-1.5 transition-colors duration-200 ${folder.folderBackClass}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${folder.accentDot}`} />
                  <span className="text-[9px] font-bold tracking-[0.08em] text-[#6E6E73] dark:text-[#A1A1AA] terra-tabular">
                    FAIL {folder.code}
                  </span>
                </div>

                {/* 2. Badan Belakang Fail */}
                <div
                  className={`absolute inset-x-0 bottom-0 top-[26px] rounded-[16px] rounded-tl-none border border-black/[0.07] dark:border-white/[0.09] transition-all duration-200 ${folder.folderBackClass} ${
                    isSelected
                      ? 'shadow-[0_14px_28px_-16px_rgba(0,0,0,0.22)] dark:shadow-[0_16px_32px_-16px_rgba(0,0,0,0.65)]'
                      : 'shadow-[0_4px_12px_-8px_rgba(0,0,0,0.14)] group-hover:shadow-[0_12px_24px_-14px_rgba(0,0,0,0.18)]'
                  }`}
                />

                {/* 3. Helaian Kertas Sokongan */}
                <div
                  className={`pointer-events-none absolute inset-x-3 top-[16px] bottom-[30px] rounded-t-[11px] bg-[#FAF9F6] dark:bg-[#20232B] border border-black/[0.06] dark:border-white/[0.08] transition-transform duration-300 ease-out ${
                    isSelected
                      ? '-translate-y-3 -rotate-[1.2deg]'
                      : 'group-hover:-translate-y-1.5 group-hover:-rotate-[0.8deg]'
                  }`}
                />

                {/* 4. Helaian Kertas Utama Terkeluar (Paparan Data Nombor) */}
                <div
                  className={`absolute inset-x-2 top-[4px] bottom-[22px] z-10 rounded-t-[13px] rounded-b-[10px] bg-white dark:bg-[#16181E] border transition-all duration-300 ease-out px-3 pt-2.5 pb-3 flex flex-col justify-start ${
                    isSelected
                      ? '-translate-y-5 opacity-95 border-black/[0.14] dark:border-white/[0.22] shadow-[0_14px_26px_-12px_rgba(0,0,0,0.24)]'
                      : 'translate-y-0 border-black/[0.08] dark:border-white/[0.1] shadow-[0_4px_10px_-6px_rgba(0,0,0,0.12)] group-hover:-translate-y-2.5 group-hover:shadow-[0_10px_20px_-10px_rgba(0,0,0,0.18)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[9.5px] font-semibold tracking-[-0.01em] terra-tabular text-[#6E6E73] dark:text-[#98989D] truncate">
                      {folder.sheetMeta}
                    </span>
                    <span className="w-5 h-[2px] rounded-full bg-black/[0.08] dark:bg-white/[0.12] shrink-0" />
                  </div>

                  <div className="mt-1.5 flex items-baseline gap-1 leading-none">
                    <span className="takwim-sf-display text-[26px] sm:text-[30px] font-bold tracking-[-0.04em] terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                      <CountUpNumber value={folder.value} />
                    </span>
                    <span className="text-[10.5px] sm:text-[11px] font-semibold text-[#6E6E73] dark:text-[#98989D]">
                      {folder.unit}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-1 opacity-55">
                    <span className={`h-[2px] w-7 rounded-full ${folder.accentBar}`} />
                    <span className="h-[2px] flex-1 rounded-full bg-black/[0.06] dark:bg-white/[0.08]" />
                  </div>
                </div>

                {/* 5. Poket Hadapan Fail */}
                <div
                  className={`absolute inset-x-0 bottom-0 h-[58px] sm:h-[62px] z-20 rounded-[16px] border border-black/[0.07] dark:border-white/[0.1] border-t-white/80 dark:border-t-white/[0.14] shadow-[0_-6px_14px_-10px_rgba(0,0,0,0.25)] px-3 py-2.5 flex flex-col justify-between transition-all duration-200 group-active:scale-[0.99] ${folder.folderFrontClass}`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-[6px] bg-white/80 dark:bg-black/25 text-[#1D1D1F] dark:text-[#F5F5F7] shrink-0">
                      <Icon className="w-3 h-3 stroke-[2]" />
                    </span>
                    <span className="text-[12px] sm:text-[12.5px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                      {folder.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[10px] font-semibold truncate transition-colors ${
                        isSelected
                          ? folder.accentText
                          : 'text-[#6E6E73] dark:text-[#98989D]'
                      }`}
                    >
                      {isSelected ? 'Dibuka' : 'Lihat dapatan'}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#86868B] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* MODAL HELAIAN KERTAS DI TENGAH SKRIN (ANIMASI TARIK KELUAR) */}
      {renderedFile && modalFolder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="takwim-paper-modal-title"
          onClick={closeModal}
          className={`fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-md transition-opacity duration-250 ease-out ${
            modalOpen ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Wrapper Helaian Kertas dengan Efek Tarik Keluar */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              transitionTimingFunction: modalOpen
                ? 'cubic-bezier(0.22, 1, 0.36, 1)'
                : 'cubic-bezier(0.4, 0, 1, 1)',
            }}
            className={`relative w-full max-w-[430px] max-h-[84vh] flex flex-col transition-all duration-300 ${
              modalOpen
                ? 'translate-y-0 scale-100 opacity-100'
                : 'translate-y-12 scale-[0.94] opacity-0'
            }`}
          >
            {/* Lapisan Kertas Belakang Halus (Memberi Kedalaman Helaian Fizikal) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-4 -top-2 h-6 rounded-t-[18px] bg-white/70 dark:bg-[#232630]/80 border border-b-0 border-black/[0.06] dark:border-white/[0.09] transition-transform duration-300 ${
                modalOpen ? 'translate-y-0' : 'translate-y-3'
              }`}
            />

            {/* Helaian Kertas Utama */}
            <article className="relative flex flex-col max-h-[84vh] rounded-[26px] bg-white dark:bg-[#191B22] border border-black/[0.08] dark:border-white/[0.11] shadow-[0_32px_70px_-20px_rgba(0,0,0,0.38)] dark:shadow-[0_36px_80px_-20px_rgba(0,0,0,0.82)] overflow-hidden">
              {/* Jalur Aksen Halus di Puncak Kertas */}
              <div className={`h-[3.5px] w-full shrink-0 ${modalFolder.accentBar} opacity-90`} />

              {/* Header Dokumen Ringkas */}
              <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3 border-b border-black/[0.05] dark:border-white/[0.07] shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-[11px] bg-[#F5F5F7] dark:bg-white/[0.06] text-[#1D1D1F] dark:text-[#F5F5F7] shrink-0">
                    <FileText className="w-4 h-4 stroke-[1.8]" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${modalFolder.accentDot}`} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#6E6E73] dark:text-[#98989D]">
                        Fail {modalFolder.code} · {kpm.year}
                      </span>
                    </div>
                    <h3
                      id="takwim-paper-modal-title"
                      className="takwim-sf-display text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate"
                    >
                      {modalFolder.label}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Tutup helaian"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#A1A1AA] hover:bg-black/[0.09] dark:hover:bg-white/[0.14] hover:text-[#1D1D1F] dark:hover:text-white active:scale-95 transition cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Kandungan Helaian (Skrol jika melebihi skrin kecil) */}
              <div className="overflow-y-auto px-5 py-4 space-y-4">
                {/* Angka Utama + Dapatan 1 Baris */}
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5 leading-none">
                      <span className="takwim-sf-display text-[40px] font-bold tracking-[-0.04em] terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {modalFolder.value}
                      </span>
                      <span className="text-[14px] font-semibold text-[#6E6E73] dark:text-[#98989D]">
                        {modalFolder.unit}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-white/[0.06] text-[10.5px] font-semibold text-[#6E6E73] dark:text-[#A1A1AA] shrink-0">
                      Kump. {kpm.group} · {stateName}
                    </span>
                  </div>

                  <p className="text-[12.5px] leading-snug font-medium text-[#424245] dark:text-[#D1D5DB]">
                    {conciseInsight}
                  </p>
                </div>

                {/* Dapatan Teras Mengikut Fail */}
                {renderedFile === 'school' && (
                  <>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Minggu</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {kpm.totalSchoolWeeks}m
                        </p>
                      </div>
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Purata</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {avgSchoolTermDays}h
                        </p>
                      </div>
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Nisbah</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {schoolSharePct}%
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06] rounded-[16px] border border-black/[0.06] dark:border-white/[0.08] overflow-hidden">
                      {schoolTerms.map((term) => (
                        <button
                          key={term.id}
                          type="button"
                          onClick={() => {
                            closeModal();
                            onJumpToMonth(term.start);
                          }}
                          className="w-full text-left flex items-center justify-between gap-2.5 px-3.5 py-2.5 hover:bg-[#F5F5F7]/85 dark:hover:bg-white/[0.045] transition cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                {cleanTermTitle(term.name)}
                              </p>
                              {longestSchoolTerm && longestSchoolTerm.id === term.id && (
                                <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[#424245] dark:text-[#D1D5DB] shrink-0">
                                  Maks
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] terra-tabular text-[#6E6E73] dark:text-[#98989D]">
                              {formatShortDayMonth(term.start)} – {formatShortDayMonth(term.end)}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <span className="text-[11.5px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#E5E7EB]">
                              {term.days}h
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-[#86868B]" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {renderedFile === 'remaining' && (
                  <>
                    <div className="rounded-[16px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between text-[11.5px] font-semibold">
                        <span className="text-[#1D1D1F] dark:text-[#F5F5F7]">Progres Sesi</span>
                        <span className="terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {completedPct}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-black/[0.07] dark:bg-white/[0.1] overflow-hidden">
                        <div
                          style={{ width: `${completedPct}%` }}
                          className="h-full rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] transition-all duration-300"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10.5px] terra-tabular text-[#6E6E73] dark:text-[#98989D]">
                        <span>{completedSchoolDays}h selesai</span>
                        <span>{safeRemaining}h berbaki ({remainingPct}%)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-[14px] border border-black/[0.06] dark:border-white/[0.08] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Anggaran</p>
                        <p className="text-[13px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          ~{approxRemainingWeeks}m
                        </p>
                      </div>
                      <div className="rounded-[14px] border border-black/[0.06] dark:border-white/[0.08] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Mula</p>
                        <p className="text-[13px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {schoolTerms[0] ? formatShortDayMonth(schoolTerms[0].start) : '—'}
                        </p>
                      </div>
                      <div className="rounded-[14px] border border-black/[0.06] dark:border-white/[0.08] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Tamat</p>
                        <p className="text-[13px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {schoolTerms.length > 0
                            ? formatShortDayMonth(schoolTerms[schoolTerms.length - 1].end)
                            : '—'}
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {renderedFile === 'break' && (
                  <>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Tempoh</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {kpm.totalBreakWeeks}m
                        </p>
                      </div>
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Bilangan</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {breakTerms.length} sesi
                        </p>
                      </div>
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Nisbah</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {breakSharePct}%
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06] rounded-[16px] border border-black/[0.06] dark:border-white/[0.08] overflow-hidden">
                      {breakTerms.map((term) => (
                        <button
                          key={term.id}
                          type="button"
                          onClick={() => {
                            closeModal();
                            onJumpToMonth(term.start);
                          }}
                          className="w-full text-left flex items-center justify-between gap-2.5 px-3.5 py-2.5 hover:bg-[#F5F5F7]/85 dark:hover:bg-white/[0.045] transition cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <p className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                {cleanTermTitle(term.name)}
                              </p>
                              {longestBreak && longestBreak.id === term.id && (
                                <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[#424245] dark:text-[#D1D5DB] shrink-0">
                                  Maks
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] terra-tabular text-[#6E6E73] dark:text-[#98989D]">
                              {formatShortDayMonth(term.start)} – {formatShortDayMonth(term.end)}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <span className="text-[11.5px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#E5E7EB]">
                              {term.days}h
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-[#86868B]" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {renderedFile === 'additional' && (
                  <>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Jumlah</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {kpmAdditionalHolidays.length}h
                        </p>
                      </div>
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Perayaan</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {topFestivalAdditional ? topFestivalAdditional.distinctFestivals : 0}
                        </p>
                      </div>
                      <div className="rounded-[14px] bg-[#F5F5F7]/90 dark:bg-white/[0.045] px-3 py-2.5">
                        <p className="text-[10px] font-medium text-[#6E6E73] dark:text-[#98989D]">Tertinggi</p>
                        <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                          {topFestivalAdditional ? `${topFestivalAdditional.count}h` : '—'}
                        </p>
                      </div>
                    </div>

                    {kpmAdditionalHolidays.length > 0 && (
                      <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06] rounded-[16px] border border-black/[0.06] dark:border-white/[0.08] overflow-hidden max-h-[220px] overflow-y-auto">
                        {kpmAdditionalHolidays.map((hol) => {
                          const p = parseIsoParts(hol.date);
                          return (
                            <button
                              key={hol.id}
                              type="button"
                              onClick={() => {
                                closeModal();
                                onSelectDate(hol.date);
                              }}
                              className="w-full text-left flex items-center justify-between gap-2.5 px-3.5 py-2.5 hover:bg-[#F5F5F7]/85 dark:hover:bg-white/[0.045] transition cursor-pointer"
                            >
                              <div className="min-w-0">
                                <p className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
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
                  </>
                )}
              </div>

              {/* Footer Tindakan Ringkas */}
              <div className="px-5 py-3.5 border-t border-black/[0.05] dark:border-white/[0.07] bg-[#FAFAFC] dark:bg-white/[0.02] flex items-center justify-between gap-2 shrink-0">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-3.5 py-2 rounded-full text-[12px] font-semibold text-[#6E6E73] dark:text-[#98989D] hover:text-[#1D1D1F] dark:hover:text-white transition cursor-pointer"
                >
                  Simpan Fail
                </button>

                {renderedFile !== 'remaining' ? (
                  <button
                    type="button"
                    onClick={() => {
                      onApplyFilter(renderedFile);
                      closeModal();
                    }}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] text-[12px] font-semibold active:scale-95 transition cursor-pointer"
                  >
                    <span>Tapis di Senarai</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onApplyFilter('school');
                      closeModal();
                    }}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] text-[12px] font-semibold active:scale-95 transition cursor-pointer"
                  >
                    <span>Lihat Penggal</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </article>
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
          {/* 1. FAIL STATISTIK & MODAL HELAIAN KERTAS TARIK KELUAR */}
          <TakwimStatFiles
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
