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
type FestiveFilter = 'all' | 'A' | 'B';

interface UnifiedTakwimItem {
  id: string;
  kind: 'school' | 'break' | 'additional';
  title: string;
  startDate: string;
  endDate?: string;
  days?: number;
  weeks?: number;
}

interface OfficialMonthSlice {
  range: string;
  days: number;
}

interface OfficialAcademicBlock {
  id: string;
  penggal: 1 | 2;
  kind: 'school' | 'break';
  title: string;
  startIso: string;
  rangeLabel: string;
  days: number;
  weeks: number;
  slices?: OfficialMonthSlice[];
}

interface OfficialGroupSchedule {
  code: GroupCode;
  lampiran: string;
  statesLabel: string;
  totalSchoolDays: number;
  totalSchoolWeeks: number;
  totalBreakDays: number;
  totalBreakWeeks: number;
  blocks: OfficialAcademicBlock[];
}

interface FestiveDateChip {
  dateLabel: string;
  dayLabel: string;
  iso: string;
  note?: string;
}

interface OfficialFestiveItem {
  id: string;
  name: string;
  festivalDates: string;
  festivalNote?: string;
  groupA: FestiveDateChip[];
  groupASummary: string;
  groupB: FestiveDateChip[];
  groupBSummary: string;
}

const OFFICIAL_ACADEMIC_2027: Record<GroupCode, OfficialGroupSchedule> = {
  A: {
    code: 'A',
    lampiran: 'Lampiran A',
    statesLabel: 'Kedah, Kelantan & Terengganu',
    totalSchoolDays: 201,
    totalSchoolWeeks: 44,
    totalBreakDays: 63,
    totalBreakWeeks: 8,
    blocks: [
      {
        id: 'a-p1-1',
        penggal: 1,
        kind: 'school',
        title: 'Penggal 1 · Sesi Awal',
        startIso: '2027-01-04',
        rangeLabel: '04 Jan – 04 Mac 2027',
        days: 39,
        weeks: 9,
        slices: [
          { range: '04.01 – 31.01.2027', days: 20 },
          { range: '01.02 – 28.02.2027', days: 15 },
          { range: '01.03 – 04.03.2027', days: 4 },
        ],
      },
      {
        id: 'a-c1',
        penggal: 1,
        kind: 'break',
        title: 'Cuti Penggal 1',
        startIso: '2027-03-05',
        rangeLabel: '05 Mac – 13 Mac 2027',
        days: 9,
        weeks: 1,
      },
      {
        id: 'a-p1-2',
        penggal: 1,
        kind: 'school',
        title: 'Penggal 1 · Sesi Kedua',
        startIso: '2027-03-14',
        rangeLabel: '14 Mac – 20 Mei 2027',
        days: 43,
        weeks: 10,
        slices: [
          { range: '14.03 – 31.03.2027', days: 13 },
          { range: '01.04 – 30.04.2027', days: 21 },
          { range: '01.05 – 20.05.2027', days: 9 },
        ],
      },
      {
        id: 'a-cmid',
        penggal: 1,
        kind: 'break',
        title: 'Cuti Pertengahan Tahun',
        startIso: '2027-05-21',
        rangeLabel: '21 Mei – 05 Jun 2027',
        days: 16,
        weeks: 2,
      },
      {
        id: 'a-p2-1',
        penggal: 2,
        kind: 'school',
        title: 'Penggal 2 · Sesi Awal',
        startIso: '2027-06-06',
        rangeLabel: '06 Jun – 26 Ogo 2027',
        days: 57,
        weeks: 12,
        slices: [
          { range: '06.06 – 30.06.2027', days: 17 },
          { range: '01.07 – 31.07.2027', days: 21 },
          { range: '01.08 – 26.08.2027', days: 19 },
        ],
      },
      {
        id: 'a-c2',
        penggal: 2,
        kind: 'break',
        title: 'Cuti Penggal 2',
        startIso: '2027-08-27',
        rangeLabel: '27 Ogo – 04 Sep 2027',
        days: 9,
        weeks: 1,
      },
      {
        id: 'a-p2-2',
        penggal: 2,
        kind: 'school',
        title: 'Penggal 2 · Sesi Akhir',
        startIso: '2027-09-05',
        rangeLabel: '05 Sep – 02 Dis 2027',
        days: 62,
        weeks: 13,
        slices: [
          { range: '05.09 – 30.09.2027', days: 19 },
          { range: '01.10 – 31.10.2027', days: 19 },
          { range: '01.11 – 30.11.2027', days: 22 },
          { range: '01.12 – 02.12.2027', days: 2 },
        ],
      },
      {
        id: 'a-cend',
        penggal: 2,
        kind: 'break',
        title: 'Cuti Akhir Persekolahan',
        startIso: '2027-12-03',
        rangeLabel: '03 Dis – 31 Dis 2027',
        days: 29,
        weeks: 4,
      },
    ],
  },
  B: {
    code: 'B',
    lampiran: 'Lampiran B',
    statesLabel:
      'Johor, Melaka, N. Sembilan, Pahang, Perak, Perlis, P. Pinang, Sabah, Sarawak, Selangor, WP KL, Labuan & Putrajaya',
    totalSchoolDays: 203,
    totalSchoolWeeks: 44,
    totalBreakDays: 62,
    totalBreakWeeks: 8,
    blocks: [
      {
        id: 'b-p1-1',
        penggal: 1,
        kind: 'school',
        title: 'Penggal 1 · Sesi Awal',
        startIso: '2027-01-04',
        rangeLabel: '04 Jan – 05 Mac 2027',
        days: 39,
        weeks: 9,
        slices: [
          { range: '04.01 – 31.01.2027', days: 20 },
          { range: '01.02 – 28.02.2027', days: 14 },
          { range: '01.03 – 05.03.2027', days: 5 },
        ],
      },
      {
        id: 'b-c1',
        penggal: 1,
        kind: 'break',
        title: 'Cuti Penggal 1',
        startIso: '2027-03-06',
        rangeLabel: '06 Mac – 14 Mac 2027',
        days: 9,
        weeks: 1,
      },
      {
        id: 'b-p1-2',
        penggal: 1,
        kind: 'school',
        title: 'Penggal 1 · Sesi Kedua',
        startIso: '2027-03-15',
        rangeLabel: '15 Mac – 21 Mei 2027',
        days: 45,
        weeks: 10,
        slices: [
          { range: '15.03 – 31.03.2027', days: 13 },
          { range: '01.04 – 30.04.2027', days: 22 },
          { range: '01.05 – 21.05.2027', days: 10 },
        ],
      },
      {
        id: 'b-cmid',
        penggal: 1,
        kind: 'break',
        title: 'Cuti Pertengahan Tahun',
        startIso: '2027-05-22',
        rangeLabel: '22 Mei – 06 Jun 2027',
        days: 16,
        weeks: 2,
      },
      {
        id: 'b-p2-1',
        penggal: 2,
        kind: 'school',
        title: 'Penggal 2 · Sesi Awal',
        startIso: '2027-06-07',
        rangeLabel: '07 Jun – 27 Ogo 2027',
        days: 58,
        weeks: 12,
        slices: [
          { range: '07.06 – 30.06.2027', days: 17 },
          { range: '01.07 – 31.07.2027', days: 22 },
          { range: '01.08 – 27.08.2027', days: 19 },
        ],
      },
      {
        id: 'b-c2',
        penggal: 2,
        kind: 'break',
        title: 'Cuti Penggal 2',
        startIso: '2027-08-28',
        rangeLabel: '28 Ogo – 05 Sep 2027',
        days: 9,
        weeks: 1,
      },
      {
        id: 'b-p2-2',
        penggal: 2,
        kind: 'school',
        title: 'Penggal 2 · Sesi Akhir',
        startIso: '2027-09-06',
        rangeLabel: '06 Sep – 03 Dis 2027',
        days: 61,
        weeks: 13,
        slices: [
          { range: '06.09 – 30.09.2027', days: 18 },
          { range: '01.10 – 31.10.2027', days: 18 },
          { range: '01.11 – 30.11.2027', days: 22 },
          { range: '01.12 – 03.12.2027', days: 3 },
        ],
      },
      {
        id: 'b-cend',
        penggal: 2,
        kind: 'break',
        title: 'Cuti Akhir Persekolahan',
        startIso: '2027-12-04',
        rangeLabel: '04 Dis – 31 Dis 2027',
        days: 28,
        weeks: 4,
      },
    ],
  },
};

const OFFICIAL_FESTIVE_2027: OfficialFestiveItem[] = [
  {
    id: 'cny-2027',
    name: 'Tahun Baharu Cina',
    festivalDates: '06 Feb (Sab) & 07 Feb (Ahd)',
    groupASummary: '3h Kedah · 4h Kelantan & Terengganu',
    groupA: [
      { dateLabel: '08 Feb', dayLabel: 'Isn', iso: '2027-02-08', note: 'Kelantan & Terengganu' },
      { dateLabel: '09 Feb', dayLabel: 'Sel', iso: '2027-02-09' },
      { dateLabel: '10 Feb', dayLabel: 'Rab', iso: '2027-02-10' },
      { dateLabel: '11 Feb', dayLabel: 'Kha', iso: '2027-02-11' },
    ],
    groupBSummary: '5 hari tambahan KPM',
    groupB: [
      { dateLabel: '05 Feb', dayLabel: 'Jum', iso: '2027-02-05' },
      { dateLabel: '09 Feb', dayLabel: 'Sel', iso: '2027-02-09' },
      { dateLabel: '10 Feb', dayLabel: 'Rab', iso: '2027-02-10' },
      { dateLabel: '11 Feb', dayLabel: 'Kha', iso: '2027-02-11' },
      { dateLabel: '12 Feb', dayLabel: 'Jum', iso: '2027-02-12' },
    ],
  },
  {
    id: 'aidilfitri-2027',
    name: 'Hari Raya Puasa',
    festivalDates: '10 Mac (Rab) & 11 Mac (Kha)',
    festivalNote: 'Dalam Cuti Penggal 1',
    groupASummary: '1 hari tambahan KPM',
    groupA: [{ dateLabel: '14 Mac', dayLabel: 'Ahd', iso: '2027-03-14' }],
    groupBSummary: 'Tiada tambahan (dalam cuti penggal)',
    groupB: [],
  },
  {
    id: 'aidiladha-2027',
    name: 'Hari Raya Korban',
    festivalDates: '17 Mei (Isn) & 18 Mei (Sel)*',
    festivalNote: '*18 Mei: Kelantan & Terengganu',
    groupASummary: '3h Kedah · 2h Kelantan & Terengganu',
    groupA: [
      { dateLabel: '16 Mei', dayLabel: 'Ahd', iso: '2027-05-16' },
      { dateLabel: '18 Mei', dayLabel: 'Sel', iso: '2027-05-18', note: 'Kedah sahaja' },
      { dateLabel: '19 Mei', dayLabel: 'Rab', iso: '2027-05-19' },
    ],
    groupBSummary: '2 hari tambahan KPM',
    groupB: [
      { dateLabel: '18 Mei', dayLabel: 'Sel', iso: '2027-05-18' },
      { dateLabel: '19 Mei', dayLabel: 'Rab', iso: '2027-05-19' },
    ],
  },
  {
    id: 'wesak-2027',
    name: 'Hari Wesak',
    festivalDates: '20 Mei (Kha)',
    groupASummary: 'Tiada tambahan',
    groupA: [],
    groupBSummary: '1 hari tambahan KPM',
    groupB: [{ dateLabel: '21 Mei', dayLabel: 'Jum', iso: '2027-05-21' }],
  },
  {
    id: 'deepavali-2027',
    name: 'Hari Deepavali',
    festivalDates: '28 Okt (Kha)',
    festivalNote: 'Kecuali Negeri Sarawak',
    groupASummary: '1 hari tambahan KPM',
    groupA: [{ dateLabel: '27 Okt', dayLabel: 'Rab', iso: '2027-10-27' }],
    groupBSummary: '2h (kecuali Sarawak) · 1h Sarawak',
    groupB: [
      { dateLabel: '27 Okt', dayLabel: 'Rab', iso: '2027-10-27', note: 'Kecuali Sarawak' },
      { dateLabel: '29 Okt', dayLabel: 'Jum', iso: '2027-10-29', note: 'Kecuali Sarawak' },
      { dateLabel: '28 Okt', dayLabel: 'Kha', iso: '2027-10-28', note: 'Sarawak sahaja' },
    ],
  },
];

const FESTIVE_IN_BREAK_NOTES = [
  { name: 'Hari Raya Puasa', date: '10 & 11 Mac 2027', term: 'Cuti Penggal 1' },
  { name: 'Pesta Kaamatan', date: '30 & 31 Mei 2027', term: 'Cuti Pertengahan · Sabah & Labuan' },
  { name: 'Hari Gawai Dayak', date: '01 & 02 Jun 2027', term: 'Cuti Pertengahan · Sarawak' },
  { name: 'Hari Krismas', date: '25 Dis 2027', term: 'Cuti Akhir Persekolahan' },
];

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
  defaultGroup: GroupCode;
  year: number;
  onSelectDate: (iso: string) => void;
  onJumpToMonth: (iso: string) => void;
}

const TakwimDocumentFiles: React.FC<TakwimDocumentFilesProps> = ({
  defaultGroup,
  year,
  onSelectDate,
  onJumpToMonth,
}) => {
  const [activeFolder, setActiveFolder] = useState<FolderModalKind | null>(null);
  const [renderedFolder, setRenderedFolder] = useState<FolderModalKind | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const [academicGroup, setAcademicGroup] = useState<GroupCode>(defaultGroup);
  const [festiveFilter, setFestiveFilter] = useState<FestiveFilter>(defaultGroup);

  useEffect(() => {
    setAcademicGroup(defaultGroup);
    setFestiveFilter(defaultGroup);
  }, [defaultGroup]);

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

  const currentAcademic = OFFICIAL_ACADEMIC_2027[academicGroup];
  const penggal1Blocks = useMemo(
    () => currentAcademic.blocks.filter((b) => b.penggal === 1),
    [currentAcademic]
  );
  const penggal2Blocks = useMemo(
    () => currentAcademic.blocks.filter((b) => b.penggal === 2),
    [currentAcademic]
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
            {/* Wrapper Helaian Kertas di Tengah Skrin */}
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                transitionTimingFunction: modalOpen
                  ? 'cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'cubic-bezier(0.4, 0, 1, 1)',
              }}
              className={`relative w-full max-w-[460px] max-h-[86dvh] flex flex-col transition-all duration-300 ${
                modalOpen
                  ? 'translate-y-0 scale-100 opacity-100'
                  : 'translate-y-10 scale-[0.95] opacity-0'
              }`}
            >
              {/* Lapisan Kertas Sokongan Halus */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 -top-2 h-5 rounded-t-[18px] bg-white/75 dark:bg-[#232734]/80 border border-b-0 border-black/[0.08] dark:border-white/[0.1]"
              />

              {/* Helaian Kertas Utama */}
              <article className="relative flex flex-col max-h-[86dvh] rounded-[26px] bg-white dark:bg-[#171A21] border border-black/[0.09] dark:border-white/[0.12] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.48)] overflow-hidden">
                {/* Garisan Aksen Puncak Kertas */}
                <div
                  className={`h-[3.5px] w-full shrink-0 ${
                    renderedFolder === 'academic'
                      ? 'bg-gradient-to-r from-[#2D3A58] via-[#4E6799] to-[#2D3A58]'
                      : 'bg-gradient-to-r from-[#1D423E] via-[#2C7A72] to-[#1D423E]'
                  }`}
                />

                {/* Header Sticky Helaian */}
                <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            renderedFolder === 'academic' ? 'bg-[#4E6799]' : 'bg-[#10B981]'
                          }`}
                        />
                        <span className="text-[10px] font-bold uppercase tracking-[0.09em] text-[#6E6E73] dark:text-[#98989D]">
                          {renderedFolder === 'academic'
                            ? `Fail 01 · ${currentAcademic.lampiran} KPM`
                            : 'Fail 02 · Lampiran C KPM'}
                        </span>
                      </div>
                      <h3
                        id="takwim-doc-modal-title"
                        className="takwim-sf-display text-[17px] sm:text-[18px] font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug mt-0.5"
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

                  {/* Apple Segmented Control: Kumpulan A / B */}
                  {renderedFolder === 'academic' ? (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 p-1 rounded-[13px] bg-[#F2F2F7] dark:bg-white/[0.06]">
                        {(['A', 'B'] as GroupCode[]).map((grp) => (
                          <button
                            key={grp}
                            type="button"
                            onClick={() => setAcademicGroup(grp)}
                            className={`py-1.5 rounded-[10px] text-[12px] font-semibold transition-all duration-200 cursor-pointer ${
                              academicGroup === grp
                                ? 'bg-white dark:bg-[#2A2F3D] text-[#1D1D1F] dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                                : 'text-[#6E6E73] dark:text-[#9CA3AF] hover:text-[#1D1D1F] dark:hover:text-white'
                            }`}
                          >
                            Kumpulan {grp}
                          </button>
                        ))}
                      </div>
                      <p className="text-[11px] leading-snug text-[#6E6E73] dark:text-[#9CA3AF]">
                        <span className="font-semibold text-[#1D1D1F] dark:text-[#E5E7EB]">
                          Negeri:{' '}
                        </span>
                        {currentAcademic.statesLabel}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 p-1 rounded-[13px] bg-[#F2F2F7] dark:bg-white/[0.06]">
                      {(
                        [
                          { id: 'all', label: 'Semua' },
                          { id: 'A', label: 'Kumpulan A' },
                          { id: 'B', label: 'Kumpulan B' },
                        ] as Array<{ id: FestiveFilter; label: string }>
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setFestiveFilter(tab.id)}
                          className={`py-1.5 rounded-[10px] text-[11.5px] font-semibold transition-all duration-200 cursor-pointer ${
                            festiveFilter === tab.id
                              ? 'bg-white dark:bg-[#243234] text-[#1D1D1F] dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]'
                              : 'text-[#6E6E73] dark:text-[#9CA3AF] hover:text-[#1D1D1F] dark:hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Isi Helaian Kertas (Skrol Lancar & Muat Telefon) */}
                <div className="overflow-y-auto overscroll-contain px-4 sm:px-5 py-3.5 space-y-4">
                  {renderedFolder === 'academic' ? (
                    <>
                      {/* Ringkasan Padat Kumpulan Terpilih */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-[14px] bg-[#F5F6F9] dark:bg-white/[0.045] px-3 py-2">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9CA3AF]">
                            Persekolahan
                          </p>
                          <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] mt-0.5">
                            {currentAcademic.totalSchoolDays} hari{' '}
                            <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#9CA3AF]">
                              · {currentAcademic.totalSchoolWeeks}m
                            </span>
                          </p>
                        </div>
                        <div className="rounded-[14px] bg-[#F2F7F4] dark:bg-[#1B2A25]/60 px-3 py-2">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#3F6250] dark:text-[#86B89E]">
                            Cuti Penggal
                          </p>
                          <p className="takwim-sf-display text-[15px] font-bold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] mt-0.5">
                            {currentAcademic.totalBreakDays} hari{' '}
                            <span className="text-[11px] font-medium text-[#5B7C6A] dark:text-[#86B89E]">
                              · {currentAcademic.totalBreakWeeks}m
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Penggal 1 & Penggal 2 */}
                      {[
                        { label: 'PENGGAL 1', items: penggal1Blocks },
                        { label: 'PENGGAL 2', items: penggal2Blocks },
                      ].map((section) => (
                        <div key={section.label} className="space-y-2">
                          <div className="flex items-center gap-2 px-0.5">
                            <span className="text-[10.5px] font-bold tracking-[0.1em] text-[#6E6E73] dark:text-[#9CA3AF]">
                              {section.label}
                            </span>
                            <span className="h-px flex-1 bg-black/[0.06] dark:bg-white/[0.08]" />
                          </div>

                          <div className="space-y-2">
                            {section.items.map((blk) => {
                              const isBreak = blk.kind === 'break';
                              return (
                                <button
                                  key={blk.id}
                                  type="button"
                                  onClick={() => {
                                    closeModal();
                                    onJumpToMonth(blk.startIso);
                                  }}
                                  className={`w-full text-left rounded-[16px] border p-3 transition active:scale-[0.99] cursor-pointer ${
                                    isBreak
                                      ? 'bg-[#F3F8F5] dark:bg-[#1A2924]/70 border-[#5B7C6A]/25 dark:border-[#5B7C6A]/35 hover:bg-[#EAF3EE] dark:hover:bg-[#1F312B]'
                                      : 'bg-white dark:bg-white/[0.03] border-black/[0.07] dark:border-white/[0.08] hover:bg-[#F8F9FB] dark:hover:bg-white/[0.055]'
                                  }`}
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                      <p
                                        className={`text-[13px] font-semibold tracking-[-0.01em] truncate ${
                                          isBreak
                                            ? 'text-[#2D543F] dark:text-[#A9D5BD]'
                                            : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                                        }`}
                                      >
                                        {blk.title}
                                      </p>
                                      <p className="text-[11px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9CA3AF] mt-0.5">
                                        {blk.rangeLabel}
                                      </p>
                                    </div>

                                    <div className="flex items-center gap-1 shrink-0">
                                      <span
                                        className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold terra-tabular ${
                                          isBreak
                                            ? 'bg-[#5B7C6A]/15 text-[#2D543F] dark:bg-[#5B7C6A]/30 dark:text-[#BEE3CE]'
                                            : 'bg-black/[0.055] text-[#1D1D1F] dark:bg-white/[0.09] dark:text-[#E5E7EB]'
                                        }`}
                                      >
                                        {blk.days}h · {blk.weeks}m
                                      </span>
                                      <ChevronRight className="w-3.5 h-3.5 text-[#9CA3AF]" />
                                    </div>
                                  </div>

                                  {blk.slices && blk.slices.length > 0 && (
                                    <div className="mt-2.5 pt-2 border-t border-black/[0.05] dark:border-white/[0.06] space-y-1">
                                      {blk.slices.map((sl) => (
                                        <div
                                          key={sl.range}
                                          className="flex items-center justify-between text-[11px] terra-tabular text-[#6E6E73] dark:text-[#9CA3AF]"
                                        >
                                          <span>{sl.range}</span>
                                          <span className="font-semibold text-[#424245] dark:text-[#D1D5DB]">
                                            {sl.days} hari
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <>
                      {/* 5 Perayaan Rasmi Lampiran C */}
                      <div className="space-y-2.5">
                        {OFFICIAL_FESTIVE_2027.map((fest) => {
                          const showA = festiveFilter === 'all' || festiveFilter === 'A';
                          const showB = festiveFilter === 'all' || festiveFilter === 'B';

                          return (
                            <div
                              key={fest.id}
                              className="rounded-[17px] border border-black/[0.07] dark:border-white/[0.08] bg-white dark:bg-white/[0.03] p-3.5 space-y-2.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h4 className="takwim-sf-display text-[14px] font-bold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                                    {fest.name}
                                  </h4>
                                  <p className="text-[11px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9CA3AF] mt-0.5">
                                    {fest.festivalDates}
                                  </p>
                                  {fest.festivalNote && (
                                    <p className="text-[10px] font-medium text-[#0F766E] dark:text-[#5EEAD4] mt-0.5">
                                      {fest.festivalNote}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="space-y-2 pt-2 border-t border-black/[0.05] dark:border-white/[0.06]">
                                {showA && (
                                  <div className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[10px] font-bold uppercase tracking-[0.07em] text-[#4E6799] dark:text-[#93C5FD]">
                                        Kumpulan A
                                      </span>
                                      <span className="text-[10px] font-medium text-[#6E6E73] dark:text-[#9CA3AF] text-right">
                                        {fest.groupASummary}
                                      </span>
                                    </div>
                                    {fest.groupA.length > 0 ? (
                                      <div className="flex flex-wrap gap-1.5">
                                        {fest.groupA.map((chip) => (
                                          <button
                                            key={`a-${chip.iso}`}
                                            type="button"
                                            onClick={() => {
                                              closeModal();
                                              onSelectDate(chip.iso);
                                            }}
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[10px] bg-[#F3F5FA] dark:bg-white/[0.07] hover:bg-[#E7ECF7] dark:hover:bg-white/[0.12] text-[11px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] active:scale-95 transition cursor-pointer"
                                          >
                                            <span>{chip.dateLabel}</span>
                                            <span className="text-[10px] font-medium text-[#6E6E73] dark:text-[#9CA3AF]">
                                              ({chip.dayLabel})
                                            </span>
                                            {chip.note && (
                                              <span className="text-[9.5px] font-semibold text-[#4E6799] dark:text-[#93C5FD]">
                                                · {chip.note}
                                              </span>
                                            )}
                                          </button>
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="text-[11px] text-[#86868B] dark:text-[#717684]">
                                        Tiada cuti tambahan KPM.
                                      </p>
                                    )}
                                  </div>
                                )}

                                {showA && showB && (
                                  <div className="h-px bg-black/[0.045] dark:bg-white/[0.06]" />
                                )}

                                {showB && (
                                  <div className="space-y-1.5">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[10px] font-bold uppercase tracking-[0.07em] text-[#0F766E] dark:text-[#5EEAD4]">
                                        Kumpulan B
                                      </span>
                                      <span className="text-[10px] font-medium text-[#6E6E73] dark:text-[#9CA3AF] text-right">
                                        {fest.groupBSummary}
                                      </span>
                                    </div>
                                    {fest.groupB.length > 0 ? (
                                      <div className="flex flex-wrap gap-1.5">
                                        {fest.groupB.map((chip) => (
                                          <button
                                            key={`b-${chip.iso}-${chip.note || ''}`}
                                            type="button"
                                            onClick={() => {
                                              closeModal();
                                              onSelectDate(chip.iso);
                                            }}
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[10px] bg-[#EEF7F6] dark:bg-[#1B3130]/70 hover:bg-[#E1F1EF] dark:hover:bg-[#223E3D] text-[11px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] active:scale-95 transition cursor-pointer"
                                          >
                                            <span>{chip.dateLabel}</span>
                                            <span className="text-[10px] font-medium text-[#567370] dark:text-[#94B8B4]">
                                              ({chip.dayLabel})
                                            </span>
                                            {chip.note && (
                                              <span className="text-[9.5px] font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                                                · {chip.note}
                                              </span>
                                            )}
                                          </button>
                                        ))}
                                      </div>
                                    ) : (
                                      <p className="text-[11px] text-[#86868B] dark:text-[#717684]">
                                        Tiada cuti tambahan KPM.
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Catatan Perayaan Dalam Cuti Penggal */}
                      <div className="rounded-[16px] bg-[#F5F5F7] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.07] p-3.5 space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9CA3AF]">
                          Catatan · Perayaan Dalam Cuti Penggal
                        </p>
                        <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                          {FESTIVE_IN_BREAK_NOTES.map((note) => (
                            <div
                              key={note.name}
                              className="py-1.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <p className="text-[12px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                  {note.name}
                                </p>
                                <p className="text-[10px] text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                                  {note.term}
                                </p>
                              </div>
                              <span className="text-[11px] font-semibold terra-tabular text-[#424245] dark:text-[#D1D5DB] shrink-0">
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
                  <span className="text-[10.5px] font-medium text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                    Sumber rasmi KPM {year}
                  </span>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] text-[12px] font-semibold active:scale-95 transition cursor-pointer shrink-0"
                  >
                    Tutup Fail
                  </button>
                </div>
              </article>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section aria-label="Fail Rasmi Takwim KPM">
      {/* 2 Fail Gelap Premium (2 Columns Sebaris di Mobile & Desktop) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-1">
        {/* FAIL 01: KALENDAR AKADEMIK (MIDNIGHT SLATE) */}
        <button
          type="button"
          onClick={() => setActiveFolder('academic')}
          aria-haspopup="dialog"
          aria-expanded={activeFolder === 'academic'}
          className="group relative text-left pt-2.5 cursor-pointer focus:outline-none select-none"
        >
          <div className="relative h-[146px] sm:h-[156px] w-full">
            {/* Telinga Fail */}
            <div className="absolute top-[10px] left-0 h-[22px] w-[48%] rounded-t-[11px] bg-[#1C2230] border border-b-0 border-white/[0.12] px-2.5 flex items-center gap-1.5">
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
                <span className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#4E6799] dark:text-[#93C5FD]">
                  KPM · {year}
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#EFF3FA] dark:bg-white/[0.08] text-[9px] font-bold text-[#2D3A58] dark:text-[#CBD5E1]">
                  Kump. A & B
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  <span className="truncate">Penggal 1 & 2</span>
                  <span className="text-[9.5px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9CA3AF]">
                    44m
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-[2.5px] w-9 rounded-full bg-[#4E6799]" />
                  <span className="h-[2.5px] flex-1 rounded-full bg-black/[0.07] dark:bg-white/[0.1]" />
                </div>
              </div>
            </div>

            {/* Poket Hadapan Fail Gelap */}
            <div className="absolute inset-x-0 bottom-0 h-[66px] sm:h-[70px] z-20 rounded-[18px] bg-gradient-to-b from-[#2A3347] to-[#1D2434] border border-white/[0.12] border-t-white/[0.24] shadow-[0_-8px_18px_-10px_rgba(0,0,0,0.45)] px-3.5 py-2.5 flex flex-col justify-between transition-transform duration-200 group-active:scale-[0.985]">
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
                  Kumpulan A · Kumpulan B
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
          <div className="relative h-[146px] sm:h-[156px] w-full">
            {/* Telinga Fail */}
            <div className="absolute top-[10px] left-0 h-[22px] w-[48%] rounded-t-[11px] bg-[#162827] border border-b-0 border-white/[0.12] px-2.5 flex items-center gap-1.5">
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
                <span className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#0F766E] dark:text-[#5EEAD4]">
                  Lampiran C
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-[#EAF6F4] dark:bg-white/[0.08] text-[9px] font-bold text-[#0F766E] dark:text-[#99F6E4]">
                  5 Perayaan
                </span>
              </div>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between text-[10.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  <span className="truncate">Tambahan KPM</span>
                  <span className="text-[9.5px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9CA3AF]">
                    {year}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-[2.5px] w-9 rounded-full bg-[#0D9488]" />
                  <span className="h-[2.5px] flex-1 rounded-full bg-black/[0.07] dark:bg-white/[0.1]" />
                </div>
              </div>
            </div>

            {/* Poket Hadapan Fail Gelap */}
            <div className="absolute inset-x-0 bottom-0 h-[66px] sm:h-[70px] z-20 rounded-[18px] bg-gradient-to-b from-[#223F3D] to-[#172B2A] border border-white/[0.12] border-t-white/[0.24] shadow-[0_-8px_18px_-10px_rgba(0,0,0,0.45)] px-3.5 py-2.5 flex flex-col justify-between transition-transform duration-200 group-active:scale-[0.985]">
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
                  Tambahan Cuti KPM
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

  const defaultGroup: GroupCode = kpm.group.toUpperCase() === 'A' ? 'A' : 'B';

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
          {/* 1. DUA FAIL RASMI KPM (KALENDAR AKADEMIK A/B & CUTI PERAYAAN) */}
          <TakwimDocumentFiles
            defaultGroup={defaultGroup}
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
