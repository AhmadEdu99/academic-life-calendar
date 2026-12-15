import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CalendarDays,
  ChevronRight,
  GraduationCap,
  Plus,
  Sparkles,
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
type FolderModalKind = 'academic' | 'festive';
type GroupCode = 'A' | 'B';

interface UnifiedTakwimItem {
  id: string;
  kind: 'school' | 'break' | 'additional';
  title: string;
  startDate: string;
  endDate?: string;
  days?: number;
  weeks?: number;
}

interface OfficialAcademicRow {
  id: string;
  penggal: 1 | 2;
  kind: 'school' | 'break';
  title: string;
  startIso: string;
  dateRange: string;
  daysLabel: string;
  weeksLabel: string;
}

interface FestiveChip {
  label: string;
  day: string;
  iso: string;
}

interface StateFestiveRow {
  id: string;
  name: string;
  festivalDate: string;
  chips: FestiveChip[];
  emptyNote?: string;
}

const OFFICIAL_ACADEMIC_ROWS: Record<GroupCode, OfficialAcademicRow[]> = {
  A: [
    {
      id: 'a-p1-1',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-01-04',
      dateRange: '04 Jan – 04 Mac',
      daysLabel: '39h',
      weeksLabel: '9m',
    },
    {
      id: 'a-c1',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Penggal 1',
      startIso: '2027-03-05',
      dateRange: '05 Mac – 13 Mac',
      daysLabel: '9h',
      weeksLabel: '1m',
    },
    {
      id: 'a-p1-2',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-03-14',
      dateRange: '14 Mac – 20 Mei',
      daysLabel: '43h',
      weeksLabel: '10m',
    },
    {
      id: 'a-cmid',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Pertengahan',
      startIso: '2027-05-21',
      dateRange: '21 Mei – 05 Jun',
      daysLabel: '16h',
      weeksLabel: '2m',
    },
    {
      id: 'a-p2-1',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-06-06',
      dateRange: '06 Jun – 26 Ogo',
      daysLabel: '57h',
      weeksLabel: '12m',
    },
    {
      id: 'a-c2',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Penggal 2',
      startIso: '2027-08-27',
      dateRange: '27 Ogo – 04 Sep',
      daysLabel: '9h',
      weeksLabel: '1m',
    },
    {
      id: 'a-p2-2',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-09-05',
      dateRange: '05 Sep – 02 Dis',
      daysLabel: '62h',
      weeksLabel: '13m',
    },
    {
      id: 'a-cend',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Akhir Tahun',
      startIso: '2027-12-03',
      dateRange: '03 Dis – 31 Dis',
      daysLabel: '29h',
      weeksLabel: '4m',
    },
  ],
  B: [
    {
      id: 'b-p1-1',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-01-04',
      dateRange: '04 Jan – 05 Mac',
      daysLabel: '39h',
      weeksLabel: '9m',
    },
    {
      id: 'b-c1',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Penggal 1',
      startIso: '2027-03-06',
      dateRange: '06 Mac – 14 Mac',
      daysLabel: '9h',
      weeksLabel: '1m',
    },
    {
      id: 'b-p1-2',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-03-15',
      dateRange: '15 Mac – 21 Mei',
      daysLabel: '45h',
      weeksLabel: '10m',
    },
    {
      id: 'b-cmid',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Pertengahan',
      startIso: '2027-05-22',
      dateRange: '22 Mei – 06 Jun',
      daysLabel: '16h',
      weeksLabel: '2m',
    },
    {
      id: 'b-p2-1',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-06-07',
      dateRange: '07 Jun – 27 Ogo',
      daysLabel: '58h',
      weeksLabel: '12m',
    },
    {
      id: 'b-c2',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Penggal 2',
      startIso: '2027-08-28',
      dateRange: '28 Ogo – 05 Sep',
      daysLabel: '9h',
      weeksLabel: '1m',
    },
    {
      id: 'b-p2-2',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-09-06',
      dateRange: '06 Sep – 03 Dis',
      daysLabel: '61h',
      weeksLabel: '13m',
    },
    {
      id: 'b-cend',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Akhir Tahun',
      startIso: '2027-12-04',
      dateRange: '04 Dis – 31 Dis',
      daysLabel: '28h',
      weeksLabel: '4m',
    },
  ],
};

function buildStateFestiveRows(group: GroupCode, stateName: string): StateFestiveRow[] {
  const lower = stateName.toLowerCase();
  const isSarawak = lower.includes('sarawak');
  const isKelantanOrTerengganu = lower.includes('kelantan') || lower.includes('terengganu');

  if (group === 'A') {
    const cnyChips: FestiveChip[] = isKelantanOrTerengganu
      ? [
          { label: '08 Feb', day: 'Isn', iso: '2027-02-08' },
          { label: '09 Feb', day: 'Sel', iso: '2027-02-09' },
          { label: '10 Feb', day: 'Rab', iso: '2027-02-10' },
          { label: '11 Feb', day: 'Kha', iso: '2027-02-11' },
        ]
      : [
          { label: '09 Feb', day: 'Sel', iso: '2027-02-09' },
          { label: '10 Feb', day: 'Rab', iso: '2027-02-10' },
          { label: '11 Feb', day: 'Kha', iso: '2027-02-11' },
        ];

    const korbanChips: FestiveChip[] = isKelantanOrTerengganu
      ? [
          { label: '16 Mei', day: 'Ahd', iso: '2027-05-16' },
          { label: '19 Mei', day: 'Rab', iso: '2027-05-19' },
        ]
      : [
          { label: '16 Mei', day: 'Ahd', iso: '2027-05-16' },
          { label: '18 Mei', day: 'Sel', iso: '2027-05-18' },
          { label: '19 Mei', day: 'Rab', iso: '2027-05-19' },
        ];

    return [
      {
        id: 'cny',
        name: 'Tahun Baharu Cina',
        festivalDate: '06 & 07 Feb',
        chips: cnyChips,
      },
      {
        id: 'raya-puasa',
        name: 'Hari Raya Puasa',
        festivalDate: '10 & 11 Mac',
        chips: [{ label: '14 Mac', day: 'Ahd', iso: '2027-03-14' }],
      },
      {
        id: 'raya-korban',
        name: 'Hari Raya Korban',
        festivalDate: isKelantanOrTerengganu ? '17 & 18 Mei' : '17 Mei',
        chips: korbanChips,
      },
      {
        id: 'wesak',
        name: 'Hari Wesak',
        festivalDate: '20 Mei',
        chips: [],
        emptyNote: 'Tiada tambahan',
      },
      {
        id: 'deepavali',
        name: 'Hari Deepavali',
        festivalDate: '28 Okt',
        chips: [{ label: '27 Okt', day: 'Rab', iso: '2027-10-27' }],
      },
    ];
  }

  return [
    {
      id: 'cny',
      name: 'Tahun Baharu Cina',
      festivalDate: '06 & 07 Feb',
      chips: [
        { label: '05 Feb', day: 'Jum', iso: '2027-02-05' },
        { label: '09 Feb', day: 'Sel', iso: '2027-02-09' },
        { label: '10 Feb', day: 'Rab', iso: '2027-02-10' },
        { label: '11 Feb', day: 'Kha', iso: '2027-02-11' },
        { label: '12 Feb', day: 'Jum', iso: '2027-02-12' },
      ],
    },
    {
      id: 'raya-puasa',
      name: 'Hari Raya Puasa',
      festivalDate: '10 & 11 Mac',
      chips: [],
      emptyNote: 'Dalam Cuti Penggal 1',
    },
    {
      id: 'raya-korban',
      name: 'Hari Raya Korban',
      festivalDate: '17 Mei',
      chips: [
        { label: '18 Mei', day: 'Sel', iso: '2027-05-18' },
        { label: '19 Mei', day: 'Rab', iso: '2027-05-19' },
      ],
    },
    {
      id: 'wesak',
      name: 'Hari Wesak',
      festivalDate: '20 Mei',
      chips: [{ label: '21 Mei', day: 'Jum', iso: '2027-05-21' }],
    },
    {
      id: 'deepavali',
      name: 'Hari Deepavali',
      festivalDate: isSarawak ? '28 Okt (Khas Sarawak)' : '28 Okt',
      chips: isSarawak
        ? [{ label: '28 Okt', day: 'Kha', iso: '2027-10-28' }]
        : [
            { label: '27 Okt', day: 'Rab', iso: '2027-10-27' },
            { label: '29 Okt', day: 'Jum', iso: '2027-10-29' },
          ],
    },
  ];
}

function buildBreakFestiveNotes(stateName: string) {
  const lower = stateName.toLowerCase();
  const isSarawak = lower.includes('sarawak');
  const isSabahOrLabuan = lower.includes('sabah') || lower.includes('labuan');

  const notes: Array<{ name: string; date: string; term: string }> = [
    { name: 'Hari Raya Puasa', date: '10 & 11 Mac', term: 'Cuti Penggal 1' },
  ];

  if (isSabahOrLabuan) {
    notes.push({ name: 'Pesta Kaamatan', date: '30 & 31 Mei', term: 'Cuti Pertengahan' });
  }
  if (isSarawak) {
    notes.push({ name: 'Hari Gawai Dayak', date: '01 & 02 Jun', term: 'Cuti Pertengahan' });
  }
  notes.push({ name: 'Hari Krismas', date: '25 Dis', term: 'Cuti Akhir Tahun' });

  return notes;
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

interface TakwimDocumentFilesProps {
  detectedGroup: GroupCode;
  stateName: string;
  year: number;
  onSelectDate: (iso: string) => void;
  onJumpToMonth: (iso: string) => void;
}

const TakwimDocumentFiles: React.FC<TakwimDocumentFilesProps> = ({
  detectedGroup,
  stateName,
  year,
  onSelectDate,
  onJumpToMonth,
}) => {
  const [activeFolder, setActiveFolder] = useState<FolderModalKind | null>(null);
  const [renderedFolder, setRenderedFolder] = useState<FolderModalKind | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (activeFolder) {
      setRenderedFolder(activeFolder);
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
      setRenderedFolder(null);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [activeFolder]);

  useEffect(() => {
    if (!renderedFolder) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveFolder(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [renderedFolder]);

  const academicRows = useMemo(
    () => OFFICIAL_ACADEMIC_ROWS[detectedGroup],
    [detectedGroup]
  );

  const penggal1Rows = useMemo(
    () => academicRows.filter((r) => r.penggal === 1),
    [academicRows]
  );

  const penggal2Rows = useMemo(
    () => academicRows.filter((r) => r.penggal === 2),
    [academicRows]
  );

  const festiveRows = useMemo(
    () => buildStateFestiveRows(detectedGroup, stateName),
    [detectedGroup, stateName]
  );

  const breakFestiveNotes = useMemo(
    () => buildBreakFestiveNotes(stateName),
    [stateName]
  );

  const closeModal = () => setActiveFolder(null);

  const modalNode =
    renderedFolder && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="takwim-doc-modal-title"
            onClick={closeModal}
            style={{
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
            }}
            className={`fixed inset-0 z-[120] h-[100dvh] w-screen flex items-center justify-center p-3 sm:p-6 bg-black/52 transition-opacity duration-250 ease-out ${
              modalOpen ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Helaian Kertas Konsep Buih Kaca Premium */}
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                transitionTimingFunction: modalOpen
                  ? 'cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'cubic-bezier(0.4, 0, 1, 1)',
              }}
              className={`relative w-full max-w-[440px] max-h-[85dvh] flex flex-col transition-all duration-300 ${
                modalOpen
                  ? 'translate-y-0 scale-100 opacity-100'
                  : 'translate-y-10 scale-[0.95] opacity-0'
              }`}
            >
              {/* Lapisan Kertas Belakang Halus */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 -top-2.5 h-6 rounded-t-[22px] bg-white/55 dark:bg-[#242937]/65 backdrop-blur-md border border-b-0 border-white/60 dark:border-white/[0.12]"
              />

              <article
                style={{
                  backdropFilter: 'blur(26px) saturate(165%)',
                  WebkitBackdropFilter: 'blur(26px) saturate(165%)',
                }}
                className="relative flex flex-col max-h-[85dvh] rounded-[30px] bg-white/88 dark:bg-[#151922]/88 border border-white/75 dark:border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_32px_70px_-18px_rgba(0,0,0,0.48)] overflow-hidden"
              >
                {/* Buih Cahaya Ambien Halus */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-16 -right-12 w-44 h-44 rounded-full blur-3xl opacity-35 dark:opacity-25 ${
                    renderedFolder === 'academic'
                      ? 'bg-gradient-to-br from-[#60A5FA] to-[#818CF8]'
                      : 'bg-gradient-to-br from-[#34D399] to-[#2DD4BF]'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -bottom-20 -left-14 w-48 h-48 rounded-full blur-3xl opacity-25 dark:opacity-20 ${
                    renderedFolder === 'academic'
                      ? 'bg-gradient-to-tr from-[#93C5FD] to-[#C7D2FE]'
                      : 'bg-gradient-to-tr from-[#6EE7B7] to-[#99F6E4]'
                  }`}
                />

                {/* Header Dokumen: Tajuk Utama di Atas, Buih Negeri & Kumpulan di Bawah */}
                <div className="relative z-10 px-4 sm:px-5 pt-5 pb-3.5 border-b border-black/[0.06] dark:border-white/[0.08] flex items-start justify-between gap-3 shrink-0">
                  <div className="min-w-0">
                    <h3
                      id="takwim-doc-modal-title"
                      className="takwim-sf-display text-[19px] sm:text-[20px] font-bold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight"
                    >
                      {renderedFolder === 'academic'
                        ? `Kalendar Akademik ${year}`
                        : `Cuti Perayaan ${year}`}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold backdrop-blur-md border shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${
                          renderedFolder === 'academic'
                            ? 'bg-[#EEF3FC]/90 text-[#2E4674] border-[#4E6799]/20 dark:bg-[#25324C]/75 dark:text-[#BFDBFE] dark:border-white/[0.12]'
                            : 'bg-[#E9F7F4]/90 text-[#135D56] border-[#0F766E]/20 dark:bg-[#1B3735]/75 dark:text-[#99F6E4] dark:border-white/[0.12]'
                        }`}
                      >
                        {stateName}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/[0.05] dark:bg-white/[0.08] text-[#424245] dark:text-[#D1D5DB] border border-black/[0.05] dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-none">
                        Kumpulan {detectedGroup}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Tutup fail"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/75 dark:bg-white/[0.1] border border-black/[0.07] dark:border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_12px_-4px_rgba(0,0,0,0.15)] text-[#6E6E73] dark:text-[#D1D5DB] hover:bg-white dark:hover:bg-white/[0.16] hover:text-[#1D1D1F] dark:hover:text-white active:scale-95 transition cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Isi Helaian Konsep Buih & Jadual Lajur Berstruktur */}
                <div className="relative z-10 overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 space-y-4">
                  {renderedFolder === 'academic' ? (
                    <>
                      {[
                        { label: 'Penggal 1', rows: penggal1Rows },
                        { label: 'Penggal 2', rows: penggal2Rows },
                      ].map((groupSection) => (
                        <div key={groupSection.label} className="space-y-2">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/[0.08] border border-black/[0.07] dark:border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-none text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                              {groupSection.label}
                            </span>
                            <span className="h-px flex-1 bg-gradient-to-r from-black/[0.1] to-transparent dark:from-white/[0.14] dark:to-transparent" />
                          </div>

                          <div className="rounded-[22px] bg-white/72 dark:bg-white/[0.045] backdrop-blur-md border border-white/80 dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_-14px_rgba(15,23,42,0.16)] overflow-hidden">
                            <div className="grid grid-cols-[1.15fr_1fr_auto] gap-2 px-3.5 py-2.5 bg-black/[0.025] dark:bg-white/[0.04] border-b border-black/[0.06] dark:border-white/[0.08] text-[10px] font-bold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9CA3AF]">
                              <span>Perkara</span>
                              <span>Tarikh</span>
                              <span className="text-right">Tempoh</span>
                            </div>

                            <div className="divide-y divide-black/[0.055] dark:divide-white/[0.07]">
                              {groupSection.rows.map((row) => {
                                const isBreak = row.kind === 'break';
                                return (
                                  <button
                                    key={row.id}
                                    type="button"
                                    onClick={() => {
                                      closeModal();
                                      onJumpToMonth(row.startIso);
                                    }}
                                    className={`w-full text-left grid grid-cols-[1.15fr_1fr_auto] items-center gap-2 px-3.5 py-2.5 transition cursor-pointer ${
                                      isBreak
                                        ? 'bg-[#EAF6F0]/75 dark:bg-[#193029]/65 hover:bg-[#DEF1E7]/90 dark:hover:bg-[#1F3A31]/80'
                                        : 'bg-transparent hover:bg-white/75 dark:hover:bg-white/[0.05]'
                                    }`}
                                  >
                                    <span
                                      className={`text-[12px] font-semibold truncate ${
                                        isBreak
                                          ? 'text-[#21513B] dark:text-[#A7F3D0]'
                                          : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                                      }`}
                                    >
                                      {row.title}
                                    </span>

                                    <span className="text-[11.5px] font-medium terra-tabular text-[#424245] dark:text-[#D1D5DB] truncate">
                                      {row.dateRange}
                                    </span>

                                    <span
                                      className={`inline-flex items-center justify-end gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold terra-tabular whitespace-nowrap border shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-none ${
                                        isBreak
                                          ? 'bg-white/80 text-[#1F513A] border-[#5B7C6A]/20 dark:bg-[#23453A]/80 dark:text-[#BBF7D0] dark:border-white/[0.12]'
                                          : 'bg-white/85 text-[#424245] border-black/[0.06] dark:bg-white/[0.08] dark:text-[#E5E7EB] dark:border-white/[0.1]'
                                      }`}
                                    >
                                      <span>{row.daysLabel}</span>
                                      <span className="opacity-50">/</span>
                                      <span>{row.weeksLabel}</span>
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <>
                      <div className="rounded-[22px] bg-white/72 dark:bg-white/[0.045] backdrop-blur-md border border-white/80 dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_28px_-14px_rgba(12,38,36,0.18)] overflow-hidden">
                        <div className="grid grid-cols-[1fr_1.15fr] gap-3 px-3.5 py-2.5 bg-black/[0.025] dark:bg-white/[0.04] border-b border-black/[0.06] dark:border-white/[0.08] text-[10px] font-bold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9CA3AF]">
                          <span>Perayaan</span>
                          <span>Tarikh Tambahan</span>
                        </div>

                        <div className="divide-y divide-black/[0.055] dark:divide-white/[0.07]">
                          {festiveRows.map((row) => (
                            <div
                              key={row.id}
                              className="grid grid-cols-[1fr_1.15fr] items-start gap-3 px-3.5 py-3"
                            >
                              <div className="min-w-0 pr-2 border-r border-black/[0.06] dark:border-white/[0.07]">
                                <p className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                                  {row.name}
                                </p>
                                <p className="text-[11px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9CA3AF] mt-0.5">
                                  {row.festivalDate}
                                </p>
                              </div>

                              <div className="min-w-0">
                                {row.chips.length > 0 ? (
                                  <div className="flex flex-wrap gap-1.5">
                                    {row.chips.map((chip) => (
                                      <button
                                        key={chip.iso}
                                        type="button"
                                        onClick={() => {
                                          closeModal();
                                          onSelectDate(chip.iso);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#1C3634]/85 hover:bg-[#E7F6F4] dark:hover:bg-[#234643] border border-[#0F766E]/15 dark:border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_3px_10px_-5px_rgba(15,118,110,0.28)] text-[11px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] active:scale-95 transition cursor-pointer"
                                      >
                                        <span>{chip.label}</span>
                                        <span className="text-[9.5px] font-medium text-[#4D736F] dark:text-[#99F6E4]">
                                          {chip.day}
                                        </span>
                                      </button>
                                    ))}
                                  </div>
                                ) : (
                                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[11px] font-medium text-[#6E6E73] dark:text-[#9CA3AF]">
                                    {row.emptyNote || '—'}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-white/[0.08] border border-black/[0.07] dark:border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-none text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#6E6E73] dark:text-[#D1D5DB]">
                            Dalam Cuti Penggal
                          </span>
                          <span className="h-px flex-1 bg-gradient-to-r from-black/[0.1] to-transparent dark:from-white/[0.14] dark:to-transparent" />
                        </div>

                        <div className="rounded-[22px] bg-white/70 dark:bg-white/[0.04] backdrop-blur-md border border-white/80 dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_22px_-12px_rgba(0,0,0,0.12)] divide-y divide-black/[0.055] dark:divide-white/[0.07] overflow-hidden">
                          {breakFestiveNotes.map((note) => (
                            <div
                              key={note.name}
                              className="grid grid-cols-[1.2fr_auto] items-center gap-2 px-3.5 py-2.5"
                            >
                              <div className="min-w-0">
                                <p className="text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                  {note.name}
                                </p>
                                <p className="text-[10.5px] text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                                  {note.term}
                                </p>
                              </div>
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/85 dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] text-[11px] font-semibold terra-tabular text-[#424245] dark:text-[#E5E7EB] whitespace-nowrap">
                                {note.date}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Footer Kaca Ringkas */}
                <div className="relative z-10 px-4 sm:px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.08] bg-white/45 dark:bg-white/[0.025] flex items-center justify-between gap-2 shrink-0">
                  <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                    Tekan tarikh untuk lihat kalendar
                  </span>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] text-[12px] font-semibold active:scale-95 transition cursor-pointer shrink-0"
                  >
                    Tutup
                  </button>
                </div>
              </article>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section aria-label="Fail Rasmi Takwim">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-1">
        {/* FAIL 01: KALENDAR AKADEMIK (MIDNIGHT SLATE) */}
        <button
          type="button"
          onClick={() => setActiveFolder('academic')}
          aria-haspopup="dialog"
          aria-expanded={activeFolder === 'academic'}
          className="group relative text-left pt-2 cursor-pointer focus:outline-none select-none"
        >
          <div className="relative h-[138px] sm:h-[146px] w-full">
            <div className="absolute top-[10px] left-0 h-[20px] w-[42%] rounded-t-[11px] bg-[#1C2230] border border-b-0 border-white/[0.12]" />
            <div className="absolute inset-x-0 bottom-0 top-[26px] rounded-[20px] rounded-tl-none bg-[#1C2230] border border-white/[0.1] shadow-[0_14px_28px_-16px_rgba(15,23,42,0.58)] group-hover:shadow-[0_18px_34px_-14px_rgba(15,23,42,0.72)] transition-shadow duration-300" />
            <div className="pointer-events-none absolute inset-x-4 top-[14px] bottom-[34px] rounded-t-[12px] bg-[#ECEFF5] dark:bg-[#252B3B] border border-black/[0.06] dark:border-white/[0.08] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-[1deg]" />

            {/* Kertas Terkeluar Bersih Tanpa Perkataan */}
            <div className="pointer-events-none absolute inset-x-2.5 top-[4px] bottom-[28px] z-10 rounded-t-[14px] rounded-b-[10px] bg-white dark:bg-[#191E29] border border-black/[0.07] dark:border-white/[0.12] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.28)] px-3.5 pt-3.5 transition-all duration-300 ease-out group-hover:-translate-y-2.5 group-hover:shadow-[0_12px_22px_-10px_rgba(0,0,0,0.36)]">
              <div className="space-y-2">
                <div className="h-[3px] w-10 rounded-full bg-[#4E6799]/75 dark:bg-[#60A5FA]/70" />
                <div className="h-[2.5px] w-full rounded-full bg-black/[0.06] dark:bg-white/[0.09]" />
                <div className="h-[2.5px] w-[72%] rounded-full bg-black/[0.045] dark:bg-white/[0.06]" />
              </div>
            </div>

            {/* Poket Hadapan Fail Gelap: Ikon Besar + Tajuk */}
            <div className="absolute inset-x-0 bottom-0 h-[78px] sm:h-[82px] z-20 rounded-[20px] bg-gradient-to-b from-[#2C354A] to-[#1B2231] border border-white/[0.12] border-t-white/[0.26] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_-8px_18px_-10px_rgba(0,0,0,0.48)] px-3.5 py-3 flex items-center gap-2.5 transition-transform duration-200 group-active:scale-[0.985]">
              <span className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] bg-white/[0.13] border border-white/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] text-white shrink-0">
                <CalendarDays className="w-5 h-5 sm:w-[22px] sm:h-[22px] stroke-[1.9]" />
              </span>
              <span className="takwim-sf-display text-[13px] sm:text-[14px] font-semibold tracking-[-0.015em] text-white leading-snug line-clamp-2">
                Kalendar Akademik
              </span>
            </div>
          </div>
        </button>

        {/* FAIL 02: CUTI PERAYAAN (DEEP SMOKED PINE) */}
        <button
          type="button"
          onClick={() => setActiveFolder('festive')}
          aria-haspopup="dialog"
          aria-expanded={activeFolder === 'festive'}
          className="group relative text-left pt-2 cursor-pointer focus:outline-none select-none"
        >
          <div className="relative h-[138px] sm:h-[146px] w-full">
            <div className="absolute top-[10px] left-0 h-[20px] w-[42%] rounded-t-[11px] bg-[#162827] border border-b-0 border-white/[0.12]" />
            <div className="absolute inset-x-0 bottom-0 top-[26px] rounded-[20px] rounded-tl-none bg-[#162827] border border-white/[0.1] shadow-[0_14px_28px_-16px_rgba(12,38,36,0.6)] group-hover:shadow-[0_18px_34px_-14px_rgba(12,38,36,0.74)] transition-shadow duration-300" />
            <div className="pointer-events-none absolute inset-x-4 top-[14px] bottom-[34px] rounded-t-[12px] bg-[#EAF2F0] dark:bg-[#203231] border border-black/[0.06] dark:border-white/[0.08] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[1deg]" />

            {/* Kertas Terkeluar Bersih Tanpa Perkataan */}
            <div className="pointer-events-none absolute inset-x-2.5 top-[4px] bottom-[28px] z-10 rounded-t-[14px] rounded-b-[10px] bg-white dark:bg-[#162322] border border-black/[0.07] dark:border-white/[0.12] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.28)] px-3.5 pt-3.5 transition-all duration-300 ease-out group-hover:-translate-y-2.5 group-hover:shadow-[0_12px_22px_-10px_rgba(0,0,0,0.36)]">
              <div className="space-y-2">
                <div className="h-[3px] w-10 rounded-full bg-[#0D9488]/75 dark:bg-[#34D399]/70" />
                <div className="h-[2.5px] w-full rounded-full bg-black/[0.06] dark:bg-white/[0.09]" />
                <div className="h-[2.5px] w-[72%] rounded-full bg-black/[0.045] dark:bg-white/[0.06]" />
              </div>
            </div>

            {/* Poket Hadapan Fail Gelap: Ikon Besar + Tajuk */}
            <div className="absolute inset-x-0 bottom-0 h-[78px] sm:h-[82px] z-20 rounded-[20px] bg-gradient-to-b from-[#234240] to-[#162A29] border border-white/[0.12] border-t-white/[0.26] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_-8px_18px_-10px_rgba(0,0,0,0.48)] px-3.5 py-3 flex items-center gap-2.5 transition-transform duration-200 group-active:scale-[0.985]">
              <span className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] bg-white/[0.13] border border-white/[0.18] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] text-white shrink-0">
                <Sparkles className="w-5 h-5 sm:w-[22px] sm:h-[22px] stroke-[1.9]" />
              </span>
              <span className="takwim-sf-display text-[13px] sm:text-[14px] font-semibold tracking-[-0.015em] text-white leading-snug line-clamp-2">
                Cuti Perayaan
              </span>
            </div>
          </div>
        </button>
      </div>

      {modalNode}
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
  remainingSchoolDays: _remainingSchoolDays,
  kpmAdditionalHolidays,
  customInstitution,
  onToggleCustomInstitution,
  onSelectDate,
  onJumpToMonth,
  onAddEvent,
}) => {
  const [activeFilter, setActiveFilter] = useState<TakwimFilterTab>('all');

  const detectedGroup: GroupCode = kpm.group.toUpperCase() === 'A' ? 'A' : 'B';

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
          {/* 1. DUA FAIL KHUSUS NEGERI (KALENDAR AKADEMIK & CUTI PERAYAAN) */}
          <TakwimDocumentFiles
            detectedGroup={detectedGroup}
            stateName={stateName}
            year={kpm.year}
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
