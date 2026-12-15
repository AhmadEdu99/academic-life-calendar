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
  duration: string;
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
      duration: '39h · 9m',
    },
    {
      id: 'a-c1',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Penggal 1',
      startIso: '2027-03-05',
      dateRange: '05 Mac – 13 Mac',
      duration: '9h · 1m',
    },
    {
      id: 'a-p1-2',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-03-14',
      dateRange: '14 Mac – 20 Mei',
      duration: '43h · 10m',
    },
    {
      id: 'a-cmid',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Pertengahan',
      startIso: '2027-05-21',
      dateRange: '21 Mei – 05 Jun',
      duration: '16h · 2m',
    },
    {
      id: 'a-p2-1',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-06-06',
      dateRange: '06 Jun – 26 Ogo',
      duration: '57h · 12m',
    },
    {
      id: 'a-c2',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Penggal 2',
      startIso: '2027-08-27',
      dateRange: '27 Ogo – 04 Sep',
      duration: '9h · 1m',
    },
    {
      id: 'a-p2-2',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-09-05',
      dateRange: '05 Sep – 02 Dis',
      duration: '62h · 13m',
    },
    {
      id: 'a-cend',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Akhir Tahun',
      startIso: '2027-12-03',
      dateRange: '03 Dis – 31 Dis',
      duration: '29h · 4m',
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
      duration: '39h · 9m',
    },
    {
      id: 'b-c1',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Penggal 1',
      startIso: '2027-03-06',
      dateRange: '06 Mac – 14 Mac',
      duration: '9h · 1m',
    },
    {
      id: 'b-p1-2',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-03-15',
      dateRange: '15 Mac – 21 Mei',
      duration: '45h · 10m',
    },
    {
      id: 'b-cmid',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Pertengahan',
      startIso: '2027-05-22',
      dateRange: '22 Mei – 06 Jun',
      duration: '16h · 2m',
    },
    {
      id: 'b-p2-1',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-06-07',
      dateRange: '07 Jun – 27 Ogo',
      duration: '58h · 12m',
    },
    {
      id: 'b-c2',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Penggal 2',
      startIso: '2027-08-28',
      dateRange: '28 Ogo – 05 Sep',
      duration: '9h · 1m',
    },
    {
      id: 'b-p2-2',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan',
      startIso: '2027-09-06',
      dateRange: '06 Sep – 03 Dis',
      duration: '61h · 13m',
    },
    {
      id: 'b-cend',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Akhir Tahun',
      startIso: '2027-12-04',
      dateRange: '04 Dis – 31 Dis',
      duration: '28h · 4m',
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
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
            className={`fixed inset-0 z-[120] h-[100dvh] w-screen flex items-center justify-center p-3 sm:p-6 bg-black/55 transition-opacity duration-250 ease-out ${
              modalOpen ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Helaian Kertas Tengah Skrin (Animasi Tarik Keluar) */}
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
                className="pointer-events-none absolute inset-x-4 -top-2 h-5 rounded-t-[18px] bg-white/75 dark:bg-[#232734]/80 border border-b-0 border-black/[0.08] dark:border-white/[0.1]"
              />

              <article className="relative flex flex-col max-h-[85dvh] rounded-[26px] bg-white dark:bg-[#171A21] border border-black/[0.09] dark:border-white/[0.12] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.48)] overflow-hidden">
                {/* Jalur Aksen Atas */}
                <div
                  className={`h-[3.5px] w-full shrink-0 ${
                    renderedFolder === 'academic'
                      ? 'bg-gradient-to-r from-[#263147] via-[#4E6799] to-[#263147]'
                      : 'bg-gradient-to-r from-[#183835] via-[#2C7A72] to-[#183835]'
                  }`}
                />

                {/* Header Dokumen Ringkas (Auto-Detect Negeri & Kumpulan) */}
                <div className="px-4 sm:px-5 pt-4 pb-3.5 border-b border-black/[0.07] dark:border-white/[0.08] flex items-start justify-between gap-3 shrink-0">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          renderedFolder === 'academic' ? 'bg-[#4E6799]' : 'bg-[#10B981]'
                        }`}
                      />
                      <span className="text-[10.5px] font-semibold tracking-[0.04em] text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                        {stateName} · Kumpulan {detectedGroup}
                      </span>
                    </div>
                    <h3
                      id="takwim-doc-modal-title"
                      className="takwim-sf-display text-[17.5px] sm:text-[18.5px] font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug mt-0.5"
                    >
                      {renderedFolder === 'academic'
                        ? `Kalendar Akademik ${year}`
                        : `Cuti Perayaan ${year}`}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Tutup fail"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[#6E6E73] dark:text-[#A1A1AA] hover:bg-black/[0.09] dark:hover:bg-white/[0.14] hover:text-[#1D1D1F] dark:hover:text-white active:scale-95 transition cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Isi Helaian Berstruktur Lajur & Garisan Halus */}
                <div className="overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 space-y-4">
                  {renderedFolder === 'academic' ? (
                    <>
                      {[
                        { label: 'Penggal 1', rows: penggal1Rows },
                        { label: 'Penggal 2', rows: penggal2Rows },
                      ].map((groupSection) => (
                        <div key={groupSection.label} className="space-y-1.5">
                          {/* Tajuk Seksyen + Garisan */}
                          <div className="flex items-center gap-2.5 px-1">
                            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#1D1D1F] dark:text-[#E5E7EB]">
                              {groupSection.label}
                            </span>
                            <span className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.1]" />
                          </div>

                          {/* Jadual 3 Lajur dengan Garisan Pemisah */}
                          <div className="rounded-[16px] border border-black/[0.07] dark:border-white/[0.09] overflow-hidden">
                            {/* Header Lajur */}
                            <div className="grid grid-cols-[1.15fr_1fr_auto] gap-2 px-3 py-2 bg-[#F5F6F8] dark:bg-white/[0.04] border-b border-black/[0.06] dark:border-white/[0.08] text-[10px] font-bold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9CA3AF]">
                              <span>Perkara</span>
                              <span>Tarikh</span>
                              <span className="text-right">Tempoh</span>
                            </div>

                            {/* Baris Data */}
                            <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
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
                                    className={`w-full text-left grid grid-cols-[1.15fr_1fr_auto] items-center gap-2 px-3 py-2.5 transition cursor-pointer ${
                                      isBreak
                                        ? 'bg-[#F2F8F4] dark:bg-[#192823]/75 hover:bg-[#E7F3EC] dark:hover:bg-[#1F312B]'
                                        : 'bg-white dark:bg-transparent hover:bg-[#F8F9FB] dark:hover:bg-white/[0.04]'
                                    }`}
                                  >
                                    <div className="flex items-center gap-1.5 min-w-0">
                                      <span
                                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                          isBreak ? 'bg-[#5B7C6A]' : 'bg-[#4E6799]'
                                        }`}
                                      />
                                      <span
                                        className={`text-[12px] font-semibold truncate ${
                                          isBreak
                                            ? 'text-[#2D543F] dark:text-[#A9D5BD]'
                                            : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                                        }`}
                                      >
                                        {row.title}
                                      </span>
                                    </div>

                                    <span className="text-[11.5px] font-medium terra-tabular text-[#424245] dark:text-[#D1D5DB] truncate">
                                      {row.dateRange}
                                    </span>

                                    <span
                                      className={`text-[11px] font-semibold terra-tabular text-right whitespace-nowrap ${
                                        isBreak
                                          ? 'text-[#2D543F] dark:text-[#A9D5BD]'
                                          : 'text-[#6E6E73] dark:text-[#9CA3AF]'
                                      }`}
                                    >
                                      {row.duration}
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
                      {/* Jadual 2 Lajur Cuti Perayaan Khusus Negeri */}
                      <div className="rounded-[16px] border border-black/[0.07] dark:border-white/[0.09] overflow-hidden">
                        {/* Header Lajur */}
                        <div className="grid grid-cols-[1fr_1.15fr] gap-3 px-3.5 py-2 bg-[#F5F6F8] dark:bg-white/[0.04] border-b border-black/[0.06] dark:border-white/[0.08] text-[10px] font-bold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9CA3AF]">
                          <span>Perayaan</span>
                          <span>Tarikh Tambahan</span>
                        </div>

                        {/* Baris Perayaan dengan Garisan Pemisah */}
                        <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
                          {festiveRows.map((row) => (
                            <div
                              key={row.id}
                              className="grid grid-cols-[1fr_1.15fr] items-start gap-3 px-3.5 py-3 bg-white dark:bg-transparent"
                            >
                              {/* Lajur Kiri: Nama & Tarikh Perayaan */}
                              <div className="min-w-0 pr-1 border-r border-black/[0.05] dark:border-white/[0.06]">
                                <p className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
                                  {row.name}
                                </p>
                                <p className="text-[11px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9CA3AF] mt-0.5">
                                  {row.festivalDate}
                                </p>
                              </div>

                              {/* Lajur Kanan: Tarikh Tambahan (Boleh Klik) */}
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
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-[9px] bg-[#EEF7F6] dark:bg-[#1B3130]/75 hover:bg-[#E1F1EF] dark:hover:bg-[#23403E] text-[11px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] active:scale-95 transition cursor-pointer"
                                      >
                                        <span>{chip.label}</span>
                                        <span className="text-[9.5px] font-medium text-[#52706C] dark:text-[#94B8B4]">
                                          {chip.day}
                                        </span>
                                      </button>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="text-[11.5px] font-medium text-[#86868B] dark:text-[#7E8594] pt-0.5">
                                    {row.emptyNote || '—'}
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Jadual Ringkas Perayaan Dalam Cuti Penggal */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5 px-1">
                          <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9CA3AF]">
                            Dalam Cuti Penggal
                          </span>
                          <span className="h-px flex-1 bg-black/[0.08] dark:bg-white/[0.1]" />
                        </div>

                        <div className="rounded-[16px] border border-black/[0.07] dark:border-white/[0.09] divide-y divide-black/[0.06] dark:divide-white/[0.07] overflow-hidden">
                          {breakFestiveNotes.map((note) => (
                            <div
                              key={note.name}
                              className="grid grid-cols-[1.2fr_auto] items-center gap-2 px-3.5 py-2.5 bg-[#FAFAFC] dark:bg-white/[0.025]"
                            >
                              <div className="min-w-0">
                                <p className="text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                  {note.name}
                                </p>
                                <p className="text-[10.5px] text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                                  {note.term}
                                </p>
                              </div>
                              <span className="text-[11.5px] font-semibold terra-tabular text-[#424245] dark:text-[#D1D5DB] whitespace-nowrap">
                                {note.date}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Footer Ringkas */}
                <div className="px-4 sm:px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.08] bg-[#FAFAFC] dark:bg-white/[0.02] flex items-center justify-between gap-2 shrink-0">
                  <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                    Tekan tarikh untuk lihat kalendar
                  </span>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] text-[12px] font-semibold active:scale-95 transition cursor-pointer shrink-0"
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
      {/* 2 Fail Gelap Minimalis (Tanpa Label Kumpulan A/B & Tanpa Tambahan Cuti KPM) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-1">
        {/* FAIL 01: KALENDAR AKADEMIK (MIDNIGHT SLATE) */}
        <button
          type="button"
          onClick={() => setActiveFolder('academic')}
          aria-haspopup="dialog"
          aria-expanded={activeFolder === 'academic'}
          className="group relative text-left pt-2.5 cursor-pointer focus:outline-none select-none"
        >
          <div className="relative h-[142px] sm:h-[150px] w-full">
            {/* Telinga Fail */}
            <div className="absolute top-[10px] left-0 h-[22px] w-[46%] rounded-t-[11px] bg-[#1C2230] border border-b-0 border-white/[0.12] px-2.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] shrink-0" />
              <span className="text-[9px] font-bold tracking-[0.09em] text-white/75 terra-tabular">
                FAIL 01
              </span>
            </div>

            {/* Badan Belakang Fail */}
            <div className="absolute inset-x-0 bottom-0 top-[28px] rounded-[18px] rounded-tl-none bg-[#1C2230] border border-white/[0.1] shadow-[0_14px_28px_-16px_rgba(15,23,42,0.55)] group-hover:shadow-[0_18px_34px_-14px_rgba(15,23,42,0.68)] transition-shadow duration-300" />

            {/* Kertas Sokongan Belakang */}
            <div className="pointer-events-none absolute inset-x-3.5 top-[15px] bottom-[34px] rounded-t-[11px] bg-[#ECEFF5] dark:bg-[#252B3B] border border-black/[0.06] dark:border-white/[0.08] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-[1deg]" />

            {/* Helaian Kertas Utama Terkeluar */}
            <div className="absolute inset-x-2.5 top-[4px] bottom-[28px] z-10 rounded-t-[13px] rounded-b-[9px] bg-white dark:bg-[#171B24] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.28)] px-3 pt-2.5 pb-2 transition-all duration-300 ease-out group-hover:-translate-y-2.5 group-hover:shadow-[0_12px_22px_-10px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[9.5px] font-bold tracking-[0.05em] text-[#4E6799] dark:text-[#93C5FD] truncate">
                  {stateName}
                </span>
                <span className="text-[9.5px] font-semibold terra-tabular text-[#6E6E73] dark:text-[#9CA3AF] shrink-0">
                  {year}
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <p className="text-[10.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                  Penggal 1 & 2
                </p>
                <div className="flex items-center gap-1">
                  <span className="h-[2.5px] w-9 rounded-full bg-[#4E6799]" />
                  <span className="h-[2.5px] flex-1 rounded-full bg-black/[0.07] dark:bg-white/[0.1]" />
                </div>
              </div>
            </div>

            {/* Poket Hadapan Fail Gelap */}
            <div className="absolute inset-x-0 bottom-0 h-[64px] sm:h-[68px] z-20 rounded-[18px] bg-gradient-to-b from-[#2A3347] to-[#1D2434] border border-white/[0.12] border-t-white/[0.24] shadow-[0_-8px_18px_-10px_rgba(0,0,0,0.45)] px-3.5 py-2.5 flex flex-col justify-between transition-transform duration-200 group-active:scale-[0.985]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-[8px] bg-white/[0.12] text-white shrink-0">
                  <CalendarDays className="w-3.5 h-3.5 stroke-[2]" />
                </span>
                <span className="takwim-sf-display text-[12.5px] sm:text-[13.5px] font-semibold tracking-[-0.015em] text-white truncate">
                  Kalendar Akademik
                </span>
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-medium text-white/65 truncate">
                  Buka helaian
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-white/70 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </div>
            </div>
          </div>
        </button>

        {/* FAIL 02: CUTI PERAYAAN (DEEP SMOKED PINE) */}
        <button
          type="button"
          onClick={() => setActiveFolder('festive')}
          aria-haspopup="dialog"
          aria-expanded={activeFolder === 'festive'}
          className="group relative text-left pt-2.5 cursor-pointer focus:outline-none select-none"
        >
          <div className="relative h-[142px] sm:h-[150px] w-full">
            {/* Telinga Fail */}
            <div className="absolute top-[10px] left-0 h-[22px] w-[46%] rounded-t-[11px] bg-[#162827] border border-b-0 border-white/[0.12] px-2.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] shrink-0" />
              <span className="text-[9px] font-bold tracking-[0.09em] text-white/75 terra-tabular">
                FAIL 02
              </span>
            </div>

            {/* Badan Belakang Fail */}
            <div className="absolute inset-x-0 bottom-0 top-[28px] rounded-[18px] rounded-tl-none bg-[#162827] border border-white/[0.1] shadow-[0_14px_28px_-16px_rgba(12,38,36,0.58)] group-hover:shadow-[0_18px_34px_-14px_rgba(12,38,36,0.72)] transition-shadow duration-300" />

            {/* Kertas Sokongan Belakang */}
            <div className="pointer-events-none absolute inset-x-3.5 top-[15px] bottom-[34px] rounded-t-[11px] bg-[#EAF2F0] dark:bg-[#203231] border border-black/[0.06] dark:border-white/[0.08] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[1deg]" />

            {/* Helaian Kertas Utama Terkeluar */}
            <div className="absolute inset-x-2.5 top-[4px] bottom-[28px] z-10 rounded-t-[13px] rounded-b-[9px] bg-white dark:bg-[#152020] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.28)] px-3 pt-2.5 pb-2 transition-all duration-300 ease-out group-hover:-translate-y-2.5 group-hover:shadow-[0_12px_22px_-10px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[9.5px] font-bold tracking-[0.05em] text-[#0F766E] dark:text-[#5EEAD4] truncate">
                  {stateName}
                </span>
                <span className="text-[9.5px] font-semibold terra-tabular text-[#6E6E73] dark:text-[#9CA3AF] shrink-0">
                  {year}
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <p className="text-[10.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                  5 Perayaan Utama
                </p>
                <div className="flex items-center gap-1">
                  <span className="h-[2.5px] w-9 rounded-full bg-[#0D9488]" />
                  <span className="h-[2.5px] flex-1 rounded-full bg-black/[0.07] dark:bg-white/[0.1]" />
                </div>
              </div>
            </div>

            {/* Poket Hadapan Fail Gelap */}
            <div className="absolute inset-x-0 bottom-0 h-[64px] sm:h-[68px] z-20 rounded-[18px] bg-gradient-to-b from-[#223F3D] to-[#172B2A] border border-white/[0.12] border-t-white/[0.24] shadow-[0_-8px_18px_-10px_rgba(0,0,0,0.45)] px-3.5 py-2.5 flex flex-col justify-between transition-transform duration-200 group-active:scale-[0.985]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-[8px] bg-white/[0.12] text-white shrink-0">
                  <Sparkles className="w-3.5 h-3.5 stroke-[2]" />
                </span>
                <span className="takwim-sf-display text-[12.5px] sm:text-[13.5px] font-semibold tracking-[-0.015em] text-white truncate">
                  Cuti Perayaan
                </span>
              </div>
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-medium text-white/65 truncate">
                  Buka helaian
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-white/70 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </div>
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
