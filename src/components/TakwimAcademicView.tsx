import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  GraduationCap,
  Plus,
  Search,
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

type GroupCode = 'A' | 'B';
type FolderModalKind = 'academic' | 'festive';
type AcademicSheetTab = 'all' | 'p1' | 'p2' | 'break';
type FestiveSheetTab = 'additional' | 'inBreak';
type TakwimFilterTab = 'all' | 'school' | 'break' | 'additional';

interface OfficialMonthSlice {
  label: string;
  range: string;
  days: number;
}

interface OfficialAcademicBlock {
  id: string;
  penggal: 1 | 2;
  kind: 'school' | 'break';
  title: string;
  shortTitle: string;
  startIso: string;
  endIso: string;
  dateRange: string;
  daysLabel: string;
  weeksLabel: string;
  days: number;
  slices?: OfficialMonthSlice[];
}

interface FestiveChip {
  label: string;
  day: string;
  fullDate: string;
  iso: string;
  festivalName: string;
}

interface StateFestiveRow {
  id: string;
  name: string;
  festivalDate: string;
  chips: FestiveChip[];
  emptyNote?: string;
}

interface BreakFestiveNote {
  id: string;
  name: string;
  date: string;
  term: string;
  iso: string;
}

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
const MONTH_INITIAL_MY = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'O', 'S', 'O', 'N', 'D'];
const DAY_SHORT_MY = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];
const DAY_FULL_MY = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];

const OFFICIAL_ACADEMIC_BLOCKS: Record<GroupCode, OfficialAcademicBlock[]> = {
  A: [
    {
      id: 'a-p1-1',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan Awal',
      shortTitle: 'P1 Sesi 1',
      startIso: '2027-01-04',
      endIso: '2027-03-04',
      dateRange: '04 Jan – 04 Mac',
      daysLabel: '39h',
      weeksLabel: '9m',
      days: 39,
      slices: [
        { label: 'Januari', range: '04.01 – 31.01.2027', days: 20 },
        { label: 'Februari', range: '01.02 – 28.02.2027', days: 15 },
        { label: 'Mac', range: '01.03 – 04.03.2027', days: 4 },
      ],
    },
    {
      id: 'a-c1',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Penggal 1',
      shortTitle: 'Cuti P1',
      startIso: '2027-03-05',
      endIso: '2027-03-13',
      dateRange: '05 Mac – 13 Mac',
      daysLabel: '9h',
      weeksLabel: '1m',
      days: 9,
    },
    {
      id: 'a-p1-2',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan Kedua',
      shortTitle: 'P1 Sesi 2',
      startIso: '2027-03-14',
      endIso: '2027-05-20',
      dateRange: '14 Mac – 20 Mei',
      daysLabel: '43h',
      weeksLabel: '10m',
      days: 43,
      slices: [
        { label: 'Mac', range: '14.03 – 31.03.2027', days: 13 },
        { label: 'April', range: '01.04 – 30.04.2027', days: 21 },
        { label: 'Mei', range: '01.05 – 20.05.2027', days: 9 },
      ],
    },
    {
      id: 'a-cmid',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Pertengahan Tahun',
      shortTitle: 'Cuti Pertengahan',
      startIso: '2027-05-21',
      endIso: '2027-06-05',
      dateRange: '21 Mei – 05 Jun',
      daysLabel: '16h',
      weeksLabel: '2m',
      days: 16,
    },
    {
      id: 'a-p2-1',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan Awal',
      shortTitle: 'P2 Sesi 1',
      startIso: '2027-06-06',
      endIso: '2027-08-26',
      dateRange: '06 Jun – 26 Ogo',
      daysLabel: '57h',
      weeksLabel: '12m',
      days: 57,
      slices: [
        { label: 'Jun', range: '06.06 – 30.06.2027', days: 17 },
        { label: 'Julai', range: '01.07 – 31.07.2027', days: 21 },
        { label: 'Ogos', range: '01.08 – 26.08.2027', days: 19 },
      ],
    },
    {
      id: 'a-c2',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Penggal 2',
      shortTitle: 'Cuti P2',
      startIso: '2027-08-27',
      endIso: '2027-09-04',
      dateRange: '27 Ogo – 04 Sep',
      daysLabel: '9h',
      weeksLabel: '1m',
      days: 9,
    },
    {
      id: 'a-p2-2',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan Akhir',
      shortTitle: 'P2 Sesi 2',
      startIso: '2027-09-05',
      endIso: '2027-12-02',
      dateRange: '05 Sep – 02 Dis',
      daysLabel: '62h',
      weeksLabel: '13m',
      days: 62,
      slices: [
        { label: 'September', range: '05.09 – 30.09.2027', days: 19 },
        { label: 'Oktober', range: '01.10 – 31.10.2027', days: 19 },
        { label: 'November', range: '01.11 – 30.11.2027', days: 22 },
        { label: 'Disember', range: '01.12 – 02.12.2027', days: 2 },
      ],
    },
    {
      id: 'a-cend',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Akhir Tahun',
      shortTitle: 'Cuti Akhir',
      startIso: '2027-12-03',
      endIso: '2027-12-31',
      dateRange: '03 Dis – 31 Dis',
      daysLabel: '29h',
      weeksLabel: '4m',
      days: 29,
    },
  ],
  B: [
    {
      id: 'b-p1-1',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan Awal',
      shortTitle: 'P1 Sesi 1',
      startIso: '2027-01-04',
      endIso: '2027-03-05',
      dateRange: '04 Jan – 05 Mac',
      daysLabel: '39h',
      weeksLabel: '9m',
      days: 39,
      slices: [
        { label: 'Januari', range: '04.01 – 31.01.2027', days: 20 },
        { label: 'Februari', range: '01.02 – 28.02.2027', days: 14 },
        { label: 'Mac', range: '01.03 – 05.03.2027', days: 5 },
      ],
    },
    {
      id: 'b-c1',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Penggal 1',
      shortTitle: 'Cuti P1',
      startIso: '2027-03-06',
      endIso: '2027-03-14',
      dateRange: '06 Mac – 14 Mac',
      daysLabel: '9h',
      weeksLabel: '1m',
      days: 9,
    },
    {
      id: 'b-p1-2',
      penggal: 1,
      kind: 'school',
      title: 'Sesi Persekolahan Kedua',
      shortTitle: 'P1 Sesi 2',
      startIso: '2027-03-15',
      endIso: '2027-05-21',
      dateRange: '15 Mac – 21 Mei',
      daysLabel: '45h',
      weeksLabel: '10m',
      days: 45,
      slices: [
        { label: 'Mac', range: '15.03 – 31.03.2027', days: 13 },
        { label: 'April', range: '01.04 – 30.04.2027', days: 22 },
        { label: 'Mei', range: '01.05 – 21.05.2027', days: 10 },
      ],
    },
    {
      id: 'b-cmid',
      penggal: 1,
      kind: 'break',
      title: 'Cuti Pertengahan Tahun',
      shortTitle: 'Cuti Pertengahan',
      startIso: '2027-05-22',
      endIso: '2027-06-06',
      dateRange: '22 Mei – 06 Jun',
      daysLabel: '16h',
      weeksLabel: '2m',
      days: 16,
    },
    {
      id: 'b-p2-1',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan Awal',
      shortTitle: 'P2 Sesi 1',
      startIso: '2027-06-07',
      endIso: '2027-08-27',
      dateRange: '07 Jun – 27 Ogo',
      daysLabel: '58h',
      weeksLabel: '12m',
      days: 58,
      slices: [
        { label: 'Jun', range: '07.06 – 30.06.2027', days: 17 },
        { label: 'Julai', range: '01.07 – 31.07.2027', days: 22 },
        { label: 'Ogos', range: '01.08 – 27.08.2027', days: 19 },
      ],
    },
    {
      id: 'b-c2',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Penggal 2',
      shortTitle: 'Cuti P2',
      startIso: '2027-08-28',
      endIso: '2027-09-05',
      dateRange: '28 Ogo – 05 Sep',
      daysLabel: '9h',
      weeksLabel: '1m',
      days: 9,
    },
    {
      id: 'b-p2-2',
      penggal: 2,
      kind: 'school',
      title: 'Sesi Persekolahan Akhir',
      shortTitle: 'P2 Sesi 2',
      startIso: '2027-09-06',
      endIso: '2027-12-03',
      dateRange: '06 Sep – 03 Dis',
      daysLabel: '61h',
      weeksLabel: '13m',
      days: 61,
      slices: [
        { label: 'September', range: '06.09 – 30.09.2027', days: 18 },
        { label: 'Oktober', range: '01.10 – 31.10.2027', days: 18 },
        { label: 'November', range: '01.11 – 30.11.2027', days: 22 },
        { label: 'Disember', range: '01.12 – 03.12.2027', days: 3 },
      ],
    },
    {
      id: 'b-cend',
      penggal: 2,
      kind: 'break',
      title: 'Cuti Akhir Tahun',
      shortTitle: 'Cuti Akhir',
      startIso: '2027-12-04',
      endIso: '2027-12-31',
      dateRange: '04 Dis – 31 Dis',
      daysLabel: '28h',
      weeksLabel: '4m',
      days: 28,
    },
  ],
};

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
    weekdayFull: DAY_FULL_MY[dt.getDay()] || '',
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

function formatFullWeekdayDate(iso: string) {
  const p = parseIsoParts(iso);
  return `${p.weekdayFull}, ${p.day} ${p.monthTitle} ${p.year}`;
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

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDayOfYearFraction(iso: string): number {
  const p = parseIsoParts(iso);
  const start = new Date(p.year, 0, 1).getTime();
  const end = new Date(p.year, 11, 31).getTime();
  const cur = new Date(p.year, p.monthIndex, p.day).getTime();
  if (end <= start) return 0;
  return Math.max(0, Math.min(1, (cur - start) / (end - start)));
}

function makeChip(iso: string, festivalName: string): FestiveChip {
  const p = parseIsoParts(iso);
  return {
    label: `${String(p.day).padStart(2, '0')} ${p.monthTitle}`,
    day: p.weekday,
    fullDate: formatFullWeekdayDate(iso),
    iso,
    festivalName,
  };
}

function buildStateFestiveRows(group: GroupCode, stateName: string): StateFestiveRow[] {
  const lower = stateName.toLowerCase();
  const isSarawak = lower.includes('sarawak');
  const isKelantanOrTerengganu = lower.includes('kelantan') || lower.includes('terengganu');

  if (group === 'A') {
    const cnyIsos = isKelantanOrTerengganu
      ? ['2027-02-08', '2027-02-09', '2027-02-10', '2027-02-11']
      : ['2027-02-09', '2027-02-10', '2027-02-11'];

    const korbanIsos = isKelantanOrTerengganu
      ? ['2027-05-16', '2027-05-19']
      : ['2027-05-16', '2027-05-18', '2027-05-19'];

    return [
      {
        id: 'cny',
        name: 'Tahun Baharu Cina',
        festivalDate: '06 & 07 Feb',
        chips: cnyIsos.map((iso) => makeChip(iso, 'Tahun Baharu Cina')),
      },
      {
        id: 'raya-puasa',
        name: 'Hari Raya Puasa',
        festivalDate: '10 & 11 Mac',
        chips: [makeChip('2027-03-14', 'Hari Raya Puasa')],
      },
      {
        id: 'raya-korban',
        name: 'Hari Raya Korban',
        festivalDate: isKelantanOrTerengganu ? '17 & 18 Mei' : '17 Mei',
        chips: korbanIsos.map((iso) => makeChip(iso, 'Hari Raya Korban')),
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
        chips: [makeChip('2027-10-27', 'Hari Deepavali')],
      },
    ];
  }

  return [
    {
      id: 'cny',
      name: 'Tahun Baharu Cina',
      festivalDate: '06 & 07 Feb',
      chips: ['2027-02-05', '2027-02-09', '2027-02-10', '2027-02-11', '2027-02-12'].map((iso) =>
        makeChip(iso, 'Tahun Baharu Cina')
      ),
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
      chips: ['2027-05-18', '2027-05-19'].map((iso) => makeChip(iso, 'Hari Raya Korban')),
    },
    {
      id: 'wesak',
      name: 'Hari Wesak',
      festivalDate: '20 Mei',
      chips: [makeChip('2027-05-21', 'Hari Wesak')],
    },
    {
      id: 'deepavali',
      name: 'Hari Deepavali',
      festivalDate: isSarawak ? '28 Okt (Khas Sarawak)' : '28 Okt',
      chips: isSarawak
        ? [makeChip('2027-10-28', 'Hari Deepavali')]
        : ['2027-10-27', '2027-10-29'].map((iso) => makeChip(iso, 'Hari Deepavali')),
    },
  ];
}

function buildBreakFestiveNotes(stateName: string): BreakFestiveNote[] {
  const lower = stateName.toLowerCase();
  const isSarawak = lower.includes('sarawak');
  const isSabahOrLabuan = lower.includes('sabah') || lower.includes('labuan');

  const notes: BreakFestiveNote[] = [
    {
      id: 'brk-raya',
      name: 'Hari Raya Puasa',
      date: '10 & 11 Mac',
      term: 'Cuti Penggal 1',
      iso: '2027-03-10',
    },
  ];

  if (isSabahOrLabuan) {
    notes.push({
      id: 'brk-kaamatan',
      name: 'Pesta Kaamatan',
      date: '30 & 31 Mei',
      term: 'Cuti Pertengahan Tahun',
      iso: '2027-05-30',
    });
  }
  if (isSarawak) {
    notes.push({
      id: 'brk-gawai',
      name: 'Hari Gawai Dayak',
      date: '01 & 02 Jun',
      term: 'Cuti Pertengahan Tahun',
      iso: '2027-06-01',
    });
  }

  notes.push({
    id: 'brk-krismas',
    name: 'Hari Krismas',
    date: '25 Dis',
    term: 'Cuti Akhir Tahun',
    iso: '2027-12-25',
  });

  return notes;
}

/* ==========================================================================
   1. INTERACTIVE ACADEMIC SHEET (FAIL 01)
   ========================================================================== */

interface AcademicInteractiveSheetProps {
  blocks: OfficialAcademicBlock[];
  stateName: string;
  group: GroupCode;
  year: number;
  onJumpToMonth: (iso: string) => void;
  onClose: () => void;
}

const AcademicInteractiveSheet: React.FC<AcademicInteractiveSheetProps> = ({
  blocks,
  stateName,
  group,
  year,
  onJumpToMonth,
  onClose,
}) => {
  const [tab, setTab] = useState<AcademicSheetTab>('all');
  const [expandedId, setExpandedId] = useState<string | null>(blocks[0]?.id ?? null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const visibleBlocks = useMemo(() => {
    if (tab === 'p1') return blocks.filter((b) => b.penggal === 1);
    if (tab === 'p2') return blocks.filter((b) => b.penggal === 2);
    if (tab === 'break') return blocks.filter((b) => b.kind === 'break');
    return blocks;
  }, [blocks, tab]);

  const sections = useMemo(() => {
    const p1 = visibleBlocks.filter((b) => b.penggal === 1);
    const p2 = visibleBlocks.filter((b) => b.penggal === 2);
    const out: Array<{ label: string; rows: OfficialAcademicBlock[] }> = [];
    if (p1.length > 0) out.push({ label: 'Penggal 1', rows: p1 });
    if (p2.length > 0) out.push({ label: 'Penggal 2', rows: p2 });
    return out;
  }, [visibleBlocks]);

  const handleTimelineSelect = (blk: OfficialAcademicBlock) => {
    if (tab === 'p1' && blk.penggal !== 1) setTab('all');
    if (tab === 'p2' && blk.penggal !== 2) setTab('all');
    if (tab === 'break' && blk.kind !== 'break') setTab('all');
    setExpandedId(blk.id);
  };

  const handleCopySchedule = useCallback(() => {
    const lines = [
      `Kalendar Akademik ${year} (${stateName}, Kumpulan ${group})`,
      ...blocks.map(
        (b) => `Penggal ${b.penggal} - ${b.title}: ${b.dateRange} (${b.daysLabel} / ${b.weeksLabel})`
      ),
    ];
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
    }
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 1800);
  }, [blocks, group, stateName, year]);

  const TABS: Array<{ id: AcademicSheetTab; label: string }> = [
    { id: 'all', label: 'Semua' },
    { id: 'p1', label: 'Penggal 1' },
    { id: 'p2', label: 'Penggal 2' },
    { id: 'break', label: 'Cuti' },
  ];

  return (
    <>
      <div className="relative z-10 px-4 sm:px-5 pt-3 pb-3 border-b border-black/[0.06] dark:border-white/[0.08] space-y-3 shrink-0">
        <div className="grid grid-cols-4 p-1 rounded-full bg-black/[0.05] dark:bg-white/[0.07] border border-black/[0.04] dark:border-white/[0.08]">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`py-1.5 rounded-full text-[11px] font-semibold transition-all duration-200 cursor-pointer ${
                tab === item.id
                  ? 'bg-white dark:bg-[#273042] text-[#1D1D1F] dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.1)]'
                  : 'text-[#6E6E73] dark:text-[#9CA3AF] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="relative h-3.5 w-full rounded-full bg-black/[0.05] dark:bg-white/[0.06] p-[2px] overflow-hidden">
            {blocks.map((blk) => {
              const leftPct = getDayOfYearFraction(blk.startIso) * 100;
              const rightPct = getDayOfYearFraction(blk.endIso) * 100;
              const widthPct = Math.max(2.4, rightPct - leftPct);
              const isSelected = expandedId === blk.id;
              const isBreak = blk.kind === 'break';

              return (
                <button
                  key={blk.id}
                  type="button"
                  title={`${blk.title} (${blk.dateRange})`}
                  aria-label={`${blk.title} ${blk.dateRange}`}
                  onClick={() => handleTimelineSelect(blk)}
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  className={`absolute top-[2px] bottom-[2px] rounded-full transition-all duration-200 cursor-pointer ${
                    isBreak
                      ? isSelected
                        ? 'bg-[#3D8B68] ring-2 ring-[#3D8B68]/40 z-20 scale-y-110'
                        : 'bg-[#64A689]/80 hover:bg-[#3D8B68] z-10'
                      : isSelected
                        ? 'bg-[#365794] ring-2 ring-[#4E6799]/40 z-20 scale-y-110'
                        : 'bg-[#6F8AC0]/75 hover:bg-[#365794]'
                  }`}
                />
              );
            })}
          </div>

          <div className="grid grid-cols-12 text-center text-[9px] font-semibold text-[#86868B] dark:text-[#8E95A5] select-none">
            {MONTH_INITIAL_MY.map((m, idx) => (
              <span key={`${m}-${idx}`}>{m}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 overflow-y-auto overscroll-contain px-4 sm:px-5 py-3.5 space-y-4">
        {sections.map((section) => (
          <div key={section.label} className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/85 dark:bg-white/[0.08] border border-black/[0.07] dark:border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-none text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                {section.label}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-black/[0.1] to-transparent dark:from-white/[0.14] dark:to-transparent" />
            </div>

            <div className="rounded-[22px] bg-white/75 dark:bg-white/[0.045] backdrop-blur-md border border-white/85 dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_10px_28px_-14px_rgba(15,23,42,0.16)] overflow-hidden">
              <div className="grid grid-cols-[1.2fr_1fr_auto] gap-2 px-3.5 py-2 bg-black/[0.025] dark:bg-white/[0.04] border-b border-black/[0.06] dark:border-white/[0.08] text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9CA3AF]">
                <span>Sesi / Cuti</span>
                <span>Tarikh</span>
                <span className="text-right">Tempoh</span>
              </div>

              <div className="divide-y divide-black/[0.055] dark:divide-white/[0.07]">
                {section.rows.map((row) => {
                  const isBreak = row.kind === 'break';
                  const isOpen = expandedId === row.id;

                  return (
                    <div
                      key={row.id}
                      className={`transition-colors duration-200 ${
                        isBreak
                          ? isOpen
                            ? 'bg-[#E5F4EC]/90 dark:bg-[#19352C]/85'
                            : 'bg-[#EEF8F2]/75 dark:bg-[#162C25]/60'
                          : isOpen
                            ? 'bg-[#F4F7FC]/90 dark:bg-white/[0.065]'
                            : 'bg-transparent'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : row.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left grid grid-cols-[1.2fr_1fr_auto] items-center gap-2 px-3.5 py-2.5 hover:bg-white/60 dark:hover:bg-white/[0.04] transition cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <ChevronDown
                            className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                              isBreak
                                ? 'text-[#2D6A4F] dark:text-[#6EE7B7]'
                                : 'text-[#4E6799] dark:text-[#93C5FD]'
                            } ${isOpen ? 'rotate-180' : '-rotate-90 opacity-65'}`}
                          />
                          <span
                            className={`text-[12px] font-semibold truncate ${
                              isBreak
                                ? 'text-[#1F513A] dark:text-[#A7F3D0]'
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
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold terra-tabular whitespace-nowrap border ${
                            isBreak
                              ? 'bg-white/85 text-[#1F513A] border-[#5B7C6A]/20 dark:bg-[#23453A]/85 dark:text-[#BBF7D0] dark:border-white/[0.12]'
                              : 'bg-white/85 text-[#424245] border-black/[0.06] dark:bg-white/[0.08] dark:text-[#E5E7EB] dark:border-white/[0.1]'
                          }`}
                        >
                          <span>{row.daysLabel}</span>
                          <span className="opacity-45">/</span>
                          <span>{row.weeksLabel}</span>
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-3.5 pb-3 pt-1 space-y-2.5">
                          {row.slices && row.slices.length > 0 ? (
                            <div className="rounded-[15px] bg-white/85 dark:bg-[#121620]/70 border border-black/[0.06] dark:border-white/[0.09] overflow-hidden divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                              {row.slices.map((sl) => (
                                <div
                                  key={sl.range}
                                  className="grid grid-cols-[0.85fr_1.15fr_auto] items-center gap-2 px-3 py-1.5 text-[11px]"
                                >
                                  <span className="font-semibold text-[#1D1D1F] dark:text-[#E5E7EB] truncate">
                                    {sl.label}
                                  </span>
                                  <span className="terra-tabular text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                                    {sl.range}
                                  </span>
                                  <span className="font-semibold terra-tabular text-[#2E4674] dark:text-[#93C5FD] whitespace-nowrap">
                                    {sl.days} hari
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="rounded-[14px] bg-white/80 dark:bg-[#12221D]/70 border border-[#5B7C6A]/20 dark:border-white/[0.09] px-3 py-2 text-[11px] font-medium text-[#245940] dark:text-[#A7F3D0]">
                              Tempoh cuti penuh dari {formatFullDate(row.startIso)} hingga{' '}
                              {formatFullDate(row.endIso)}
                            </div>
                          )}

                          <div className="flex items-center justify-end">
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onJumpToMonth(row.startIso);
                              }}
                              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold active:scale-95 transition cursor-pointer ${
                                isBreak
                                  ? 'bg-[#21513B] text-white dark:bg-[#34D399] dark:text-[#0F241D]'
                                  : 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]'
                              }`}
                            >
                              <span>Buka di Kalendar</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 px-4 sm:px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.08] bg-white/55 dark:bg-white/[0.03] flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={handleCopySchedule}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 dark:bg-white/[0.08] border border-black/[0.07] dark:border-white/[0.12] text-[11.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-white dark:hover:bg-white/[0.14] active:scale-95 transition cursor-pointer"
        >
          {copiedSummary ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Disalin</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 opacity-75" />
              <span>Salin Jadual</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] text-[12px] font-semibold active:scale-95 transition cursor-pointer shrink-0"
        >
          Selesai
        </button>
      </div>
    </>
  );
};

/* ==========================================================================
   2. INTERACTIVE FESTIVE SHEET (FAIL 02)
   ========================================================================== */

interface FestiveInteractiveSheetProps {
  rows: StateFestiveRow[];
  breakNotes: BreakFestiveNote[];
  onSelectDate: (iso: string) => void;
  onClose: () => void;
}

const FestiveInteractiveSheet: React.FC<FestiveInteractiveSheetProps> = ({
  rows,
  breakNotes,
  onSelectDate,
  onClose,
}) => {
  const [tab, setTab] = useState<FestiveSheetTab>('additional');

  const defaultSelectedChip = useMemo(() => {
    for (const r of rows) {
      if (r.chips.length > 0) return r.chips[0];
    }
    return null;
  }, [rows]);

  const [selectedChip, setSelectedChip] = useState<FestiveChip | null>(defaultSelectedChip);
  const [copiedIso, setCopiedIso] = useState<string | null>(null);

  useEffect(() => {
    setSelectedChip(defaultSelectedChip);
  }, [defaultSelectedChip]);

  const handleCopyChip = (chip: FestiveChip) => {
    const text = `${chip.festivalName} (Cuti Tambahan KPM): ${chip.fullDate}`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedIso(chip.iso);
    window.setTimeout(() => setCopiedIso(null), 1600);
  };

  return (
    <>
      <div className="relative z-10 px-4 sm:px-5 pt-3 pb-3 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
        <div className="grid grid-cols-2 p-1 rounded-full bg-black/[0.05] dark:bg-white/[0.07] border border-black/[0.04] dark:border-white/[0.08]">
          {(
            [
              { id: 'additional', label: 'Tambahan KPM' },
              { id: 'inBreak', label: 'Dalam Cuti Penggal' },
            ] as Array<{ id: FestiveSheetTab; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`py-1.5 rounded-full text-[11.5px] font-semibold transition-all duration-200 cursor-pointer ${
                tab === item.id
                  ? 'bg-white dark:bg-[#203836] text-[#1D1D1F] dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.1)]'
                  : 'text-[#6E6E73] dark:text-[#9CA3AF] hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 overflow-y-auto overscroll-contain px-4 sm:px-5 py-3.5 space-y-3.5">
        {tab === 'additional' ? (
          <div className="rounded-[22px] bg-white/75 dark:bg-white/[0.045] backdrop-blur-md border border-white/85 dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_10px_28px_-14px_rgba(12,38,36,0.18)] overflow-hidden">
            <div className="grid grid-cols-[1fr_1.18fr] gap-3 px-3.5 py-2 bg-black/[0.025] dark:bg-white/[0.04] border-b border-black/[0.06] dark:border-white/[0.08] text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9CA3AF]">
              <span>Perayaan</span>
              <span>Pilih Tarikh</span>
            </div>

            <div className="divide-y divide-black/[0.055] dark:divide-white/[0.07]">
              {rows.map((row) => {
                const isRowActive =
                  selectedChip !== null &&
                  row.chips.some((c) => c.iso === selectedChip.iso);

                return (
                  <div
                    key={row.id}
                    className={`grid grid-cols-[1fr_1.18fr] items-start gap-3 px-3.5 py-3 transition-colors ${
                      isRowActive
                        ? 'bg-[#EBF7F5]/75 dark:bg-[#193230]/55'
                        : 'bg-transparent'
                    }`}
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
                          {row.chips.map((chip) => {
                            const active = selectedChip?.iso === chip.iso;
                            return (
                              <button
                                key={chip.iso}
                                type="button"
                                onClick={() => setSelectedChip(chip)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold terra-tabular border active:scale-95 transition-all cursor-pointer ${
                                  active
                                    ? 'bg-[#0F766E] text-white border-[#0F766E] shadow-[0_6px_14px_-6px_rgba(15,118,110,0.65)] dark:bg-[#2DD4BF] dark:text-[#0B2321] dark:border-[#2DD4BF]'
                                    : 'bg-white/90 dark:bg-[#1C3634]/80 hover:bg-[#E7F6F4] dark:hover:bg-[#234643] border-[#0F766E]/15 dark:border-white/[0.12] text-[#1D1D1F] dark:text-[#F5F5F7]'
                                }`}
                              >
                                <span>{chip.label}</span>
                                <span
                                  className={`text-[9.5px] font-medium ${
                                    active
                                      ? 'opacity-85'
                                      : 'text-[#4D736F] dark:text-[#99F6E4]'
                                  }`}
                                >
                                  {chip.day}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] text-[11px] font-medium text-[#6E6E73] dark:text-[#9CA3AF]">
                          {row.emptyNote || '—'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="rounded-[22px] bg-white/75 dark:bg-white/[0.045] backdrop-blur-md border border-white/85 dark:border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_10px_28px_-14px_rgba(12,38,36,0.18)] overflow-hidden">
            <div className="grid grid-cols-[1.2fr_auto] gap-2 px-3.5 py-2 bg-black/[0.025] dark:bg-white/[0.04] border-b border-black/[0.06] dark:border-white/[0.08] text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9CA3AF]">
              <span>Perayaan</span>
              <span className="text-right">Tarikh</span>
            </div>

            <div className="divide-y divide-black/[0.055] dark:divide-white/[0.07]">
              {breakNotes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectDate(note.iso);
                  }}
                  className="w-full text-left grid grid-cols-[1.2fr_auto] items-center gap-2 px-3.5 py-3 hover:bg-white/70 dark:hover:bg-white/[0.05] transition cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                      {note.name}
                    </p>
                    <p className="text-[11px] text-[#6E6E73] dark:text-[#9CA3AF] truncate">
                      {note.term}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] text-[11px] font-semibold terra-tabular text-[#424245] dark:text-[#E5E7EB]">
                      {note.date}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#86868B]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 px-4 sm:px-5 py-3 border-t border-black/[0.06] dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.03] shrink-0">
        {tab === 'additional' && selectedChip ? (
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#0F766E] dark:text-[#5EEAD4] truncate">
                {selectedChip.festivalName}
              </p>
              <p className="text-[12px] font-semibold terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                {selectedChip.fullDate}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleCopyChip(selectedChip)}
                aria-label="Salin tarikh"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 dark:bg-white/[0.09] border border-black/[0.07] dark:border-white/[0.12] text-[#1D1D1F] dark:text-[#F5F5F7] active:scale-95 transition cursor-pointer"
              >
                {copiedIso === selectedChip.iso ? (
                  <Check className="w-3.5 h-3.5 text-[#10B981]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectDate(selectedChip.iso);
                }}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] text-[11.5px] font-semibold active:scale-95 transition cursor-pointer"
              >
                <span>Kalendar</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#9CA3AF] truncate">
              Tekan baris untuk buka di kalendar
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] text-[12px] font-semibold active:scale-95 transition cursor-pointer shrink-0"
            >
              Selesai
            </button>
          </div>
        )}
      </div>
    </>
  );
};

/* ==========================================================================
   3. DUA FAIL GELAP + MODAL PORTAL TENGAH SKRIN (ANIMASI TARIK KELUAR)
   ========================================================================== */

interface TakwimFolderShelfProps {
  detectedGroup: GroupCode;
  stateName: string;
  year: number;
  onSelectDate: (iso: string) => void;
  onJumpToMonth: (iso: string) => void;
}

const TakwimFolderShelf: React.FC<TakwimFolderShelfProps> = ({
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

  const academicBlocks = useMemo(
    () => OFFICIAL_ACADEMIC_BLOCKS[detectedGroup],
    [detectedGroup]
  );

  const festiveRows = useMemo(
    () => buildStateFestiveRows(detectedGroup, stateName),
    [detectedGroup, stateName]
  );

  const breakFestiveNotes = useMemo(
    () => buildBreakFestiveNotes(stateName),
    [stateName]
  );

  const closeModal = useCallback(() => setActiveFolder(null), []);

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
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 -top-2.5 h-6 rounded-t-[22px] bg-white/55 dark:bg-[#242937]/65 backdrop-blur-md border border-b-0 border-white/60 dark:border-white/[0.12]"
              />

              <article
                style={{
                  backdropFilter: 'blur(26px) saturate(165%)',
                  WebkitBackdropFilter: 'blur(26px) saturate(165%)',
                }}
                className="relative flex flex-col max-h-[86dvh] rounded-[30px] bg-white/90 dark:bg-[#151922]/90 border border-white/75 dark:border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_32px_70px_-18px_rgba(0,0,0,0.48)] overflow-hidden"
              >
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

                {renderedFolder === 'academic' ? (
                  <AcademicInteractiveSheet
                    blocks={academicBlocks}
                    stateName={stateName}
                    group={detectedGroup}
                    year={year}
                    onJumpToMonth={onJumpToMonth}
                    onClose={closeModal}
                  />
                ) : (
                  <FestiveInteractiveSheet
                    rows={festiveRows}
                    breakNotes={breakFestiveNotes}
                    onSelectDate={onSelectDate}
                    onClose={closeModal}
                  />
                )}
              </article>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section aria-label="Fail Rasmi Takwim">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-1">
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

            <div className="pointer-events-none absolute inset-x-2.5 top-[4px] bottom-[28px] z-10 rounded-t-[14px] rounded-b-[10px] bg-white dark:bg-[#191E29] border border-black/[0.07] dark:border-white/[0.12] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.28)] px-3.5 pt-3.5 transition-all duration-300 ease-out group-hover:-translate-y-2.5 group-hover:shadow-[0_12px_22px_-10px_rgba(0,0,0,0.36)]">
              <div className="space-y-2">
                <div className="h-[3px] w-10 rounded-full bg-[#4E6799]/75 dark:bg-[#60A5FA]/70" />
                <div className="h-[2.5px] w-full rounded-full bg-black/[0.06] dark:bg-white/[0.09]" />
                <div className="h-[2.5px] w-[72%] rounded-full bg-black/[0.045] dark:bg-white/[0.06]" />
              </div>
            </div>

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

            <div className="pointer-events-none absolute inset-x-2.5 top-[4px] bottom-[28px] z-10 rounded-t-[14px] rounded-b-[10px] bg-white dark:bg-[#162322] border border-black/[0.07] dark:border-white/[0.12] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.28)] px-3.5 pt-3.5 transition-all duration-300 ease-out group-hover:-translate-y-2.5 group-hover:shadow-[0_12px_22px_-10px_rgba(0,0,0,0.36)]">
              <div className="space-y-2">
                <div className="h-[3px] w-10 rounded-full bg-[#0D9488]/75 dark:bg-[#34D399]/70" />
                <div className="h-[2.5px] w-full rounded-full bg-black/[0.06] dark:bg-white/[0.09]" />
                <div className="h-[2.5px] w-[72%] rounded-full bg-black/[0.045] dark:bg-white/[0.06]" />
              </div>
            </div>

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

/* ==========================================================================
   4. SENARAI TAKWIM BERSEPADU (PENAPIS + CARIAN PANTAS + STATUS AKTIF)
   ========================================================================== */

const KIND_STYLE: Record<
  UnifiedTakwimItem['kind'],
  { label: string; headerBg: string; pillBg: string }
> = {
  school: {
    label: 'Sekolah',
    headerBg: 'bg-[#2C3E66]',
    pillBg: 'bg-[#2C3E66]/10 text-[#2C3E66] dark:bg-[#60A5FA]/18 dark:text-[#BFDBFE]',
  },
  break: {
    label: 'Cuti Penggal',
    headerBg: 'bg-[#3D6F57]',
    pillBg: 'bg-[#3D6F57]/12 text-[#245940] dark:bg-[#34D399]/18 dark:text-[#A7F3D0]',
  },
  additional: {
    label: 'Tambahan KPM',
    headerBg: 'bg-[#0F766E]',
    pillBg: 'bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#2DD4BF]/18 dark:text-[#99F6E4]',
  },
};

interface TakwimTimelineSectionProps {
  items: UnifiedTakwimItem[];
  onSelectDate: (iso: string) => void;
  onJumpToMonth: (iso: string) => void;
}

const TakwimTimelineSection: React.FC<TakwimTimelineSectionProps> = ({
  items,
  onSelectDate,
  onJumpToMonth,
}) => {
  const [activeFilter, setActiveFilter] = useState<TakwimFilterTab>('all');
  const [query, setQuery] = useState('');

  const todayIso = useMemo(() => getTodayIso(), []);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeFilter !== 'all' && item.kind !== activeFilter) return false;
      if (!q) return true;
      const p = parseIsoParts(item.startDate);
      const searchable = `${item.title} ${p.monthTitle} ${formatFullDate(item.startDate)}`.toLowerCase();
      return searchable.includes(q);
    });
  }, [items, activeFilter, query]);

  const FILTER_TABS: Array<{ id: TakwimFilterTab; label: string }> = [
    { id: 'all', label: 'Semua' },
    { id: 'school', label: 'Sekolah' },
    { id: 'break', label: 'Cuti' },
    { id: 'additional', label: 'Tambahan KPM' },
  ];

  return (
    <section className="space-y-3" aria-label="Senarai Takwim">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-0.5">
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

        <label className="relative flex items-center sm:w-[196px]">
          <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari penggal atau cuti..."
            className="w-full pl-8 pr-7 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.06] border border-black/[0.07] dark:border-white/[0.1] text-[11.5px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none focus:border-[#4E6799] dark:focus:border-[#60A5FA] transition"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Padam carian"
              className="absolute right-2.5 text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </label>
      </div>

      {filteredItems.length === 0 ? (
        <div className="takwim-agenda-group rounded-[24px] px-5 py-9 text-center space-y-1.5">
          <p className="text-[13.5px] font-semibold text-[#6E6E73] dark:text-[#9BA1AE]">
            Tiada rekod sepadan.
          </p>
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveFilter('all');
              }}
              className="text-[11.5px] font-semibold text-[#2E4674] dark:text-[#93C5FD] cursor-pointer"
            >
              Reset penapis
            </button>
          )}
        </div>
      ) : (
        <div className="takwim-agenda-group rounded-[26px] overflow-hidden divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80">
          {filteredItems.map((item) => {
            const p = parseIsoParts(item.startDate);
            const style = KIND_STYLE[item.kind];
            const endCompare = item.endDate || item.startDate;
            const isOngoing = todayIso >= item.startDate && todayIso <= endCompare;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.kind === 'additional'
                    ? onSelectDate(item.startDate)
                    : onJumpToMonth(item.startDate)
                }
                className={`w-full text-left flex items-center gap-3.5 px-3.5 py-3 hover:bg-[#F5F5F7]/85 dark:hover:bg-[#272A32]/70 active:scale-[0.995] transition cursor-pointer ${
                  isOngoing ? 'bg-[#EEF4FC]/60 dark:bg-[#1E2A3D]/45' : ''
                }`}
              >
                <div className="takwim-apple-date-tile w-[56px] shrink-0 rounded-[15px] overflow-hidden text-center select-none">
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
                  <div className="flex items-center gap-2 min-w-0">
                    <p className="takwim-sf-display text-[14.5px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                      {item.title}
                    </p>
                    {isOngoing && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#2C3E66] text-white dark:bg-[#60A5FA] dark:text-[#0F172A] text-[9.5px] font-bold shrink-0">
                        Aktif
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold leading-tight shrink-0 ${style.pillBg}`}
                    >
                      {style.label}
                    </span>

                    <span className="text-[11.5px] font-medium terra-tabular text-[#6E6E73] dark:text-[#9BA1AE]">
                      {item.endDate
                        ? `hingga ${formatShortDayMonth(item.endDate)}`
                        : formatFullDate(item.startDate)}
                    </span>

                    {item.days !== undefined && item.weeks !== undefined && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/[0.045] dark:bg-white/[0.07] text-[10px] font-semibold terra-tabular text-[#424245] dark:text-[#D1D5DB]">
                        <span>{item.days}h</span>
                        <span className="opacity-45">/</span>
                        <span>{item.weeks}m</span>
                      </span>
                    )}
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 shrink-0 text-[#C7C7CC] dark:text-[#4B5160]" />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};

/* ==========================================================================
   5. KOMPONEN UTAMA TAB TAKWIM
   ========================================================================== */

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

  return (
    <div className="space-y-4 sm:space-y-5">
      <header className="flex items-start justify-between gap-2 px-1">
        <div className="min-w-0">
          <h2 className="takwim-sf-display text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight">
            Takwim {kpm.year}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[11px] font-semibold text-[#1D1D1F] dark:text-[#E5E7EB]">
              {stateName}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#2C3E66]/10 dark:bg-[#60A5FA]/15 text-[11px] font-semibold text-[#2C3E66] dark:text-[#BFDBFE]">
              Kumpulan {detectedGroup}
            </span>
          </div>
        </div>

        <div className="takwim-cal-slide-bubble inline-flex items-center p-1 rounded-full shrink-0 mt-0.5">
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
      </header>

      {customInstitution ? (
        <div className="takwim-agenda-group rounded-[28px] px-6 py-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#2C3E66]/10 dark:bg-[#60A5FA]/18 text-[#2C3E66] dark:text-[#BFDBFE] inline-flex items-center justify-center mx-auto">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="takwim-sf-display text-[17px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Mod Institusi Tersuai
            </h3>
            <p className="text-[12px] text-[#6E6E73] dark:text-[#9BA1AE] max-w-[260px] mx-auto">
              Tambah jadual semester, cuti khas atau acara institusi anda sendiri.
            </p>
          </div>
          <button
            type="button"
            onClick={onAddEvent}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] text-[12.5px] font-bold shadow-[0_10px_22px_-8px_rgba(0,0,0,0.35)] active:scale-95 transition cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Tambah Acara</span>
          </button>
        </div>
      ) : (
        <>
          <TakwimFolderShelf
            detectedGroup={detectedGroup}
            stateName={stateName}
            year={kpm.year}
            onSelectDate={onSelectDate}
            onJumpToMonth={onJumpToMonth}
          />

          <TakwimTimelineSection
            items={unifiedItems}
            onSelectDate={onSelectDate}
            onJumpToMonth={onJumpToMonth}
          />
        </>
      )}
    </div>
  );
};
