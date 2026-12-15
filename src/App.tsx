// @ts-nocheck
import { PwaStatusBanner } from './modules/pwa/PwaStatusBanner';
import React, { useState, useEffect, useMemo } from 'react';
import { TerraAmbientBackdrop, TerraDigitalClock } from './modules/terra-ui';
import { ALC_IDB_VERSION, runSafeSchemaMigration } from './modules/malaysia-state/dbConfig';
import { MalaysiaStateProvider, useMalaysiaState } from './modules/malaysia-state/StateContext';
import { StateSelector, FirstTimeStateModal } from './modules/malaysia-state/StateSelector';
import { TransferModalHost, openTransferModal } from './modules/calendar-transfer/TransferModal';
import { TravelPlannerPanel } from './modules/life-travel';
import { CurrentMonthAutoFeed } from './components/CurrentMonthAutoFeed';
import { MobileTakwimHeader } from './components/MobileTakwimHeader';
import { readFullBackupPayload, restoreFullBackupPayload } from './modules/calendar-transfer/backupRestore';
import { buildIcsCalendarContent, extractPersonalItemsFromAppState } from './modules/calendar-transfer/icsGenerator';
import {
  KPM_ACADEMIC_2027,
  PAYDAYS_2027,
  getNextPayday,
  OFFICIAL_HOLIDAYS,
  formatDateISO,
  formatDisplayDate,
  daysBetween,
  getDayOfWeek,
  isDateInRange,
  calculateRemainingSchoolDays,
  evaluateDateStatus,
  findLongWeekendOpportunities,
  calculateDateRangeStats,
} from './modules/malaysia-calendar';
import {
  LayoutDashboard,
  Calendar as CalendarIcon,
  GraduationCap,
  Flag,
  Plane,
  Palmtree,
  Bell,
  BarChart3,
  Settings,
  Search,
  Sun,
  Moon,
  Plus,
  Banknote,
  ChevronLeft,
  ChevronRight,
  Clock,
  ChevronDown,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Edit3,
  Download,
  Upload,
  FileText,
  Check,
  X,
  Sparkles,
  Compass,
  Calculator,
  ShieldCheck,
  Wallet,
  RefreshCw,
  Menu,
  ExternalLink,
  CalendarDays,
  Filter,
  ArrowRight,
  BellRing,
  History,
  Database,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

// ============================================================================
// 1. CONSTANTS & OFFICIAL MALAYSIA DATA (KPM 2027, SPANM 2027, 2027)
// ============================================================================

const MALAYSIA_STATES = [
  { id: 'JHR', name: 'Johor', group: 'B', weekend: [0, 6] }, // KPM 2027 Lampiran B
  { id: 'KDH', name: 'Kedah', group: 'A', weekend: [5, 6] },
  { id: 'KTN', name: 'Kelantan', group: 'A', weekend: [5, 6] },
  { id: 'MLK', name: 'Melaka', group: 'B', weekend: [0, 6] },
  { id: 'NSN', name: 'Negeri Sembilan', group: 'B', weekend: [0, 6] },
  { id: 'PHG', name: 'Pahang', group: 'B', weekend: [0, 6] },
  { id: 'PRK', name: 'Perak', group: 'B', weekend: [0, 6] },
  { id: 'PLS', name: 'Perlis', group: 'B', weekend: [0, 6] },
  { id: 'PNG', name: 'Pulau Pinang', group: 'B', weekend: [0, 6] },
  { id: 'SBH', name: 'Sabah', group: 'B', weekend: [0, 6] },
  { id: 'SWK', name: 'Sarawak', group: 'B', weekend: [0, 6] },
  { id: 'SGR', name: 'Selangor', group: 'B', weekend: [0, 6] },
  { id: 'TRG', name: 'Terengganu', group: 'A', weekend: [5, 6] },
  { id: 'KUL', name: 'WP Kuala Lumpur', group: 'B', weekend: [0, 6] },
  { id: 'LBN', name: 'WP Labuan', group: 'B', weekend: [0, 6] },
  { id: 'PJY', name: 'WP Putrajaya', group: 'B', weekend: [0, 6] },
];

const CATEGORIES = {
  'Academic': { color: '#B65148', bg: 'bg-[#ECEEF2] text-[#B65148] dark:bg-[#272A32] dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'School Events': { color: '#4F46E5', bg: 'bg-[#ECEEF2] text-[#B65148] dark:bg-[#B65148]/40 dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'Examination': { color: '#DC2626', bg: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300', dot: 'bg-red-600' },
  'Public Holiday': { color: '#E11D48', bg: 'bg-[#F4DFDC] text-[#9B3E36] dark:bg-rose-900/40 dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'State Holiday': { color: '#D97706', bg: 'bg-[#F3E4D5] text-[#9F5E32] dark:bg-[#CB8654]/14 dark:text-[#DF9B80]', dot: 'bg-[#CB8654]' },
  'School Holiday': { color: '#059669', bg: 'bg-[#E6ECDC] text-[#5D6B47] dark:bg-emerald-900/40 dark:text-[#9BAA7D]', dot: 'bg-[#7E8E64]' },
  'KPM Additional Holiday': { color: '#0D9488', bg: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300', dot: 'bg-teal-600' },
  'Payday': { color: '#16A34A', bg: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300', dot: 'bg-green-600' },
  'Meeting': { color: '#CB8654', bg: 'bg-[#F0E1D4] text-[#9F5D34] dark:bg-[#CB8654]/15 dark:text-[#DF9B80]', dot: 'bg-[#CB8654]' },
  'Personal': { color: '#475569', bg: 'bg-[#ECEEF2] text-[#374151] dark:bg-[#272A32] dark:text-[#D1D5DB]', dot: 'bg-[#F2F3F6]' },
  'Flight': { color: '#0284C7', bg: 'bg-[#ECEEF2] text-[#8F5531] dark:bg-sky-900/40 dark:text-sky-300', dot: 'bg-sky-600' },
  'Vacation': { color: '#9333EA', bg: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/40 dark:text-fuchsia-300', dot: 'bg-fuchsia-600' },
  'Others': { color: '#64748B', bg: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300', dot: 'bg-gray-500' },
};

// Official KPM 2027 Academic Calendar (Lampiran A & B)

// Official SPANM Bil. 5/2026 Government Paydays 2027

// Comprehensive Malaysia Holidays 2026 & 2027 (with strict verification status)

// Initial Seed Data (Clearly editable user entries)
const INITIAL_EVENTS = [
  {
    id: 'evt-1',
    title: 'Mesyuarat Kurikulum & Takwim Penggal 1',
    category: 'Meeting',
    startDate: '2027-01-04',
    endDate: '2027-01-04',
    startTime: '09:00',
    endTime: '11:30',
    location: 'Bilik Mesyuarat Utama',
    notes: 'Penyelarasan jadual waktu dan sasaran akademik 2027.',
    recurrence: 'None',
    reminder: '1 day before',
  },
  {
    id: 'evt-2',
    title: 'Peperiksaan Pertengahan Tahun (UASA)',
    category: 'Examination',
    startDate: '2027-05-10',
    endDate: '2027-05-14',
    startTime: '08:00',
    endTime: '13:00',
    location: 'Dewan Peperiksaan',
    notes: 'Sila pastikan semua kertas soalan disahkan 1 minggu sebelum tarikh.',
    recurrence: 'None',
    reminder: '7 days before',
  }
];

const INITIAL_FLIGHTS = [
  {
    id: 'flt-1',
    airline: 'Malaysia Airlines',
    flightNumber: 'MH 2610',
    pnr: 'MY7X9K',
    depAirport: 'KUL',
    arrAirport: 'BKI',
    depDate: '2027-05-23',
    depTime: '08:30',
    arrDate: '2027-05-23',
    arrTime: '11:10',
    terminal: 'Terminal 1 (KLIA)',
    seat: '14A',
    baggage: '30kg Checked + 7kg Cabin',
    price: 480,
    status: 'Confirmed',
    notes: 'Penerbangan sempena Cuti Pertengahan Tahun 2027.',
    checklist: { checkin: false, ticket: true, passport: true, baggage: false }
  }
];

const INITIAL_VACATIONS = [
  {
    id: 'vac-1',
    name: 'Percutian Keluarga Kota Kinabalu & Kundasang',
    destination: 'Sabah, Malaysia',
    startDate: '2027-05-23',
    endDate: '2027-05-27',
    accommodation: 'Sutera Harbour Resort & Kundasang Pine Resort',
    transport: 'Penerbangan MH 2610 + Kereta Sewa',
    budget: 4500,
    notes: 'Selaras dengan Cuti Pertengahan Tahun KPM 2027.',
    itinerary: [
      { id: 'it-1', day: 1, title: 'Tiba di BKI & Daftar Masuk Hotel', time: '12:00' },
      { id: 'it-2', day: 2, title: 'Desa Dairy Farm & Pekan Kundasang', time: '08:30' },
      { id: 'it-3', day: 3, title: 'Island Hopping Pulau Manukan & Sapi', time: '09:00' },
    ],
    travelChecklist: [
      { id: 'tc-1', text: 'Tempahan tiket penerbangan', done: true },
      { id: 'tc-2', text: 'Pengesahan hotel & kereta sewa', done: true },
      { id: 'tc-3', text: 'Insurans perjalanan', done: false },
    ],
    packingChecklist: [
      { id: 'pc-1', text: 'MyKad / Sijil Lahir anak', done: true },
      { id: 'pc-2', text: 'Jaket sejuk untuk Kundasang', done: false },
      { id: 'pc-3', text: 'Pakaian mandi & sunblock', done: false },
    ],
    expenses: [
      { id: 'ex-1', category: 'Flight', title: 'Tiket MH 2610 (Pergi Balik)', amount: 1440 },
      { id: 'ex-2', category: 'Hotel', title: 'Penginapan 4 Malam', amount: 1650 },
      { id: 'ex-3', category: 'Transport', title: 'Sewa MPV 5 Hari', amount: 600 },
    ]
  }
];

const INITIAL_REMINDERS = [
  {
    id: 'rem-1',
    title: 'Semak Cuti Tambahan KPM Tahun Baharu Cina 2027',
    date: '2027-01-20',
    time: '09:00',
    category: 'KPM Additional Holiday',
    priority: 'High',
    read: false,
    snoozedUntil: null,
  },
  {
    id: 'rem-2',
    title: 'Check-in Online Penerbangan MH 2610 (24 jam sebelum)',
    date: '2027-05-22',
    time: '08:30',
    category: 'Flight',
    priority: 'High',
    read: false,
    snoozedUntil: null,
  }
];

// ============================================================================
// 2. UTILITY & DATE HELPERS
// ============================================================================

const MONTH_NAMES = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
const DAY_SHORT = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];

const TAKWIM_CATEGORY_META: Record<string, { label: string; headerBg: string; pillBg: string }> = {
  'Public Holiday': {
    label: 'Cuti Umum',
    headerBg: 'bg-[#B65148]',
    pillBg: 'bg-[#B65148]/12 text-[#9B3E36] dark:bg-[#B65148]/25 dark:text-[#F4B8B0]',
  },
  'State Holiday': {
    label: 'Cuti Negeri',
    headerBg: 'bg-[#CB8654]',
    pillBg: 'bg-[#CB8654]/14 text-[#9F5E32] dark:bg-[#CB8654]/25 dark:text-[#F2C79B]',
  },
  'School Holiday': {
    label: 'Cuti Sekolah',
    headerBg: 'bg-[#5B7C6A]',
    pillBg: 'bg-[#5B7C6A]/14 text-[#3D6147] dark:bg-[#5B7C6A]/28 dark:text-[#A9CEB1]',
  },
  'KPM Additional Holiday': {
    label: 'Cuti KPM',
    headerBg: 'bg-[#0D9488]',
    pillBg: 'bg-[#0D9488]/14 text-[#0F766E] dark:bg-[#0D9488]/25 dark:text-[#99F6E4]',
  },
  'Payday': {
    label: 'Gaji',
    headerBg: 'bg-[#16A34A]',
    pillBg: 'bg-[#16A34A]/14 text-[#15803D] dark:bg-[#16A34A]/25 dark:text-[#86EFAC]',
  },
  'Flight': {
    label: 'Penerbangan',
    headerBg: 'bg-[#0284C7]',
    pillBg: 'bg-[#0284C7]/14 text-[#0369A1] dark:bg-[#0284C7]/25 dark:text-[#7DD3FC]',
  },
  'Vacation': {
    label: 'Percutian',
    headerBg: 'bg-[#9333EA]',
    pillBg: 'bg-[#9333EA]/14 text-[#7E22CE] dark:bg-[#9333EA]/25 dark:text-[#D8B4FE]',
  },
  'Examination': {
    label: 'Peperiksaan',
    headerBg: 'bg-[#DC2626]',
    pillBg: 'bg-[#DC2626]/14 text-[#B91C1C] dark:bg-[#DC2626]/25 dark:text-[#FCA5A5]',
  },
  'Meeting': {
    label: 'Mesyuarat',
    headerBg: 'bg-[#D97706]',
    pillBg: 'bg-[#D97706]/14 text-[#B45309] dark:bg-[#D97706]/25 dark:text-[#FCD34D]',
  },
  'Academic': {
    label: 'Akademik',
    headerBg: 'bg-[#7C4A2D]',
    pillBg: 'bg-[#7C4A2D]/14 text-[#7C4A2D] dark:bg-[#DF9B80]/20 dark:text-[#DF9B80]',
  },
  'School Events': {
    label: 'Sekolah',
    headerBg: 'bg-[#4F46E5]',
    pillBg: 'bg-[#4F46E5]/14 text-[#4338CA] dark:bg-[#4F46E5]/25 dark:text-[#A5B4FC]',
  },
  'Personal': {
    label: 'Peribadi',
    headerBg: 'bg-[#475569]',
    pillBg: 'bg-[#475569]/14 text-[#334155] dark:bg-[#94A3B8]/20 dark:text-[#CBD5E1]',
  },
  'Others': {
    label: 'Acara',
    headerBg: 'bg-[#64748B]',
    pillBg: 'bg-[#64748B]/14 text-[#475569] dark:bg-[#94A3B8]/20 dark:text-[#CBD5E1]',
  },
};

function parseItemTimeMeta(rawTime?: string) {
  const value = (rawTime || '').trim();
  const match = value.match(/^(\d{1,2}):(\d{2})/);
  if (!match) {
    return { isTimed: false, minutes: -1, clock: 'Penuh', period: 'HARIAN' };
  }
  const h = Math.min(23, Math.max(0, Number(match[1])));
  const m = Math.min(59, Math.max(0, Number(match[2])));
  const hh = String(h).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  const period = h < 12 ? 'PG' : h < 15 ? 'TGH' : h < 19 ? 'PTG' : 'MLM';
  return { isTimed: true, minutes: h * 60 + m, clock: `${hh}:${mm}`, period };
}

function sortItemsByTime<T extends { startTime?: string; title?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const ta = parseItemTimeMeta(a.startTime);
    const tb = parseItemTimeMeta(b.startTime);
    if (ta.isTimed !== tb.isTimed) return ta.isTimed ? 1 : -1;
    if (ta.minutes !== tb.minutes) return ta.minutes - tb.minutes;
    return (a.title || '').localeCompare(b.title || '');
  });
}


const TAKWIM_DURATION_OPTIONS = [
  { value: 30, label: '30 minit' },
  { value: 60, label: '1 jam' },
  { value: 90, label: '1 jam 30 min' },
  { value: 120, label: '2 jam' },
  { value: 180, label: '3 jam' },
  { value: 240, label: '4 jam' },
  { value: -1, label: 'Tersuai' },
];

function minutesToClock(totalMins: number): string {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, Math.round(totalMins)));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function formatDurationLabel(mins: number): string {
  if (!mins || mins <= 0) return '';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h > 0 && m > 0) return `${h}j ${m}m`;
  if (h > 0) return `${h} jam`;
  return `${m} min`;
}

function getEventTimeRange(item: { startTime?: string; endTime?: string; durationMinutes?: number }) {
  const startMeta = parseItemTimeMeta(item.startTime);
  if (!startMeta.isTimed) return null;
  const endMeta = parseItemTimeMeta(item.endTime);
  let endMins =
    endMeta.isTimed && endMeta.minutes > startMeta.minutes
      ? endMeta.minutes
      : startMeta.minutes + (Number(item.durationMinutes) > 0 ? Number(item.durationMinutes) : 60);
  endMins = Math.min(24 * 60, Math.max(startMeta.minutes + 15, endMins));
  return {
    startMins: startMeta.minutes,
    endMins,
    startClock: startMeta.clock,
    endClock: minutesToClock(endMins >= 24 * 60 ? 23 * 60 + 59 : endMins),
    durationMinutes: endMins - startMeta.minutes,
  };
}

function findTimeOverlapsForCandidate(
  candidate: {
    id?: string | null;
    startDate: string;
    endDate?: string;
    startTime?: string;
    endTime?: string;
    durationMinutes?: number;
  },
  existingEvents: any[],
  existingFlights: any[]
) {
  const cRange = getEventTimeRange(candidate);
  if (!cRange || !candidate.startDate) return [];
  const cStartDate = candidate.startDate;
  const cEndDate = candidate.endDate || candidate.startDate;
  const overlaps: Array<{ id: string; title: string; startClock: string; endClock: string; category: string }> = [];

  existingEvents.forEach((ev) => {
    if (candidate.id && ev.id === candidate.id) return;
    const evEndDate = ev.endDate || ev.startDate;
    if (!(cStartDate <= evEndDate && ev.startDate <= cEndDate)) return;
    const eRange = getEventTimeRange(ev);
    if (!eRange) return;
    if (cRange.startMins < eRange.endMins && eRange.startMins < cRange.endMins) {
      overlaps.push({
        id: ev.id,
        title: ev.title,
        startClock: eRange.startClock,
        endClock: eRange.endClock,
        category: ev.category || 'Others',
      });
    }
  });

  existingFlights.forEach((fl) => {
    const flStartDate = fl.depDate;
    const flEndDate = fl.arrDate || fl.depDate;
    if (!flStartDate || !(cStartDate <= flEndDate && flStartDate <= cEndDate)) return;
    const fRange = getEventTimeRange({ startTime: fl.depTime, endTime: fl.arrTime, durationMinutes: 120 });
    if (!fRange) return;
    if (cRange.startMins < fRange.endMins && fRange.startMins < cRange.endMins) {
      overlaps.push({
        id: fl.id,
        title: `Penerbangan ${fl.flightNumber}`,
        startClock: fRange.startClock,
        endClock: fRange.endClock,
        category: 'Flight',
      });
    }
  });

  return overlaps;
}

// IndexedDB helper (graceful fallback if unavailable)
const IDB_NAME = 'AcademicLifeCalendarMY_DB';
const IDB_STORE = 'appState';

const saveToIDB = async (key, value) => {
  try {
    if (!window.indexedDB) return false;
    const req = indexedDB.open(IDB_NAME, ALC_IDB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      runSafeSchemaMigration(db);
    };
    return await new Promise((resolve) => {
      req.onblocked = () => resolve(false);
      req.onsuccess = (e) => {
        const db = e.target.result;
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(value, key);
          tx.oncomplete = () => { db.close(); resolve(true); };
          tx.onerror = () => { db.close(); resolve(false); };
          tx.onabort = () => { db.close(); resolve(false); };
        } catch {
          db.close();
          resolve(false);
        }
      };
      req.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
};

const loadFromIDB = async (key) => {
  try {
    if (!window.indexedDB) return null;
    const req = indexedDB.open(IDB_NAME, ALC_IDB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      runSafeSchemaMigration(db);
    };
    return await new Promise((resolve) => {
      req.onblocked = () => resolve(null);
      req.onsuccess = (e) => {
        const db = e.target.result;
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const getReq = tx.objectStore(IDB_STORE).get(key);
          getReq.onsuccess = () => { db.close(); resolve(getReq.result || null); };
          getReq.onerror = () => { db.close(); resolve(null); };
        } catch {
          db.close();
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
};

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

function AnimatedStatNumber({ value }: { value: number }) {
  const [display, setDisplay] = React.useState(0);
  const prevRef = React.useRef(0);

  React.useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(value);
      prevRef.current = value;
      return;
    }
    const from = prevRef.current;
    const duration = 680;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (progress < 1) rafId = requestAnimationFrame(step);
      else prevRef.current = value;
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return <>{display}</>;
}

let takwimSplashCompleted = false;

const TakwimIntroSplash = React.memo(function TakwimIntroSplash({
  onDockStart,
  onFinish,
}: {
  onDockStart: () => void;
  onFinish: () => void;
}) {
  const [phase, setPhase] = React.useState<'loading' | 'dotsOut' | 'docking'>('loading');
  const [glideTransform, setGlideTransform] = React.useState<string>('translate3d(0, 0, 0) scale(1)');
  const [dockDesktopFade, setDockDesktopFade] = React.useState(false);

  const wordmarkRef = React.useRef<HTMLSpanElement | null>(null);
  const onDockStartRef = React.useRef(onDockStart);
  const onFinishRef = React.useRef(onFinish);
  const finishedRef = React.useRef(false);

  React.useEffect(() => {
    onDockStartRef.current = onDockStart;
    onFinishRef.current = onFinish;
  }, [onDockStart, onFinish]);

  const finishNow = React.useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    takwimSplashCompleted = true;
    onFinishRef.current();
  }, []);

  React.useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      const tQuick = window.setTimeout(finishNow, 380);
      return () => window.clearTimeout(tQuick);
    }

    // 1.82s: pudarkan 3 titik loading sebelum TakwimMY mula meluncur naik pada 2.0s
    const tDotsOut = window.setTimeout(() => {
      setPhase('dotsOut');
    }, 1820);

    // 2.0s: ukur kedudukan tepat TakwimMY di paparan UTAMA dan luncurkan ke atas (FLIP)
    const tDock = window.setTimeout(() => {
      const sourceEl = wordmarkRef.current;
      const anchorEl = document.querySelector('[data-takwim-brand-anchor="mobile"]') as HTMLElement | null;

      if (sourceEl && anchorEl) {
        const sRect = sourceEl.getBoundingClientRect();
        const aRect = anchorEl.getBoundingClientRect();

        if (aRect.width > 0 && aRect.height > 0 && sRect.width > 0 && sRect.height > 0) {
          const dx = aRect.left + aRect.width / 2 - (sRect.left + sRect.width / 2);
          const dy = aRect.top + aRect.height / 2 - (sRect.top + sRect.height / 2);
          const scale = aRect.height / sRect.height;
          setGlideTransform(`translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`);
          setDockDesktopFade(false);
        } else {
          // Paparan Desktop (>= 1024px): luncur halus ke atas sebelum crossfade ke papan pemuka
          const liftY = -Math.round(window.innerHeight * 0.34);
          setGlideTransform(`translate3d(0, ${liftY}px, 0) scale(0.84)`);
          setDockDesktopFade(true);
        }
      }

      setPhase('docking');
      onDockStartRef.current();
    }, 2000);

    // 2.68s: TakwimMY tiba di kedudukan UTAMA -> serah lancar & cetuskan popup FUNGSI + elemen lain
    const tFinish = window.setTimeout(() => {
      finishNow();
    }, 2680);

    return () => {
      window.clearTimeout(tDotsOut);
      window.clearTimeout(tDock);
      window.clearTimeout(tFinish);
    };
  }, [finishNow]);

  const isDocking = phase === 'docking';

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className="takwim-splash-root fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden select-none"
    >
      {/* Latar bersih yang melarut lembut semasa TakwimMY meluncur ke atas */}
      <div
        className={`takwim-splash-bg absolute inset-0 ${
          isDocking ? 'takwim-splash-bg-fadeout' : ''
        }`}
      />

      {/* Tulisan TakwimMY + 3 Titik Loading */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div
          className={`takwim-splash-brand-mover ${
            isDocking && dockDesktopFade ? 'takwim-splash-desktop-fade' : ''
          }`}
          style={{
            transform: isDocking ? glideTransform : 'translate3d(0, 0, 0) scale(1)',
          }}
        >
          <span
            ref={wordmarkRef}
            className="takwim-sf-display takwim-splash-wordmark-enter inline-flex items-baseline text-[44px] sm:text-[52px] font-bold leading-none tracking-[-0.04em]"
          >
            <span className="text-[#8C4730] dark:text-[#DF9B80]">Takwim</span>
            <span className="text-[#1D1D1F] dark:text-[#F4F5F7]">MY</span>
          </span>
        </div>

        {/* 3 Titik Loading di bawah TakwimMY selama 2 saat */}
        <div
          className={`takwim-loading-dots mt-5 flex items-center justify-center gap-2 ${
            phase !== 'loading' ? 'takwim-loading-dots-out' : ''
          }`}
          aria-label="Memuatkan"
        >
          <span className="takwim-loading-dot" />
          <span className="takwim-loading-dot" />
          <span className="takwim-loading-dot" />
        </div>
      </div>
    </div>
  );
});

function Phase1AppInner() {
  // Core Navigation & UI State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [introStage, setIntroStage] = useState<'loading' | 'docking' | 'revealing' | 'settled'>(() =>
    takwimSplashCompleted ? 'settled' : 'loading'
  );
  const introDone = introStage === 'revealing' || introStage === 'settled';
  const handleIntroDockStart = React.useCallback(() => {
    setIntroStage((prev) => (prev === 'loading' ? 'docking' : prev));
  }, []);
  const handleIntroFinish = React.useCallback(() => {
    setIntroStage('revealing');
  }, []);
  useEffect(() => {
    if (introStage !== 'revealing') return;
    const t = window.setTimeout(() => setIntroStage('settled'), 980);
    return () => window.clearTimeout(t);
  }, [introStage]);
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', Boolean(darkMode));
      document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
    }
  }, [darkMode]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [vacSubMode, setVacSubMode] = useState<'core' | 'planner'>('core');

  // Global Malaysia Context State
  const [selectedStateId, setSelectedStateId] = useState('PRK'); // Perak default
  const [selectedYear, setSelectedYear] = useState(2027);
  const [showPaydays, setShowPaydays] = useState(true);
  const [customInstitution, setCustomInstitution] = useState(false);

  const malaysiaState = useMalaysiaState();
  React.useEffect(() => {
    if (malaysiaState.isReady && malaysiaState.settings.stateCode) {
      setSelectedStateId(malaysiaState.settings.stateCode);
    }
  }, [malaysiaState.isReady, malaysiaState.settings.stateCode]);

  React.useEffect(() => {
    if (malaysiaState.isReady) {
      setCustomInstitution(malaysiaState.settings.institutionType !== 'KPM_SCHOOL');
    }
  }, [malaysiaState.isReady, malaysiaState.settings.institutionType]);
  const [globalSearch, setGlobalSearch] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  // App Data State
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [flights, setFlights] = useState(INITIAL_FLIGHTS);
  const [vacations, setVacations] = useState(INITIAL_VACATIONS);
  const [reminders, setReminders] = useState(INITIAL_REMINDERS);
  const [auditLogs, setAuditLogs] = useState([
    { id: 'log-1', time: new Date().toLocaleTimeString('ms-MY'), action: 'Sistem dimulakan dengan data rasmi KPM 2027 & SPANM Bil. 5/2026.' }
  ]);
  const [idbStatus, setIdbStatus] = useState('Active');
  const [isHydrated, setIsHydrated] = useState(false);
  const [toast, setToast] = useState(null);

  // Modals State
  const [eventModal, setEventModal] = useState({ open: false, data: null });
  const [flightModal, setFlightModal] = useState({ open: false, data: null });
  const [vacationModal, setVacationModal] = useState({ open: false, data: null });
  const [reminderModal, setReminderModal] = useState({ open: false });
  const [dayDrawerDate, setDayDrawerDate] = useState(null);

  // Calendar View State
  const [calView, setCalView] = useState('monthly'); // monthly | weekly | daily | yearly | agenda
  const [calCursor, setCalCursor] = useState(new Date(2027, 0, 1)); // Jan 2027
  const [activeCategories, setActiveCategories] = useState(Object.keys(CATEGORIES));
  const [calendarFiltersOpen, setCalendarFiltersOpen] = useState(false);
  const [calPickerOpen, setCalPickerOpen] = useState(false);
  const [calPickerYear, setCalPickerYear] = useState(2027);

  const selectCalendarMonthYear = React.useCallback((year: number, monthIndex: number) => {
    setCalCursor((prev) => {
      const prevScore = prev.getFullYear() * 12 + prev.getMonth();
      const nextScore = year * 12 + monthIndex;
      setCalSlideDir(nextScore >= prevScore ? 'next' : 'prev');
      const maxDay = new Date(year, monthIndex + 1, 0).getDate();
      const safeDay = Math.min(prev.getDate(), maxDay);
      return new Date(year, monthIndex, safeDay);
    });
    setCalPickerOpen(false);
  }, []);
  const [calSlideDir, setCalSlideDir] = useState<'none' | 'next' | 'prev'>('none');
  const [calSwipeOffset, setCalSwipeOffset] = useState(0);
  const calTouchStartXRef = React.useRef<number | null>(null);
  const calTouchStartYRef = React.useRef<number | null>(null);

  const stepCalendarCursor = React.useCallback(
    (dir: 'prev' | 'next') => {
      const delta = dir === 'next' ? 1 : -1;
      setCalSlideDir(dir);
      setCalCursor((prev) => {
        const d = new Date(prev);
        if (calView === 'daily') d.setDate(d.getDate() + delta);
        else if (calView === 'weekly') d.setDate(d.getDate() + delta * 7);
        else if (calView === 'yearly') d.setFullYear(d.getFullYear() + delta);
        else d.setMonth(d.getMonth() + delta, 1);
        return d;
      });
    },
    [calView]
  );

  const handleCalBubbleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    calTouchStartXRef.current = e.touches[0].clientX;
    calTouchStartYRef.current = e.touches[0].clientY;
  };

  const handleCalBubbleTouchMove = (e: React.TouchEvent) => {
    if (calTouchStartXRef.current === null || calTouchStartYRef.current === null) return;
    const dx = e.touches[0].clientX - calTouchStartXRef.current;
    const dy = e.touches[0].clientY - calTouchStartYRef.current;
    if (Math.abs(dx) > Math.abs(dy)) {
      const clamped = Math.max(-68, Math.min(68, dx));
      setCalSwipeOffset(clamped);
    }
  };

  const handleCalBubbleTouchEnd = () => {
    if (calTouchStartXRef.current !== null) {
      if (calSwipeOffset <= -34) {
        stepCalendarCursor('next');
      } else if (calSwipeOffset >= 34) {
        stepCalendarCursor('prev');
      }
    }
    calTouchStartXRef.current = null;
    calTouchStartYRef.current = null;
    setCalSwipeOffset(0);
  };
  const [draggedEventId, setDraggedEventId] = useState(null);

  // Holidays Sub-tab State
  const [holidaySubTab, setHolidaySubTab] = useState('directory'); // directory | checker | compare | optimizer
  const [checkerDate, setCheckerDate] = useState('2027-02-09');
  const [checkerState, setCheckerState] = useState('PRK');
  const [compareFestival, setCompareFestival] = useState('Hari Thaipusam');

  // Smart Calculators State
  const [calcStart, setCalcStart] = useState('2027-01-04');
  const [calcEnd, setCalcEnd] = useState('2027-03-05');

  // Selected Vacation Detail
  const [selectedVacId, setSelectedVacId] = useState('vac-1');

  // Reminders Filter
  const [remFilter, setRemFilter] = useState('all'); // all | unread | snoozed

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const logAudit = (action) => {
    setAuditLogs(prev => [{ id: `log-${Date.now()}`, time: new Date().toLocaleTimeString('ms-MY'), action }, ...prev].slice(0, 50));
  };

  // Load persisted data from IndexedDB on mount
  useEffect(() => {
    (async () => {
      try {
        const saved = await loadFromIDB('alc_state_v1');
        if (saved) {
          if (saved.events) setEvents(saved.events);
          if (saved.flights) setFlights(saved.flights);
          if (saved.vacations) setVacations(saved.vacations);
          if (saved.reminders) setReminders(saved.reminders);
          if (saved.selectedStateId) setSelectedStateId(saved.selectedStateId);
          setSelectedYear(2027);
          if (typeof saved.darkMode === 'boolean') setDarkMode(saved.darkMode);
          if (typeof saved.showPaydays === 'boolean') setShowPaydays(saved.showPaydays);
        }
      } finally {
        setIsHydrated(true);
      }
    })();
  }, []);

  // Auto-save to IndexedDB whenever core state changes (after initial hydration)
  useEffect(() => {
    if (!isHydrated) return;
    saveToIDB('alc_state_v1', {
      events, flights, vacations, reminders, selectedStateId, selectedYear, darkMode, showPaydays
    }).then(ok => setIdbStatus(ok ? 'Synced (IndexedDB)' : 'In-Memory Mode'));
  }, [isHydrated, events, flights, vacations, reminders, selectedStateId, selectedYear, darkMode, showPaydays]);

  // Sync calendar cursor year when selectedYear changes
  useEffect(() => {
    setCalCursor(prev => new Date(selectedYear, prev.getMonth(), 1));
  }, [selectedYear]);

  const currentState = useMemo(
    () => MALAYSIA_STATES.find(s => s.id === selectedStateId) || MALAYSIA_STATES[0],
    [selectedStateId]
  );

  const todayISO = useMemo(() => formatDateISO(new Date()), []);
  const nextPayday = useMemo(() => getNextPayday(todayISO) || PAYDAYS_2027[0], [todayISO]);

  // ============================================================================
  // 4. MASTER UNIFIED CALENDAR ITEMS & CONFLICT DETECTION ENGINE
  // ============================================================================

  const stateHolidaysForYear = useMemo(() => {
    return OFFICIAL_HOLIDAYS.filter(h =>
      h.year === selectedYear && h.states.includes(selectedStateId)
    );
  }, [selectedStateId, selectedYear]);

  const masterItems = useMemo(() => {
    const items = [];

    // 1. State & Federal Holidays + KPM Additional Holidays
    OFFICIAL_HOLIDAYS.forEach(h => {
      if (h.states.includes(selectedStateId)) {
        items.push({
          id: `hol-${h.id}`,
          sourceType: 'holiday',
          title: h.name,
          category: h.category,
          startDate: h.date,
          endDate: h.date,
          startTime: 'Sepanjang Hari',
          location: currentState.name,
          notes: `${h.subType} • Status: ${h.status} • Sumber: ${h.source}`,
          status: h.status,
          url: h.url,
          readonly: true
        });
      }
    });

    // 2. KPM School Breaks (2027)
    if (!customInstitution) {
      const kpmGroup = KPM_ACADEMIC_2027[currentState.group];
      kpmGroup.terms.filter(t => t.type === 'break').forEach(brk => {
        items.push({
          id: `brk-${brk.id}`,
          sourceType: 'school_break',
          title: brk.name,
          category: 'School Holiday',
          startDate: brk.start,
          endDate: brk.end,
          startTime: 'Cuti Sekolah',
          location: `Kumpulan ${currentState.group}`,
          notes: `${brk.days} hari (${brk.weeks} minggu) • Sumber Rasmi KPM 2027`,
          status: 'Verified',
          readonly: true
        });
      });
    }

    // 3. Paydays 2027 (SPANM Bil. 5/2026)
    if (showPaydays) {
      PAYDAYS_2027.forEach((p, idx) => {
        items.push({
          id: `pay-${idx}`,
          sourceType: 'payday',
          title: `Gaji Penjawat Awam (${p.month})`,
          category: 'Payday',
          startDate: p.date,
          endDate: p.date,
          startTime: 'SPANM Bil. 5/2026',
          location: 'JANM Malaysia',
          notes: p.note,
          status: 'Verified',
          readonly: true
        });
      });
    }

    // 4. User Events
    events.forEach(e => {
      items.push({ ...e, sourceType: 'event', readonly: false });
    });

    // 5. Flights
    flights.forEach(f => {
      items.push({
        id: `flt-cal-${f.id}`,
        refId: f.id,
        sourceType: 'flight',
        title: `✈️ ${f.airline} ${f.flightNumber} (${f.depAirport} → ${f.arrAirport})`,
        category: 'Flight',
        startDate: f.depDate,
        endDate: f.arrDate || f.depDate,
        startTime: f.depTime,
        location: f.terminal,
        notes: `PNR: ${f.pnr} | Seat: ${f.seat} | Status: ${f.status}`,
        readonly: true
      });
    });

    // 6. Vacations
    vacations.forEach(v => {
      items.push({
        id: `vac-cal-${v.id}`,
        refId: v.id,
        sourceType: 'vacation',
        title: `🌴 ${v.name}`,
        category: 'Vacation',
        startDate: v.startDate,
        endDate: v.endDate,
        startTime: 'Percutian',
        location: v.destination,
        notes: `Bajet: RM ${v.budget} • ${v.accommodation}`,
        readonly: true
      });
    });

    return items;
  }, [selectedStateId, currentState, showPaydays, customInstitution, events, flights, vacations]);

  // Conflict Detection Engine (Non-destructive — semak pertindihan masa sebenar)
  const conflicts = useMemo(() => {
    const found = [];
    const checkPairs = [
      ...events.map((e) => ({
        id: e.id,
        title: e.title,
        category: e.category,
        start: e.startDate,
        end: e.endDate || e.startDate,
        startTime: e.startTime,
        endTime: e.endTime,
        durationMinutes: e.durationMinutes,
      })),
      ...flights.map((f) => ({
        id: f.id,
        title: `Penerbangan ${f.flightNumber}`,
        category: 'Flight',
        start: f.depDate,
        end: f.arrDate || f.depDate,
        startTime: f.depTime,
        endTime: f.arrTime,
        durationMinutes: 120,
      })),
      ...vacations.map((v) => ({
        id: v.id,
        title: v.name,
        category: 'Vacation',
        start: v.startDate,
        end: v.endDate,
        startTime: '',
        endTime: '',
        durationMinutes: 0,
      })),
    ];

    for (let i = 0; i < checkPairs.length; i++) {
      for (let j = i + 1; j < checkPairs.length; j++) {
        const a = checkPairs[i];
        const b = checkPairs[j];
        if ((a.category === 'Flight' && b.category === 'Vacation') || (a.category === 'Vacation' && b.category === 'Flight')) continue;
        if (!(a.start <= b.end && b.start <= a.end)) continue;

        const rA = getEventTimeRange(a);
        const rB = getEventTimeRange(b);
        if (rA && rB) {
          // Hanya tandakan pertindihan jika julat masa bertembung
          if (!(rA.startMins < rB.endMins && rB.startMins < rA.endMins)) continue;
          found.push({
            id: `conf-${a.id}-${b.id}`,
            itemA: a,
            itemB: b,
            suggestion: `Pertindihan masa dikesan antara "${a.title}" (${rA.startClock}–${rA.endClock}) dan "${b.title}" (${rB.startClock}–${rB.endClock}).`,
          });
        } else if (a.category === 'Vacation' || b.category === 'Vacation') {
          found.push({
            id: `conf-${a.id}-${b.id}`,
            itemA: a,
            itemB: b,
            suggestion: `Pertindihan dikesan antara "${a.title}" dan "${b.title}". Sila semak dan laraskan jadual jika perlu.`,
          });
        }
      }
    }

    // Check if Vacation overlaps with 2027 KPM School Days (non-break)
    if (!customInstitution) {
      const kpmTerms = KPM_ACADEMIC_2027[currentState.group].terms.filter((t) => t.type === 'school');
      vacations.forEach((v) => {
        kpmTerms.forEach((term) => {
          if (v.startDate <= term.end && term.start <= v.endDate) {
            found.push({
              id: `conf-sch-${v.id}-${term.id}`,
              itemA: { title: v.name, category: 'Vacation', start: v.startDate, end: v.endDate },
              itemB: { title: term.name, category: 'Academic', start: term.start, end: term.end },
              suggestion: `Percutian "${v.name}" bertindih dengan hari persekolahan (${term.name}). Pertimbangkan Cuti Penggal KPM.`,
            });
          }
        });
      });
    }

    return found;
  }, [events, flights, vacations, currentState, customInstitution]);

  // ============================================================================
  // 5. SMART CALCULATORS & LONG WEEKEND FINDER
  // ============================================================================

  const remainingSchoolDays2027 = useMemo(
    () => calculateRemainingSchoolDays(2027, selectedStateId as any, todayISO),
    [selectedStateId, todayISO]
  );

  // Holiday Checker Logic
  const checkDateStatus = (dateISO: string, stateId: string) =>
    evaluateDateStatus(dateISO, stateId as any);

  // Smart Long Weekend Optimizer
  const longWeekendOpportunities = useMemo(
    () => findLongWeekendOpportunities(selectedStateId as any, selectedYear),
    [selectedStateId, selectedYear]
  );

  // Working Day & School Day Calculator
  const calcStats = useMemo(
    () => calculateDateRangeStats(calcStart, calcEnd, selectedStateId as any),
    [calcStart, calcEnd, selectedStateId]
  );

  // ============================================================================
  // 6. EXPORT & IMPORT HANDLERS (CSV, ICS, JSON)
  // ============================================================================

  const downloadFile = (content, filename, mime) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    const rows = [['Tajuk', 'Kategori', 'Tarikh Mula', 'Tarikh Tamat', 'Lokasi', 'Catatan']];
    masterItems.forEach(item => {
      rows.push([
        `"${(item.title || '').replace(/"/g, '""')}"`,
        `"${item.category}"`,
        item.startDate,
        item.endDate,
        `"${(item.location || '').replace(/"/g, '""')}"`,
        `"${(item.notes || '').replace(/"/g, '""')}"`
      ]);
    });
    downloadFile(rows.map(r => r.join(',')).join('\n'), `Academic_Life_Calendar_${currentState.id}_${selectedYear}.csv`, 'text/csv;charset=utf-8;');
    logAudit(`Eksport CSV berjaya (${masterItems.length} rekod).`);
    showToast('Fail CSV berjaya dimuat turun!');
  };

  const handleExportICS = () => {
    const personalItems = extractPersonalItemsFromAppState({
      alc_state_v1: { events, flights, vacations }
    });
    const { content, eventCount } = buildIcsCalendarContent(
      {
        year: selectedYear,
        stateCode: selectedStateId as any,
        includePublicAndStateHolidays: true,
        includeKpmAdditionalHolidays: !customInstitution,
        includeKpmSchoolBreaks: !customInstitution,
        includePaydays: showPaydays,
        includePersonalEvents: true,
      },
      personalItems
    );
    downloadFile(content, `Academic_Life_Calendar_${currentState.id}_${selectedYear}.ics`, 'text/calendar;charset=utf-8;');
    logAudit(`Eksport iCalendar (.ics) berjaya (${eventCount} acara).`);
    showToast(`${eventCount} acara dieksport ke fail .ICS (RFC 5545)!`);
  };

  const handleExportJSON = async () => {
    try {
      const backup = await readFullBackupPayload();
      downloadFile(JSON.stringify(backup, null, 2), `alc-malaysia-backup-${currentState.id.toLowerCase()}-${formatDateISO(new Date())}.json`, 'application/json');
      logAudit('Backup penuh JSON dimuat turun.');
      showToast('Backup JSON berjaya disimpan!');
    } catch {
      showToast('Gagal menjana backup JSON.', 'error');
    }
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const raw = String(ev.target?.result || '');
        const parsed = JSON.parse(raw);
        if (parsed?.app === 'AcademicLifeCalendarMY') {
          const res = await restoreFullBackupPayload(raw);
          if (!res.ok) {
            showToast(res.message, 'error');
            return;
          }
          const core = parsed.appState?.alc_state_v1;
          if (core?.events) setEvents(core.events);
          if (core?.flights) setFlights(core.flights);
          if (core?.vacations) setVacations(core.vacations);
          if (core?.reminders) setReminders(core.reminders);
          if (core?.selectedStateId) setSelectedStateId(core.selectedStateId);
          await malaysiaState.reloadFromPhase1DB();
        } else {
          if (parsed.events) setEvents(parsed.events);
          if (parsed.flights) setFlights(parsed.flights);
          if (parsed.vacations) setVacations(parsed.vacations);
          if (parsed.reminders) setReminders(parsed.reminders);
          if (parsed.selectedStateId) setSelectedStateId(parsed.selectedStateId);
        }
        logAudit('Data dipulihkan daripada fail backup JSON.');
        showToast('Backup JSON berjaya dipulihkan!');
      } catch {
        showToast('Fail JSON tidak sah.', 'error');
      }
    };
    reader.readAsText(file);
  };

  // ============================================================================
  // 7. CRUD HANDLERS (EVENTS, FLIGHTS, VACATIONS, REMINDERS)
  // ============================================================================

  const saveEvent = (formData) => {
    const overlaps = findTimeOverlapsForCandidate(formData, events, flights);
    const savedRange = getEventTimeRange(formData);
    const normalized = {
      ...formData,
      endDate: formData.startDate,
      endTime: savedRange ? savedRange.endClock : formData.endTime || formData.startTime,
      durationMinutes: savedRange ? savedRange.durationMinutes : formData.durationMinutes || 60,
    };

    if (normalized.id) {
      setEvents((prev) => prev.map((e) => (e.id === normalized.id ? normalized : e)));
      logAudit(`Acara dikemas kini: ${normalized.title}`);
    } else {
      const newEvt = { ...normalized, id: `evt-${Date.now()}` };
      setEvents((prev) => [...prev, newEvt]);
      logAudit(`Acara ditambah: ${newEvt.title}`);
    }

    if (overlaps.length > 0) {
      const firstHit = overlaps[0];
      const msg = `Pertindihan Masa: "${normalized.title}" bertindih dengan "${firstHit.title}" (${firstHit.startClock}–${firstHit.endClock})`;
      setReminders((prev) => [
        {
          id: `rem-overlap-${Date.now()}`,
          title: msg,
          date: normalized.startDate,
          time: normalized.startTime || '09:00',
          category: normalized.category || 'Others',
          priority: 'High',
          read: false,
          snoozedUntil: null,
        },
        ...prev,
      ]);
      logAudit(msg);
      showToast(msg, 'info');
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('TakwimMY — Pertindihan Masa', { body: msg });
        } catch (_) {}
      }
    } else {
      showToast(normalized.id ? 'Acara berjaya dikemas kini' : 'Acara baharu ditambah ke Kalendar');
    }

    setEventModal({ open: false, data: null });
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    logAudit(`Acara dipadam (ID: ${id})`);
    showToast('Acara dipadam', 'info');
  };

  const handleDropOnDate = (targetDateISO) => {
    if (!draggedEventId) return;
    setEvents(prev => prev.map(e => {
      if (e.id !== draggedEventId) return e;
      const span = daysBetween(e.startDate, e.endDate);
      const newEnd = new Date(targetDateISO + 'T00:00:00');
      newEnd.setDate(newEnd.getDate() + span);
      return { ...e, startDate: targetDateISO, endDate: formatDateISO(newEnd) };
    }));
    logAudit(`Acara dijadualkan semula ke ${targetDateISO} (Drag & Drop)`);
    showToast(`Acara dipindahkan ke ${formatDisplayDate(targetDateISO)}`);
    setDraggedEventId(null);
  };

  const saveFlight = (formData) => {
    if (formData.id) {
      setFlights(prev => prev.map(f => f.id === formData.id ? formData : f));
      logAudit(`Penerbangan dikemas kini: ${formData.flightNumber}`);
      showToast('Maklumat penerbangan dikemas kini');
    } else {
      const newFlt = {
        ...formData,
        id: `flt-${Date.now()}`,
        checklist: { checkin: false, ticket: false, passport: false, baggage: false }
      };
      setFlights(prev => [...prev, newFlt]);
      logAudit(`Penerbangan ditambah: ${newFlt.airline} ${newFlt.flightNumber}`);
      showToast('Penerbangan ditambah & diselaraskan ke Master Calendar');
    }
    setFlightModal({ open: false, data: null });
  };

  const saveVacation = (formData) => {
    if (formData.id) {
      setVacations(prev => prev.map(v => v.id === formData.id ? { ...v, ...formData } : v));
      logAudit(`Percutian dikemas kini: ${formData.name}`);
      showToast('Pelan percutian dikemas kini');
    } else {
      const newVac = {
        ...formData,
        id: `vac-${Date.now()}`,
        itinerary: [],
        travelChecklist: [{ id: `tc-${Date.now()}`, text: 'Pengesahan penginapan & pengangkutan', done: false }],
        packingChecklist: [{ id: `pc-${Date.now()}`, text: 'Dokumen pengenalan diri', done: false }],
        expenses: []
      };
      setVacations(prev => [...prev, newVac]);
      setSelectedVacId(newVac.id);
      logAudit(`Percutian ditambah: ${newVac.name}`);
      showToast('Percutian baharu ditambah ke Master Calendar');
    }
    setVacationModal({ open: false, data: null });
  };

  // ============================================================================
  // 8. NAVIGATION ITEMS
  // ============================================================================

  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Utama', icon: LayoutDashboard },
    { id: 'calendar', label: 'Kalendar', icon: CalendarIcon },
    { id: 'academic', label: 'Takwim KPM', icon: GraduationCap },
    { id: 'holidays', label: 'Cuti Umum', icon: Flag },
    { id: 'flights', label: 'Penerbangan', icon: Plane },
    { id: 'vacations', label: 'Percutian', icon: Palmtree },
    { id: 'reminders', label: 'Peringatan', icon: Bell, badge: reminders.filter(r => !r.read).length + conflicts.length },
    { id: 'reports', label: 'Laporan', icon: BarChart3 },
    { id: 'settings', label: 'Tetapan', icon: Settings },
  ];

  // Filtered search results
  const searchResults = useMemo(() => {
    if (!globalSearch.trim()) return [];
    const q = globalSearch.toLowerCase();
    return masterItems.filter(i =>
      i.title.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q) ||
      (i.location || '').toLowerCase().includes(q)
    ).slice(0, 8);
  }, [globalSearch, masterItems]);

  // ============================================================================
  // 9. RENDER UI
  // ============================================================================

  return (
    <div className={`terra-shell ${darkMode ? 'dark' : ''} min-h-screen font-sans antialiased`}>
      {!introDone && <TakwimIntroSplash onDockStart={handleIntroDockStart} onFinish={handleIntroFinish} />}
      <div className="min-h-screen flex text-[#1D1D1F] dark:text-[#F4F5F7] transition-colors duration-200">

        {/* DESKTOP LEFT SIDEBAR */}
        <aside className={`hidden lg:flex flex-col border-r border-[#E5E7EB]/80 dark:border-[#2E323C] bg-white/85 dark:bg-[#1E2026]/85 backdrop-blur-xl transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} sticky top-0 h-screen z-30 print:hidden`}>
          <div className="p-4 flex items-center justify-between border-b border-[#E5E7EB]/70 dark:border-[#2E323C]">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#B65148] to-[#CB8654] flex items-center justify-center text-white shadow-md shrink-0">
                <CalendarDays className="w-5 h-5" />
              </div>
              {sidebarOpen && (
                <div className="truncate">
                  <h1 className="text-sm font-bold tracking-tight leading-tight">ACADEMIC & LIFE</h1>
                  <p className="text-[10px] font-medium text-[#6E727A] dark:text-[#9BA1AE]">Malaysia Edition</p>
                </div>
              )}
            </div>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] text-[#6E727A]">
              {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  data-active={active}
                  aria-current={active ? 'page' : undefined}
                  className="terra-nav-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium"
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {sidebarOpen && <span className="truncate flex-1 text-left">{item.label}</span>}
                  {sidebarOpen && item.badge > 0 && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/25 text-white' : 'bg-[#B65148] text-white'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {sidebarOpen && (
            <div className="px-4 py-3 m-3 rounded-xl border text-[11px] flex items-center justify-between" style={{ backgroundColor: 'var(--terra-surface-2)', borderColor: 'var(--terra-border)', color: 'var(--terra-muted)' }}>
              <span className="font-semibold" style={{ color: 'var(--terra-text)' }}>{currentState.name}</span>
              <span className="font-mono text-[10px]">Kump. {currentState.group} • 2027</span>
            </div>
          )}
        </aside>

        {/* MOBILE SLIDE-OUT DRAWER */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm terra-fade-in" onClick={() => setMobileMenuOpen(false)} />
            <div className="terra-drawer-in relative w-72 max-w-[85vw] bg-white dark:bg-[#1E2026] h-full shadow-2xl p-4 flex flex-col z-10">
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#2E323C]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#B65148] to-[#CB8654] flex items-center justify-center text-white">
                    <CalendarDays className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">ACADEMIC & LIFE</p>
                    <p className="text-[10px] text-[#6E727A]">One Calendar. Every State.</p>
                  </div>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                      data-active={activeTab === item.id}
                      aria-current={activeTab === item.id ? 'page' : undefined}
                      className="terra-nav-item w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium"
                    >
                      <Icon className="w-4 h-4" />
                      <span className="flex-1 text-left">{item.label}</span>
                      {item.badge > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#B65148] text-white">{item.badge}</span>}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* TOP GLOBAL HEADER */}
          {/* PAPARAN TELEFON: TakwimMY (Coklat+Hitam) + Bubble Fungsi Sticky */}
        <MobileTakwimHeader
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          states={MALAYSIA_STATES}
          selectedStateId={selectedStateId}
          onSelectState={setSelectedStateId}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          unreadReminders={reminders.filter(r => !r.read).length + conflicts.length}
          introStage={introStage}
        />

        <header className={`takwim-desktop-only sticky top-0 z-20 border-b px-4 lg:px-6 pt-3 pb-0 lg:pb-3 print:hidden terra-glass ${introStage === 'loading' || introStage === 'docking' ? 'takwim-post-hidden' : introStage === 'revealing' ? 'takwim-post-reveal takwim-post-delay-0' : ''}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
                  <Menu className="w-5 h-5" />
                </button>

                {/* Global State Selector Pill */}
                <StateSelector onChangedToast={showToast} />
              <button
                type="button"
                onClick={openTransferModal}
                title="Sandaran Data JSON & Eksport Kalendar (.ICS)"
                className="flex items-center gap-1.5 bg-[#F2F3F6] dark:bg-[#272A32]/90 hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] px-3 py-1.5 rounded-full border border-[#E5E7EB]/80 dark:border-[#2E323C] text-xs font-semibold transition cursor-pointer"
              >
                <span>Sandaran / .ICS</span>
              </button>

                {/* Year Selector Pill */}
                <div className="flex items-center bg-[#F2F3F6] dark:bg-[#272A32]/90 p-0.5 rounded-full border border-[#E5E7EB]/80 dark:border-[#2E323C]">
                  {[2027].map(yr => (
                    <button
                      key={yr}
                      onClick={() => setSelectedYear(yr)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                        selectedYear === yr
                          ? 'bg-white dark:bg-[#F2F3F6] text-[#B65148] dark:text-[#DF9B80] shadow-sm'
                          : 'text-[#6E727A] hover:text-[#374151] dark:text-[#9BA1AE]'
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Controls: Search, Notifications, Theme */}
              <div className="flex items-center gap-2 sm:gap-3 flex-1 sm:flex-initial justify-end">
                <div className="relative hidden md:block w-56 lg:w-64">
                  <Search className="w-4 h-4 text-[#868B94] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                    placeholder="Cari cuti, acara, flight..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F2F3F6] dark:bg-[#272A32] border border-transparent focus:border-[#B65148] rounded-full focus:outline-none transition-all"
                  />
                  {searchResults.length > 0 && (
                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#1E2026] rounded-2xl shadow-xl border border-[#E5E7EB] dark:border-[#2E323C] p-2 z-50">
                      <p className="text-[10px] font-semibold text-[#868B94] px-2 py-1 uppercase">Hasil Carian</p>
                      {searchResults.map(res => (
                        <button
                          key={res.id}
                          onClick={() => {
                            setDayDrawerDate(res.startDate);
                            setGlobalSearch('');
                          }}
                          className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] flex items-center justify-between gap-2"
                        >
                          <div className="truncate">
                            <p className="text-xs font-semibold truncate">{res.title}</p>
                            <p className="text-[10px] text-[#6E727A]">{formatDisplayDate(res.startDate)} • {res.category}</p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#868B94] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setActiveTab('reminders')}
                  className="relative p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] transition-colors"
                  title="Peringatan & Amaran"
                >
                  <Bell className="w-4 h-4" />
                  {(reminders.filter(r => !r.read).length + conflicts.length) > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#B65148] text-white text-[9px] font-bold flex items-center justify-center">
                      {reminders.filter(r => !r.read).length + conflicts.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] transition-colors"
                  title="Tukar Tema"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-[#CB8654]" /> : <Moon className="w-4 h-4 text-[#4B5563]" />}
                </button>
              </div>
            </div>
            {/* Airbnb-style category rail (sticky inside header) */}
            <nav
              aria-label="Navigasi Kategori Utama"
              className="terra-category-rail terra-no-scrollbar lg:hidden flex items-stretch gap-1 overflow-x-auto mt-2 -mx-4 px-4"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    data-active={isActive}
                    aria-current={isActive ? 'page' : undefined}
                    className="terra-rail-item shrink-0 flex flex-col items-center gap-1 px-3 pt-1.5 pb-2 text-[11px] font-semibold cursor-pointer"
                  >
                    <span className="relative">
                      <Icon className="w-5 h-5" />
                      {item.badge > 0 && (
                        <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#B65148] text-white text-[9px] font-bold flex items-center justify-center terra-tabular">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </header>

          {/* DYNAMIC MODULE CONTENT */}
          <main key={activeTab} className="terra-animate-in flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto space-y-6 pb-24 lg:pb-32 lg:pb-36 lg:pb-8 relative z-10">

            {/* ============================================================== */}
            {/* MODULE 1: STATISTIK UTAMA + JADUAL BULAN SEMASA AUTO-SLIDE     */}
            {/* ============================================================== */}
            {activeTab === 'dashboard' && (
              <div className={`takwim-dashboard-mobile space-y-4 sm:space-y-5 ${
                introStage === 'loading' || introStage === 'docking'
                  ? 'takwim-utama-pre'
                  : introStage === 'revealing'
                  ? 'takwim-utama-reveal'
                  : 'terra-animate-in'
              }`}>
                {/* 1. Bar Ringkas Atas + Rancang Transparent Bersepadu Search & Menu Sekeliling (Mobile Utama) */}
                <div className="flex flex-col items-center lg:flex-row lg:items-center lg:justify-between gap-3">
                  <div className="hidden lg:block min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7C4A2D] dark:text-[#C98A55] truncate">
                      {currentState.name} • Kumpulan {currentState.group}
                    </p>
                    <h1 className="text-lg sm:text-xl font-extrabold tracking-tight truncate" style={{ color: 'var(--terra-text)' }}>
                      Ringkasan & Jadual
                    </h1>
                  </div>

                  {/* Mobile Utama: Satu bubble transparent menyatukan Rancang (tanpa pensel) + Search; menu muncul rapat sekeliling bubble Rancang */}
                  <div
                    className={`lg:hidden w-full flex flex-col items-center transition-all duration-300 ${
                      quickAddOpen ? 'my-16' : 'my-1'
                    }`}
                  >
                    <div className="relative z-30 inline-flex items-center justify-center">
                      {/* Pill Bersepadu: Rancang | Search (Transparent + Shadow Bawah Premium) */}
                      <div
                        className="takwim-rancang-transparent relative z-20 inline-flex items-center rounded-full"
                        style={{ color: 'var(--terra-text)' }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setMobileSearchOpen(false);
                            setQuickAddOpen((prev) => !prev);
                          }}
                          aria-expanded={quickAddOpen}
                          className="pl-6 pr-4 py-2.5 text-[14px] font-bold tracking-[-0.015em] rounded-l-full active:scale-95 transition cursor-pointer"
                        >
                          Rancang
                        </button>

                        <span className="h-5 w-px bg-[#8C4730]/20 dark:bg-[#DF9B80]/25 shrink-0" aria-hidden="true" />

                        <button
                          type="button"
                          onClick={() => {
                            setQuickAddOpen(false);
                            setMobileSearchOpen((prev) => !prev);
                          }}
                          aria-label="Cari jadual, cuti atau penerbangan"
                          className="pl-3.5 pr-4 py-2.5 rounded-r-full inline-flex items-center justify-center active:scale-95 transition cursor-pointer"
                        >
                          {mobileSearchOpen ? (
                            <X className="w-4 h-4 text-[#B65148] dark:text-[#DF9B80]" />
                          ) : (
                            <Search className="w-4 h-4 text-[#8C4730] dark:text-[#DF9B80]" />
                          )}
                        </button>
                      </div>

                      {/* Pecahan Menu Muncul Sekeliling Bubble Rancang (Rapat, Ada Besar Ada Kecil; Tekan Rancang Baru Tutup) */}
                      {quickAddOpen &&
                        [
                          {
                            label: 'Acara',
                            icon: CalendarIcon,
                            accent: '#7C4A2D',
                            sizeClass: 'w-[66px] h-[66px]',
                            iconBoxClass: 'w-7 h-7',
                            iconClass: 'w-4 h-4',
                            textClass: 'text-[10px]',
                            tx: '-50px',
                            ty: '-64px',
                            onClick: () => { setQuickAddOpen(false); setEventModal({ open: true, data: null }); },
                          },
                          {
                            label: 'Flight',
                            icon: Plane,
                            accent: '#CB8654',
                            sizeClass: 'w-[52px] h-[52px]',
                            iconBoxClass: 'w-6 h-6',
                            iconClass: 'w-3.5 h-3.5',
                            textClass: 'text-[9px]',
                            tx: '50px',
                            ty: '-56px',
                            onClick: () => { setQuickAddOpen(false); setFlightModal({ open: true, data: null }); },
                          },
                          {
                            label: 'Percutian',
                            icon: Palmtree,
                            accent: '#7E8E64',
                            sizeClass: 'w-[66px] h-[66px]',
                            iconBoxClass: 'w-7 h-7',
                            iconClass: 'w-4 h-4',
                            textClass: 'text-[10px]',
                            tx: '88px',
                            ty: '60px',
                            onClick: () => { setQuickAddOpen(false); setVacationModal({ open: true, data: null }); },
                          },
                          {
                            label: 'Ingat',
                            icon: Bell,
                            accent: '#B65148',
                            sizeClass: 'w-[52px] h-[52px]',
                            iconBoxClass: 'w-6 h-6',
                            iconClass: 'w-3.5 h-3.5',
                            textClass: 'text-[9px]',
                            tx: '0px',
                            ty: '62px',
                            onClick: () => { setQuickAddOpen(false); setReminderModal({ open: true }); },
                          },
                          {
                            label: 'Cuti',
                            icon: Search,
                            accent: '#CB8654',
                            sizeClass: 'w-[58px] h-[58px]',
                            iconBoxClass: 'w-6 h-6',
                            iconClass: 'w-3.5 h-3.5',
                            textClass: 'text-[9.5px]',
                            tx: '-86px',
                            ty: '56px',
                            onClick: () => { setQuickAddOpen(false); setActiveTab('holidays'); setHolidaySubTab('checker'); },
                          },
                        ].map((item, idx) => {
                          const OrbitIcon = item.icon;
                          return (
                            <button
                              key={item.label}
                              type="button"
                              onClick={item.onClick}
                              style={
                                {
                                  '--tx': item.tx,
                                  '--ty': item.ty,
                                  animationDelay: `${idx * 40}ms`,
                                } as React.CSSProperties
                              }
                              className={`takwim-orbit-bubble takwim-mobile-translucent absolute z-10 ${item.sizeClass} rounded-full flex flex-col items-center justify-center gap-0.5 p-1 active:scale-90 transition cursor-pointer`}
                            >
                              <span
                                className={`${item.iconBoxClass} rounded-full inline-flex items-center justify-center shrink-0`}
                                style={{ backgroundColor: `${item.accent}22`, color: item.accent }}
                              >
                                <OrbitIcon className={item.iconClass} />
                              </span>
                              <span
                                className={`${item.textClass} font-bold leading-none tracking-tight`}
                                style={{ color: 'var(--terra-text)' }}
                              >
                                {item.label}
                              </span>
                            </button>
                          );
                        })}
                    </div>

                    {/* Bar Carian apabila ikon Search ditekan */}
                    {mobileSearchOpen && (
                      <div className="w-full max-w-sm mt-3 z-30 terra-animate-in">
                        <div className="takwim-mobile-translucent rounded-2xl px-3.5 py-2 flex items-center gap-2">
                          <Search className="w-4 h-4 text-[#8C4730] dark:text-[#DF9B80] shrink-0" />
                          <input
                            type="text"
                            autoFocus
                            value={globalSearch}
                            onChange={(e) => setGlobalSearch(e.target.value)}
                            placeholder="Cari cuti, acara, flight..."
                            className="w-full bg-transparent border-0 p-0 text-xs font-medium focus:outline-none focus:ring-0"
                            style={{ backgroundColor: 'transparent', boxShadow: 'none' }}
                          />
                          {globalSearch && (
                            <button
                              type="button"
                              onClick={() => setGlobalSearch('')}
                              className="text-[11px] font-semibold opacity-70 cursor-pointer"
                            >
                              Padam
                            </button>
                          )}
                        </div>

                        {searchResults.length > 0 && (
                          <div className="takwim-mobile-translucent mt-2 rounded-2xl p-1.5 divide-y divide-black/5 dark:divide-white/10">
                            {searchResults.map((res) => (
                              <button
                                key={res.id}
                                type="button"
                                onClick={() => {
                                  setDayDrawerDate(res.startDate);
                                  setGlobalSearch('');
                                  setMobileSearchOpen(false);
                                }}
                                className="w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2 active:bg-black/5 dark:active:bg-white/5 cursor-pointer"
                              >
                                <div className="min-w-0">
                                  <p className="text-xs font-bold truncate" style={{ color: 'var(--terra-text)' }}>
                                    {res.title}
                                  </p>
                                  <p className="text-[10px]" style={{ color: 'var(--terra-muted)' }}>
                                    {formatDisplayDate(res.startDate)} • {res.category}
                                  </p>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Desktop: kekal butang Tambah asal */}
                  <div className="hidden lg:flex items-center gap-2 shrink-0">
                    <TerraDigitalClock compact displayYear={selectedYear} />

                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setQuickAddOpen(!quickAddOpen)}
                        className="px-3.5 py-2 rounded-full bg-[#7C4A2D] hover:bg-[#683C23] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Tambah</span>
                      </button>

                      {quickAddOpen && (
                        <>
                          <div className="fixed inset-0 z-30" onClick={() => setQuickAddOpen(false)} />
                          <div
                            className="terra-card terra-modal-in absolute right-0 mt-2 w-52 p-1.5 z-40 shadow-xl"
                            style={{ backgroundColor: 'var(--terra-surface)' }}
                          >
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setEventModal({ open: true, data: null }); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <CalendarIcon className="w-3.5 h-3.5 text-[#7C4A2D]" /> Acara Baharu
                            </button>
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setFlightModal({ open: true, data: null }); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <Plane className="w-3.5 h-3.5 text-[#CB8654]" /> Penerbangan
                            </button>
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setVacationModal({ open: true, data: null }); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <Palmtree className="w-3.5 h-3.5 text-[#7E8E64]" /> Pelan Percutian
                            </button>
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setReminderModal({ open: true }); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <Bell className="w-3.5 h-3.5 text-[#B65148]" /> Peringatan
                            </button>
                            <div className="my-1 border-t" style={{ borderColor: 'var(--terra-border)' }} />
                            <button
                              type="button"
                              onClick={() => { setQuickAddOpen(false); setActiveTab('holidays'); setHolidaySubTab('checker'); }}
                              className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
                            >
                              <Search className="w-3.5 h-3.5 text-[#CB8654]" /> Semak Status Cuti
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Amaran Pertindihan (jika wujud) */}
                {conflicts.length > 0 && (
                  <div
                    onClick={() => setActiveTab('reminders')}
                    className="terra-card px-4 py-2.5 flex items-center justify-between gap-3 border-l-4 cursor-pointer"
                    style={{ borderLeftColor: '#CB8654' }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <AlertTriangle className="w-4 h-4 text-[#CB8654] shrink-0" />
                      <p className="text-xs font-semibold truncate">
                        {conflicts.length} pertindihan jadual — {conflicts[0].suggestion}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setActiveTab('reminders'); }}
                      className="hidden lg:inline-flex text-xs font-bold text-[#7C4A2D] dark:text-[#DF9B80] shrink-0 cursor-pointer"
                    >
                      Semak
                    </button>
                  </div>
                )}

                {/* 2. KEKALKAN 4 KAD STATISTIK DI HADAPAN */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    {
                      label: 'Hari Persekolahan',
                      val: remainingSchoolDays2027,
                      sub: `Kumpulan ${currentState.group} • KPM`,
                      icon: GraduationCap,
                      accent: '#7C4A2D',
                      tab: 'academic',
                    },
                    {
                      label: 'Cuti Negeri',
                      val: stateHolidaysForYear.length,
                      sub: currentState.name,
                      icon: Flag,
                      accent: '#CB8654',
                      tab: 'holidays',
                    },
                    {
                      label: 'Penerbangan',
                      val: flights.length,
                      sub: `${vacations.length} pelan percutian`,
                      icon: Plane,
                      accent: '#7E8E64',
                      tab: 'flights',
                    },
                    {
                      label: 'Peringatan Aktif',
                      val: reminders.filter(r => !r.read).length,
                      sub: 'Belum diselesaikan',
                      icon: Bell,
                      accent: '#B65148',
                      tab: 'reminders',
                    },
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <button
                        key={stat.label}
                        type="button"
                        onClick={() => setActiveTab(stat.tab)}
                        className="terra-card p-3.5 sm:p-4 text-left hover:border-[#7C4A2D]/50 transition group cursor-pointer"
                      >
                        {/* Mobile: Nombor & Word dirapatkan, Logo besar */}
                        <div className="lg:hidden flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="takwim-sf-display text-[36px] font-bold tracking-[-0.035em] terra-tabular leading-none" style={{ color: 'var(--terra-text)' }}>
                              <AnimatedStatNumber value={introDone ? (Number(stat.val) || 0) : 0} />
                            </p>
                            <p className="text-[12px] font-semibold tracking-[-0.01em] mt-1 leading-tight truncate" style={{ color: 'var(--terra-text-secondary)' }}>
                              {stat.label}
                            </p>
                          </div>
                          <span
                            className="w-12 h-12 rounded-2xl inline-flex items-center justify-center shrink-0 transition-transform group-active:scale-95"
                            style={{ backgroundColor: `${stat.accent}1A`, color: stat.accent }}
                          >
                            <Icon className="w-6 h-6" />
                          </span>
                        </div>

                        {/* Desktop: Susunan asal dikekalkan */}
                        <div className="hidden lg:block">
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="text-[11px] font-semibold truncate" style={{ color: 'var(--terra-muted)' }}>
                              {stat.label}
                            </span>
                            <span
                              className="w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0"
                              style={{ backgroundColor: `${stat.accent}18`, color: stat.accent }}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                          </div>
                          <p className="text-3xl font-extrabold tracking-tight terra-tabular leading-none" style={{ color: 'var(--terra-text)' }}>
                            {stat.val}
                          </p>
                          <p className="text-[11px] mt-1.5 truncate" style={{ color: 'var(--terra-muted)' }}>
                            {stat.sub}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Jalur Ringkas Tarikh Gaji Seterusnya (SPANM) */}
                {showPaydays && nextPayday && (
                  <div
                    onClick={() => setDayDrawerDate(nextPayday.date)}
                    className="terra-card px-4 py-3 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-[#5B7C6A]/15 text-[#5B7C6A] inline-flex items-center justify-center shrink-0">
                        <Banknote className="w-5 h-5 lg:hidden" /><Wallet className="w-4 h-4 hidden lg:block" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--terra-muted)' }}>
                          Tarikh Gaji Seterusnya<span className="hidden lg:inline"> (SPANM)</span>
                        </p>
                        <p className="text-xs sm:text-sm font-bold truncate terra-tabular" style={{ color: 'var(--terra-text)' }}>
                          {formatDisplayDate(nextPayday.date)} ({nextPayday.month})
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setDayDrawerDate(nextPayday.date); }}
                      className="hidden lg:inline-flex text-xs font-bold text-[#7C4A2D] dark:text-[#DF9B80] shrink-0 cursor-pointer"
                    >
                      Lihat
                    </button>
                  </div>
                )}

                {/* 3. JADUAL BULAN SEMASA — AUTO SLIDE DOWN POPUP */}
                <CurrentMonthAutoFeed
                  items={masterItems}
                  todayISO={todayISO}
                  selectedYear={selectedYear}
                  categories={CATEGORIES}
                  onSelectDate={(iso) => setDayDrawerDate(iso)}
                  onOpenCalendar={() => setActiveTab('calendar')}
                  onAddEvent={() => setEventModal({ open: true, data: null })}
                />
              </div>
            )}

            {/* MODULE 2: INTERACTIVE MASTER CALENDAR                          */}
            {/* ============================================================== */}
            {activeTab === 'calendar' && (() => {
              const prevPreviewDate = new Date(calCursor);
              const nextPreviewDate = new Date(calCursor);
              if (calView === 'yearly') {
                prevPreviewDate.setFullYear(prevPreviewDate.getFullYear() - 1);
                nextPreviewDate.setFullYear(nextPreviewDate.getFullYear() + 1);
              } else if (calView === 'daily') {
                prevPreviewDate.setDate(prevPreviewDate.getDate() - 1);
                nextPreviewDate.setDate(nextPreviewDate.getDate() + 1);
              } else if (calView === 'weekly') {
                prevPreviewDate.setDate(prevPreviewDate.getDate() - 7);
                nextPreviewDate.setDate(nextPreviewDate.getDate() + 7);
              } else {
                prevPreviewDate.setMonth(prevPreviewDate.getMonth() - 1, 1);
                nextPreviewDate.setMonth(nextPreviewDate.getMonth() + 1, 1);
              }

              const currentCalTitle =
                calView === 'yearly'
                  ? `${calCursor.getFullYear()}`
                  : calView === 'daily'
                  ? formatDisplayDate(formatDateISO(calCursor))
                  : `${MONTH_NAMES[calCursor.getMonth()]} ${calCursor.getFullYear()}`;

              const prevCalHint =
                calView === 'yearly'
                  ? `${prevPreviewDate.getFullYear()}`
                  : calView === 'daily'
                  ? `${prevPreviewDate.getDate()} ${MONTH_NAMES[prevPreviewDate.getMonth()].slice(0, 3)}`
                  : MONTH_NAMES[prevPreviewDate.getMonth()].slice(0, 3);

              const nextCalHint =
                calView === 'yearly'
                  ? `${nextPreviewDate.getFullYear()}`
                  : calView === 'daily'
                  ? `${nextPreviewDate.getDate()} ${MONTH_NAMES[nextPreviewDate.getMonth()].slice(0, 3)}`
                  : MONTH_NAMES[nextPreviewDate.getMonth()].slice(0, 3);

              const CAL_VIEW_OPTIONS = [
                { id: 'monthly', label: 'Bulanan' },
                { id: 'weekly', label: 'Mingguan' },
                { id: 'daily', label: 'Harian' },
                { id: 'yearly', label: 'Tahunan' },
                { id: 'agenda', label: 'Agenda' },
              ];

              const LEGEND_GROUPS = [
                {
                  label: 'Cuti Umum',
                  fullClass: 'bg-[#B65148] text-white border-[#9B3E36]',
                  cats: ['Public Holiday'],
                },
                {
                  label: 'Cuti Negeri',
                  fullClass: 'bg-[#CB8654] text-white border-[#B06F40]',
                  cats: ['State Holiday'],
                },
                {
                  label: 'Cuti Sekolah',
                  fullClass: 'bg-[#5B7C6A] text-white border-[#476454]',
                  cats: ['School Holiday', 'KPM Additional Holiday'],
                },
                {
                  label: 'Gaji',
                  fullClass: 'bg-[#16A34A] text-white border-[#15803D]',
                  cats: ['Payday'],
                },
                {
                  label: 'Acara',
                  fullClass: 'bg-[#7C4A2D] text-white border-[#633921]',
                  cats: ['Academic', 'School Events', 'Examination', 'Meeting', 'Personal', 'Flight', 'Vacation', 'Others'],
                },
              ];

              const SUB_CAT_FULL_STYLES: Record<string, string> = {
                'Public Holiday': 'bg-[#B65148] text-white border-[#9B3E36]',
                'State Holiday': 'bg-[#CB8654] text-white border-[#B06F40]',
                'School Holiday': 'bg-[#5B7C6A] text-white border-[#476454]',
                'KPM Additional Holiday': 'bg-[#0D9488] text-white border-[#0F766E]',
                'Payday': 'bg-[#16A34A] text-white border-[#15803D]',
                'Academic': 'bg-[#7C4A2D] text-white border-[#633921]',
                'School Events': 'bg-[#4F46E5] text-white border-[#4338CA]',
                'Examination': 'bg-[#DC2626] text-white border-[#B91C1C]',
                'Meeting': 'bg-[#D97706] text-white border-[#B45309]',
                'Personal': 'bg-[#475569] text-white border-[#334155]',
                'Flight': 'bg-[#0284C7] text-white border-[#0369A1]',
                'Vacation': 'bg-[#9333EA] text-white border-[#7E22CE]',
                'Others': 'bg-[#64748B] text-white border-[#475569]',
              };

              return (
                <div className="space-y-4">
                  {/* ========================================================== */}
                  {/* PAPARAN TELEFON (< 1024px): Apple Clear Translucent Slide   */}
                  {/* Bubble (Januari 2027 di tengah) + Bubble "+ Acara" Tengah  */}
                  {/* ========================================================== */}
                  <div className="lg:hidden flex flex-col items-center gap-2.5 pt-1">
                    {/* Baris Atas: Slide Bubble Pemilihan Bulan + Ikon Bulat "+" di Atas Kanan */}
                    <div className="w-full max-w-[390px] flex items-center gap-2">
                      {/* 1. Slide Bubble Translucent Clear Apple UI/UX */}
                      <div
                        onTouchStart={handleCalBubbleTouchStart}
                        onTouchMove={handleCalBubbleTouchMove}
                        onTouchEnd={handleCalBubbleTouchEnd}
                        style={{
                          transform: `translate3d(${(calSwipeOffset * 0.34).toFixed(1)}px, 0, 0)`,
                        }}
                        className="takwim-cal-slide-bubble flex-1 min-w-0 rounded-full px-1.5 py-1.5 flex items-center justify-between select-none touch-pan-y"
                        aria-label="Leret kiri atau kanan untuk tukar bulan"
                      >
                        <button
                          type="button"
                          onClick={() => stepCalendarCursor('prev')}
                          aria-label="Bulan sebelumnya"
                          className="inline-flex items-center gap-0.5 px-2 py-1.5 rounded-full text-[11px] font-semibold text-[#6E6E73] dark:text-[#A1A1AA] hover:text-[#1D1D1F] dark:hover:text-white active:scale-95 transition cursor-pointer shrink-0"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                          <span>{prevCalHint}</span>
                        </button>

                        <div className="flex-1 min-w-0 px-0.5 text-center overflow-hidden">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCalPickerYear(calCursor.getFullYear());
                              setCalPickerOpen((prev) => !prev);
                            }}
                            aria-expanded={calPickerOpen}
                            aria-label="Pilih bulan dan tahun"
                            className="inline-flex items-center justify-center gap-1 max-w-full px-2 py-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition cursor-pointer"
                          >
                            <h2
                              key={`${calView}-${calCursor.getFullYear()}-${calCursor.getMonth()}-${calCursor.getDate()}`}
                              className={`takwim-sf-display text-[16px] font-bold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate ${
                                calSlideDir === 'next'
                                  ? 'takwim-cal-slide-next'
                                  : calSlideDir === 'prev'
                                  ? 'takwim-cal-slide-prev'
                                  : ''
                              }`}
                            >
                              {currentCalTitle}
                            </h2>
                            <ChevronDown
                              className={`w-3.5 h-3.5 shrink-0 text-[#8C4730] dark:text-[#DF9B80] transition-transform duration-200 ${
                                calPickerOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => stepCalendarCursor('next')}
                          aria-label="Bulan seterusnya"
                          className="inline-flex items-center gap-0.5 px-2 py-1.5 rounded-full text-[11px] font-semibold text-[#6E6E73] dark:text-[#A1A1AA] hover:text-[#1D1D1F] dark:hover:text-white active:scale-95 transition cursor-pointer shrink-0"
                        >
                          <span>{nextCalHint}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* 2. Ikon Bulat "+" Kecil di Atas Kanan Pemilihan Bulan */}
                      <button
                        type="button"
                        onClick={() => setEventModal({ open: true, data: null })}
                        aria-label="Tambah Acara"
                        title="Tambah Acara"
                        style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
                        className="w-10 h-10 shrink-0 rounded-full inline-flex items-center justify-center shadow-[0_10px_20px_-8px_rgba(182,81,72,0.65)] active:scale-92 transition cursor-pointer"
                      >
                        <Plus className="w-5 h-5 stroke-[2.5]" />
                      </button>
                    </div>

                    {/* Pemilih Tahun & Bulan Gaya Apple (buka apabila Januari 2027 ditekan) */}
                    {calPickerOpen && (
                      <div className="takwim-cal-picker-card w-full max-w-[390px] rounded-[24px] p-3.5 space-y-3 terra-animate-in">
                        <div className="flex items-center justify-between gap-1.5">
                          <button
                            type="button"
                            onClick={() => setCalPickerYear((y) => y - 1)}
                            aria-label="Tahun sebelumnya"
                            className="p-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer shrink-0"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <div className="flex items-center gap-1 overflow-x-auto terra-no-scrollbar py-0.5">
                            {[calPickerYear - 2, calPickerYear - 1, calPickerYear, calPickerYear + 1, calPickerYear + 2].map((yr) => (
                              <button
                                key={yr}
                                type="button"
                                onClick={() => setCalPickerYear(yr)}
                                className={`px-2.5 py-1 rounded-full text-[12px] font-bold terra-tabular transition cursor-pointer shrink-0 ${
                                  calPickerYear === yr
                                    ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-xs'
                                    : 'text-[#6E6E73] dark:text-[#9BA1AE] hover:bg-black/5 dark:hover:bg-white/10'
                                }`}
                              >
                                {yr}
                              </button>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setCalPickerYear((y) => y + 1)}
                            aria-label="Tahun seterusnya"
                            className="p-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer shrink-0"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-4 gap-1.5">
                          {MONTH_NAMES.map((mName, mIdx) => {
                            const isSelected = calCursor.getFullYear() === calPickerYear && calCursor.getMonth() === mIdx;
                            return (
                              <button
                                key={mName}
                                type="button"
                                onClick={() => selectCalendarMonthYear(calPickerYear, mIdx)}
                                className={`py-2 rounded-2xl text-[12px] font-bold transition cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#B65148] text-white shadow-sm'
                                    : 'bg-white/60 dark:bg-[#272A32]/75 text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-white dark:hover:bg-[#323642]'
                                }`}
                              >
                                {mName.slice(0, 3)}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Penukar Paparan Kalendar Kompak (Translucent Clear Pill) */}
                    <div className="takwim-cal-slide-bubble inline-flex items-center p-1 rounded-full max-w-full overflow-x-auto terra-no-scrollbar">
                      {CAL_VIEW_OPTIONS.map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setCalView(v.id)}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
                            calView === v.id
                              ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F] shadow-xs'
                              : 'text-[#6E6E73] dark:text-[#9BA1AE]'
                          }`}
                        >
                          {v.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ========================================================== */}
                  {/* PAPARAN DESKTOP (>= 1024px): Dikekalkan Kemas Seperti Asal  */}
                  {/* ========================================================== */}
                  <div className="hidden lg:flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB]/80 dark:border-[#2E323C] shadow-sm">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => stepCalendarCursor('prev')}
                        className="p-2 rounded-xl hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCalPickerYear(calCursor.getFullYear());
                          setCalPickerOpen((prev) => !prev);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 min-w-[180px] px-3 py-1.5 rounded-xl hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] transition cursor-pointer"
                      >
                        <h2 className="text-base sm:text-lg font-bold">{currentCalTitle}</h2>
                        <ChevronDown className={`w-4 h-4 text-[#8C4730] dark:text-[#DF9B80] transition-transform ${calPickerOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <button
                        onClick={() => stepCalendarCursor('next')}
                        className="p-2 rounded-xl hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* 5 Calendar Views Switcher */}
                    <div className="flex items-center bg-[#F2F3F6] dark:bg-[#272A32] p-1 rounded-xl">
                      {['monthly', 'weekly', 'daily', 'yearly', 'agenda'].map(v => (
                        <button
                          key={v}
                          onClick={() => setCalView(v)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                            calView === v ? 'bg-white dark:bg-[#F2F3F6] text-[#B65148] shadow-sm' : 'text-[#6E727A]'
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>

                    <button onClick={() => setEventModal({ open: true, data: null })} className="px-4 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                      <Plus className="w-4 h-4" /> Tambah Acara
                    </button>
                  </div>

                  {calPickerOpen && (
                    <div className="hidden lg:block takwim-cal-picker-card rounded-2xl p-4 space-y-3 terra-animate-in">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <button type="button" onClick={() => setCalPickerYear((y) => y - 1)} className="p-1.5 rounded-full bg-black/5 dark:bg-white/10 cursor-pointer"><ChevronLeft className="w-4 h-4" /></button>
                          {[calPickerYear - 2, calPickerYear - 1, calPickerYear, calPickerYear + 1, calPickerYear + 2].map((yr) => (
                            <button
                              key={yr}
                              type="button"
                              onClick={() => setCalPickerYear(yr)}
                              className={`px-3 py-1 rounded-full text-xs font-bold terra-tabular cursor-pointer ${
                                calPickerYear === yr ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#1D1D1F]' : 'text-[#6E6E73] dark:text-[#9BA1AE]'
                              }`}
                            >
                              {yr}
                            </button>
                          ))}
                          <button type="button" onClick={() => setCalPickerYear((y) => y + 1)} className="p-1.5 rounded-full bg-black/5 dark:bg-white/10 cursor-pointer"><ChevronRight className="w-4 h-4" /></button>
                        </div>
                        <button type="button" onClick={() => setCalPickerOpen(false)} className="text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer">Tutup</button>
                      </div>
                      <div className="grid grid-cols-6 gap-2">
                        {MONTH_NAMES.map((mName, mIdx) => {
                          const isSelected = calCursor.getFullYear() === calPickerYear && calCursor.getMonth() === mIdx;
                          return (
                            <button
                              key={mName}
                              type="button"
                              onClick={() => selectCalendarMonthYear(calPickerYear, mIdx)}
                              className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                                isSelected ? 'bg-[#B65148] text-white shadow-sm' : 'bg-white/70 dark:bg-[#272A32] hover:bg-white dark:hover:bg-[#323642]'
                              }`}
                            >
                              {mName}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* ========================================================== */}
                  {/* 4. KALENDAR BULANAN — WARNAAKAN KESELURUHAN PETAK HARI     */}
                  {/* ========================================================== */}
                  {calView === 'monthly' && (() => {
                    const year = calCursor.getFullYear();
                    const month = calCursor.getMonth();
                    const firstDay = new Date(year, month, 1).getDay();
                    const daysInMonth = new Date(year, month + 1, 0).getDate();
                    const cells = [];
                    for (let i = 0; i < firstDay; i++) cells.push(null);
                    for (let d = 1; d <= daysInMonth; d++) cells.push(formatDateISO(new Date(year, month, d)));

                    const EVENT_CATS = new Set(['Academic', 'School Events', 'Examination', 'Meeting', 'Personal', 'Flight', 'Vacation', 'Others']);

                    return (
                      <div
                        onTouchStart={handleCalBubbleTouchStart}
                        onTouchMove={handleCalBubbleTouchMove}
                        onTouchEnd={handleCalBubbleTouchEnd}
                        className="bg-white dark:bg-[#1E2026] rounded-2xl border border-[#E5E7EB]/80 dark:border-[#2E323C] overflow-hidden shadow-sm"
                      >
                        <div className="grid grid-cols-7 border-b border-[#E5E7EB] dark:border-[#2E323C] bg-[#F4F5F7] dark:bg-[#272A32]/75">
                          {DAY_SHORT.map((d, idx) => (
                            <div key={d} className={`py-2.5 text-center text-xs font-bold ${currentState.weekend.includes(idx) ? 'text-rose-500' : 'text-[#6E727A]'}`}>
                              {d}
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 auto-rows-fr">
                          {cells.map((iso, idx) => {
                            if (!iso) return <div key={`empty-${idx}`} className="min-h-[78px] sm:min-h-[96px] border-b border-r border-[#E5E7EB] dark:border-[#2E323C]/60 bg-[#F4F5F7]/40 dark:bg-[#1E2026]/40" />;
                            const dayItems = masterItems.filter(it => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate));
                            const isWknd = currentState.weekend.includes(getDayOfWeek(iso));
                            const dayNum = Number(iso.split('-')[2]);

                            const hasPublicHol = dayItems.some(it => it.category === 'Public Holiday');
                            const hasStateHol = dayItems.some(it => it.category === 'State Holiday');
                            const hasSchoolHol = dayItems.some(it => it.category === 'School Holiday' || it.category === 'KPM Additional Holiday');
                            const hasPayday = dayItems.some(it => it.category === 'Payday');
                            const hasEvent = dayItems.some(it => EVENT_CATS.has(it.category));
                            const isColoredDay = hasPublicHol || hasStateHol || hasSchoolHol || hasPayday || hasEvent;

                            const fullCellClass = hasPublicHol
                              ? 'bg-[#B65148] text-white hover:brightness-95'
                              : hasStateHol
                              ? 'bg-[#CB8654] text-white hover:brightness-95'
                              : hasSchoolHol
                              ? 'bg-[#5B7C6A] text-white hover:brightness-95'
                              : hasPayday
                              ? 'bg-[#16A34A] text-white hover:brightness-95'
                              : hasEvent
                              ? 'bg-[#7C4A2D] text-white hover:brightness-95'
                              : isWknd
                              ? 'bg-[#F4F5F7]/70 dark:bg-[#272A32]/20 hover:bg-[#F2F3F6]/40 dark:hover:bg-[#B65148]/12'
                              : 'hover:bg-[#F2F3F6]/40 dark:hover:bg-[#B65148]/12';

                            const todayRingClass =
                              iso === todayISO && isColoredDay
                                ? 'ring-2 ring-inset ring-white dark:ring-[#F4F5F7]'
                                : '';

                            return (
                              <div
                                key={iso}
                                onClick={() => setDayDrawerDate(iso)}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => handleDropOnDate(iso)}
                                className={`min-h-[78px] sm:min-h-[100px] p-1 sm:p-1.5 border-b border-r border-[#E5E7EB]/70 dark:border-[#2E323C]/60 cursor-pointer transition ${fullCellClass} ${todayRingClass}`}
                              >
                                <div className="flex items-center justify-between mb-1">
                                  <span
                                    className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full ${
                                      iso === todayISO
                                        ? isColoredDay
                                          ? 'bg-white text-[#1D1D1F] shadow-xs'
                                          : 'bg-[#B65148] text-white'
                                        : isColoredDay
                                        ? 'text-white'
                                        : isWknd
                                        ? 'text-rose-500'
                                        : ''
                                    }`}
                                  >
                                    {dayNum}
                                  </span>
                                  {dayItems.length > 2 && (
                                    <span className={`text-[9px] font-bold ${isColoredDay ? 'text-white/90' : 'text-[#868B94]'}`}>
                                      +{dayItems.length - 2}
                                    </span>
                                  )}
                                </div>
                                <div className="space-y-0.5 sm:space-y-1">
                                  {dayItems.slice(0, 2).map(it => (
                                    <div
                                      key={it.id}
                                      draggable={!it.readonly}
                                      onDragStart={() => !it.readonly && setDraggedEventId(it.id)}
                                      className={`text-[9.5px] sm:text-[10px] font-semibold px-1 sm:px-1.5 py-0.5 rounded truncate ${
                                        isColoredDay
                                          ? 'bg-black/18 text-white backdrop-blur-[2px]'
                                          : CATEGORIES[it.category]?.bg || ''
                                      }`}
                                      title={it.title}
                                    >
                                      {it.title}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                  {/* WEEKLY VIEW */}
                  {calView === 'weekly' && (() => {
                    const startOfWeek = new Date(calCursor);
                    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
                    const days = Array.from({ length: 7 }, (_, i) => {
                      const d = new Date(startOfWeek);
                      d.setDate(d.getDate() + i);
                      return formatDateISO(d);
                    });
                    return (
                      <div className="grid grid-cols-1 md:grid-cols-7 gap-2.5">
                        {days.map(iso => {
                          const dayItems = masterItems.filter(it => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate));
                          return (
                            <div key={iso} onClick={() => setDayDrawerDate(iso)} className="bg-white dark:bg-[#1E2026] rounded-2xl p-3 border border-[#E5E7EB] dark:border-[#2E323C] min-h-[240px] cursor-pointer hover:border-[#B65148]">
                              <p className="text-xs font-bold text-[#6E727A]">{DAY_SHORT[getDayOfWeek(iso)]}</p>
                              <p className="text-lg font-black mb-2">{Number(iso.split('-')[2])}</p>
                              <div className="space-y-1.5">
                                {dayItems.map(it => (
                                  <div key={it.id} className={`p-1.5 rounded-lg text-[11px] font-semibold ${CATEGORIES[it.category]?.bg || ''}`}>
                                    {it.title}
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}

                  {/* DAILY VIEW — SUSUN IKUT MASA & JAM + APPLE TIME TILE KIRI */}
                  {calView === 'daily' && (() => {
                    const iso = formatDateISO(calCursor);
                    const dayItems = sortItemsByTime(
                      masterItems.filter(
                        (it) => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate)
                      )
                    );

                    return (
                      <div
                        onTouchStart={handleCalBubbleTouchStart}
                        onTouchMove={handleCalBubbleTouchMove}
                        onTouchEnd={handleCalBubbleTouchEnd}
                        className="space-y-3"
                      >
                        {/* Header Harian Ringkas */}
                        <div className="flex items-center justify-between px-1.5">
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8C4730] dark:text-[#DF9B80]">
                              {DAY_SHORT[getDayOfWeek(iso)]}
                            </p>
                            <h3 className="takwim-sf-display text-[17px] font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                              {formatDisplayDate(iso)}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="takwim-agenda-summary px-3 py-1 rounded-full text-[11px] font-bold terra-tabular text-[#4B4F56] dark:text-[#D1D5DB]">
                              <AnimatedStatNumber value={dayItems.length} /> aktiviti
                            </span>
                            <button
                              type="button"
                              onClick={() => setEventModal({ open: true, data: { startDate: iso, endDate: iso } })}
                              style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11.5px] font-bold shadow-sm active:scale-95 transition cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                              <span>Acara</span>
                            </button>
                          </div>
                        </div>

                        {dayItems.length === 0 ? (
                          <div className="takwim-agenda-group rounded-2xl px-5 py-10 text-center space-y-3">
                            <p className="text-sm font-semibold text-[#6E6E73] dark:text-[#9BA1AE]">
                              Tiada jadual pada tarikh ini.
                            </p>
                            <button
                              type="button"
                              onClick={() => setEventModal({ open: true, data: { startDate: iso, endDate: iso } })}
                              style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold shadow-sm active:scale-95 transition cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                              <span>Acara</span>
                            </button>
                          </div>
                        ) : (
                          <div className="takwim-agenda-group rounded-2xl overflow-hidden divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80">
                            {dayItems.map((it) => {
                              const meta = TAKWIM_CATEGORY_META[it.category] || TAKWIM_CATEGORY_META['Others'];
                              const timeMeta = parseItemTimeMeta(it.startTime);
                              const cleanTitle =
                                it.category === 'Payday'
                                  ? it.title.replace(/\s*\([^)]*\)\s*$/, '').trim()
                                  : it.title;
                              const cleanLoc =
                                it.location &&
                                it.location !== currentState.name &&
                                it.location !== 'JANM Malaysia'
                                  ? it.location
                                  : '';
                              const userNote = !it.readonly && it.notes ? it.notes.trim() : '';

                              return (
                                <div
                                  key={it.id}
                                  className="flex items-center gap-3.5 px-3.5 py-3 hover:bg-[#F5F5F7]/75 dark:hover:bg-[#272A32]/65 transition"
                                >
                                  {/* KIRI: Paparan UI/UX Masa Premium Apple */}
                                  <div className="takwim-apple-time-tile w-[64px] shrink-0 rounded-[14px] overflow-hidden text-center select-none">
                                    <div
                                      className={`${meta.headerBg} text-white text-[8.5px] font-extrabold uppercase tracking-[0.09em] py-[3px] leading-none`}
                                    >
                                      {timeMeta.period}
                                    </div>
                                    <div className="bg-white dark:bg-[#242730] py-1.5 px-1">
                                      <div
                                        className={`takwim-sf-display font-bold leading-none terra-tabular ${
                                          timeMeta.isTimed
                                            ? 'text-[15px] text-[#1D1D1F] dark:text-[#F5F5F7]'
                                            : 'text-[11.5px] text-[#6E6E73] dark:text-[#D1D5DB]'
                                        }`}
                                      >
                                        {timeMeta.clock}
                                      </div>
                                      {timeMeta.isTimed && (() => {
                                        const r = getEventTimeRange(it);
                                        return r ? (
                                          <div className="text-[9px] font-semibold terra-tabular text-[#86868B] dark:text-[#9BA1AE] mt-0.5 leading-none">
                                            – {r.endClock}
                                          </div>
                                        ) : null;
                                      })()}
                                    </div>
                                  </div>

                                  {/* KANAN: Deskripsi Ringkas & Premium */}
                                  <div className="flex-1 min-w-0">
                                    <p className="takwim-sf-display text-[14px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                      {cleanTitle}
                                    </p>

                                    <div className="mt-1.5 flex items-center gap-2 min-w-0">
                                      <span
                                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold leading-tight shrink-0 ${meta.pillBg}`}
                                      >
                                        {meta.label}
                                      </span>
                                      {cleanLoc && (
                                        <span className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#9BA1AE] truncate">
                                          {cleanLoc}
                                        </span>
                                      )}
                                    </div>

                                    {userNote && (
                                      <p className="mt-1 text-[11.5px] text-[#6E6E73] dark:text-[#9BA1AE] truncate">
                                        {userNote}
                                      </p>
                                    )}
                                  </div>

                                  {!it.readonly && (
                                    <div className="flex items-center gap-0.5 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => setEventModal({ open: true, data: it })}
                                        aria-label="Edit acara"
                                        className="p-1.5 rounded-full text-[#8C4730] dark:text-[#DF9B80] hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] cursor-pointer"
                                      >
                                        <Edit3 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => deleteEvent(it.id)}
                                        aria-label="Padam acara"
                                        className="p-1.5 rounded-full text-[#B65148] hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* YEARLY VIEW */}
                  {calView === 'yearly' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {MONTH_NAMES.map((mName, mIdx) => {
                        const yr = calCursor.getFullYear();
                        const first = new Date(yr, mIdx, 1).getDay();
                        const totalDays = new Date(yr, mIdx + 1, 0).getDate();
                        const mCells = [...Array(first).fill(null), ...Array.from({ length: totalDays }, (_, i) => i + 1)];
                        return (
                          <div key={mName} className="bg-white dark:bg-[#1E2026] rounded-2xl p-3.5 border border-[#E5E7EB] dark:border-[#2E323C]">
                            <p className="text-xs font-bold text-[#B65148] mb-2">{mName} {yr}</p>
                            <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                              {DAY_SHORT.map(d => <span key={d} className="text-[#868B94] font-semibold">{d[0]}</span>)}
                              {mCells.map((day, i) => {
                                if (!day) return <span key={i} />;
                                const iso = `${yr}-${String(mIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                                const dItems = masterItems.filter(it => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate));
                                const hasPub = dItems.some(it => it.category === 'Public Holiday');
                                const hasSt = dItems.some(it => it.category === 'State Holiday');
                                const hasSch = dItems.some(it => it.category === 'School Holiday' || it.category === 'KPM Additional Holiday');
                                const hasPay = dItems.some(it => it.category === 'Payday');
                                const hasEv = dItems.length > 0 && !hasPub && !hasSt && !hasSch && !hasPay;
                                const miniCellClass = hasPub
                                  ? 'bg-[#B65148] text-white'
                                  : hasSt
                                  ? 'bg-[#CB8654] text-white'
                                  : hasSch
                                  ? 'bg-[#5B7C6A] text-white'
                                  : hasPay
                                  ? 'bg-[#16A34A] text-white'
                                  : hasEv
                                  ? 'bg-[#7C4A2D] text-white'
                                  : 'hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]';
                                return (
                                  <button
                                    key={i}
                                    onClick={() => setDayDrawerDate(iso)}
                                    className={`py-1 rounded-md font-semibold ${miniCellClass}`}
                                  >
                                    {day}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* AGENDA VIEW — SORT IKUT BULAN SAHAJA + MOTION COUNTING (SEKOLAH, CUTI, ACARA) */}
                  {calView === 'agenda' && (() => {
                    const agendaYear = calCursor.getFullYear();
                    const agendaMonth = calCursor.getMonth();
                    const monthStartISO = `${agendaYear}-${String(agendaMonth + 1).padStart(2, '0')}-01`;
                    const monthEndISO = `${agendaYear}-${String(agendaMonth + 1).padStart(2, '0')}-${String(
                      new Date(agendaYear, agendaMonth + 1, 0).getDate()
                    ).padStart(2, '0')}`;

                    const filteredAgenda = masterItems
                      .filter((it) => {
                        if (!activeCategories.includes(it.category)) return false;
                        const itemEnd = it.endDate || it.startDate;
                        return it.startDate <= monthEndISO && itemEnd >= monthStartISO;
                      })
                      .sort((a, b) => {
                        const dateCmp = a.startDate.localeCompare(b.startDate);
                        if (dateCmp !== 0) return dateCmp;
                        const ta = parseItemTimeMeta(a.startTime);
                        const tb = parseItemTimeMeta(b.startTime);
                        if (ta.isTimed !== tb.isTimed) return ta.isTimed ? 1 : -1;
                        return ta.minutes - tb.minutes;
                      });

                    const sekolahCount = filteredAgenda.filter((it) =>
                      ['School Holiday', 'KPM Additional Holiday', 'Academic', 'School Events', 'Examination'].includes(it.category)
                    ).length;
                    const cutiCount = filteredAgenda.filter((it) =>
                      ['Public Holiday', 'State Holiday'].includes(it.category)
                    ).length;
                    const acaraCount = filteredAgenda.filter((it) =>
                      ['Meeting', 'Personal', 'Flight', 'Vacation', 'Others'].includes(it.category)
                    ).length;

                    return (
                      <div
                        onTouchStart={handleCalBubbleTouchStart}
                        onTouchMove={handleCalBubbleTouchMove}
                        onTouchEnd={handleCalBubbleTouchEnd}
                        className="space-y-3.5"
                      >
                        {/* Ringkasan Bulan Semasa: Hanya Sekolah, Cuti & Acara (Motion Counting) */}
                        <div className="takwim-agenda-summary grid grid-cols-3 gap-2 p-2.5 rounded-2xl">
                          {[
                            { label: 'Sekolah', value: sekolahCount, accent: 'text-[#5B7C6A] dark:text-[#A9CEB1]' },
                            { label: 'Cuti', value: cutiCount, accent: 'text-[#B65148] dark:text-[#DF9B80]' },
                            { label: 'Acara', value: acaraCount, accent: 'text-[#7C4A2D] dark:text-[#E6B89C]' },
                          ].map((stat) => (
                            <div key={stat.label} className="text-center py-1.5 rounded-xl bg-white/65 dark:bg-[#272A32]/70">
                              <p className={`takwim-sf-display text-[19px] font-bold leading-none terra-tabular ${stat.accent}`}>
                                <AnimatedStatNumber value={stat.value} />
                              </p>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#9BA1AE] mt-1">
                                {stat.label}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Tajuk Bulan Semasa */}
                        <div className="flex items-center px-1.5">
                          <h3 className="takwim-sf-display text-[12px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE]">
                            {MONTH_NAMES[agendaMonth]} {agendaYear}
                          </h3>
                        </div>

                        {filteredAgenda.length === 0 ? (
                          <div className="takwim-agenda-group rounded-2xl px-5 py-10 text-center">
                            <p className="text-sm font-semibold text-[#6E6E73] dark:text-[#9BA1AE]">
                              Tiada agenda pada {MONTH_NAMES[agendaMonth]} {agendaYear}.
                            </p>
                          </div>
                        ) : (
                          <div className="takwim-agenda-group rounded-2xl overflow-hidden divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80">
                            {filteredAgenda.map((it) => {
                              const parts = it.startDate.split('-');
                              const dayNum = Number(parts[2]);
                              const monthShort = MONTH_NAMES[Number(parts[1]) - 1]?.slice(0, 3).toUpperCase() || '';
                              const weekdayShort = DAY_SHORT[getDayOfWeek(it.startDate)] || '';
                              const meta = TAKWIM_CATEGORY_META[it.category] || TAKWIM_CATEGORY_META['Others'];
                              const rangeMeta = getEventTimeRange(it);

                              const isMultiDay = Boolean(it.endDate && it.endDate !== it.startDate);
                              const spanDays = isMultiDay ? daysBetween(it.startDate, it.endDate) + 1 : 1;
                              const endParts = isMultiDay ? it.endDate.split('-') : null;
                              const endShort = endParts
                                ? `${Number(endParts[2])} ${MONTH_NAMES[Number(endParts[1]) - 1]?.slice(0, 3)}`
                                : '';

                              const cleanTitle =
                                it.category === 'Payday'
                                  ? it.title.replace(/\s*\([^)]*\)\s*$/, '').trim()
                                  : it.title;

                              const compactMeta = isMultiDay
                                ? `hingga ${endShort} · ${spanDays}h`
                                : rangeMeta
                                ? `${rangeMeta.startClock}–${rangeMeta.endClock}`
                                : it.category === 'Payday'
                                ? 'SPANM'
                                : it.location &&
                                  it.location !== currentState.name &&
                                  it.location !== 'JANM Malaysia'
                                ? it.location
                                : '';

                              const isToday = it.startDate === todayISO;

                              return (
                                <button
                                  key={it.id}
                                  type="button"
                                  onClick={() => setDayDrawerDate(it.startDate)}
                                  className="w-full text-left flex items-center gap-3.5 px-3.5 py-3 hover:bg-[#F5F5F7]/85 dark:hover:bg-[#272A32]/70 active:scale-[0.995] transition cursor-pointer"
                                >
                                  {/* KIRI: Paparan Tarikh UI/UX Gaya Apple */}
                                  <div
                                    className={`takwim-apple-date-tile w-[54px] shrink-0 rounded-[14px] overflow-hidden text-center select-none ${
                                      isToday ? 'ring-2 ring-[#B65148] ring-offset-1 dark:ring-offset-[#1E2026]' : ''
                                    }`}
                                  >
                                    <div
                                      className={`${meta.headerBg} text-white text-[9px] font-extrabold uppercase tracking-[0.09em] py-[3px] leading-none`}
                                    >
                                      {monthShort}
                                    </div>
                                    <div className="bg-white dark:bg-[#242730] pt-1.5 pb-1 px-1">
                                      <div className="takwim-sf-display text-[19px] font-bold leading-none terra-tabular text-[#1D1D1F] dark:text-[#F5F5F7]">
                                        {dayNum}
                                      </div>
                                      <div className="text-[9.5px] font-semibold text-[#86868B] dark:text-[#9BA1AE] mt-0.5 leading-none">
                                        {weekdayShort}
                                      </div>
                                    </div>
                                  </div>

                                  {/* KANAN: Deskripsi Ringkas & Berkualiti */}
                                  <div className="flex-1 min-w-0">
                                    <p className="takwim-sf-display text-[14px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                      {cleanTitle}
                                    </p>

                                    <div className="mt-1.5 flex items-center gap-2 min-w-0">
                                      <span
                                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold leading-tight shrink-0 ${meta.pillBg}`}
                                      >
                                        {meta.label}
                                      </span>

                                      {compactMeta && (
                                        <span className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#9BA1AE] truncate terra-tabular">
                                          {compactMeta}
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
                      </div>
                    );
                  })()}
                  {/* ========================================================== */}
                  {/* 3. PETUNJUK — FULL WARNA & DILETAKKAN DI BAHAGIAN BAWAH    */}
                  {/* ========================================================== */}
                  <div className="pt-1 pb-2 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                      {LEGEND_GROUPS.map((group) => {
                        const isOn = group.cats.some((c) => activeCategories.includes(c));
                        return (
                          <button
                            key={group.label}
                            type="button"
                            onClick={() =>
                              setActiveCategories((prev) =>
                                isOn
                                  ? prev.filter((c) => !group.cats.includes(c))
                                  : Array.from(new Set([...prev, ...group.cats]))
                              )
                            }
                            className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-[11.5px] font-bold border shadow-xs transition cursor-pointer ${
                              group.fullClass
                            } ${isOn ? 'opacity-100 scale-100' : 'opacity-35 scale-[0.97]'}`}
                          >
                            <span>{group.label}</span>
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => setCalendarFiltersOpen((prev) => !prev)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold border border-[#D1D5DB] dark:border-[#2E323C] bg-white/80 dark:bg-[#272A32] text-[#4B4F56] dark:text-[#D1D5DB] cursor-pointer"
                      >
                        <Filter className="w-3 h-3" />
                        <span>{calendarFiltersOpen ? 'Ringkas' : 'Penapis'}</span>
                      </button>
                    </div>

                    {calendarFiltersOpen && (
                      <div className="flex flex-wrap justify-center lg:justify-start gap-1.5 pt-1">
                        {Object.keys(CATEGORIES).map((cat) => {
                          const active = activeCategories.includes(cat);
                          const fullStyle = SUB_CAT_FULL_STYLES[cat] || 'bg-[#475569] text-white border-[#334155]';
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() =>
                                setActiveCategories((prev) =>
                                  active ? prev.filter((c) => c !== cat) : [...prev, cat]
                                )
                              }
                              className={`px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 border transition cursor-pointer ${fullStyle} ${
                                active ? 'opacity-100 shadow-xs' : 'opacity-35'
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* ============================================================== */}
            {/* MODULE 3: ACADEMIC CALENDAR (KPM 2027 OFFICIAL DATA)           */}
            {/* ============================================================== */}
            {activeTab === 'academic' && (() => {
              const kpm = KPM_ACADEMIC_2027[currentState.group];
              const kpmAddHols = OFFICIAL_HOLIDAYS.filter(h => h.year === 2027 && h.category === 'KPM Additional Holiday' && h.states.includes(selectedStateId));
              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#ECEEF2] text-[#B65148] dark:bg-[#B65148]/12 dark:text-[#DF9B80] text-xs font-bold">
                          KPM 2027 Rasmi (Lampiran {currentState.group})
                        </span>
                        <a href="https://www.moe.gov.my/" target="_blank" rel="noreferrer" className="text-xs text-[#B65148] flex items-center gap-1 hover:underline">
                          moe.gov.my <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <h2 className="text-xl font-bold mt-1">Kalendar Akademik {currentState.name} — Kumpulan {currentState.group}</h2>
                      <p className="text-xs text-[#6E727A] mt-0.5">{kpm.groupName}</p>
                    </div>
                    <label className="flex items-center gap-2 text-xs font-semibold bg-[#F2F3F6] dark:bg-[#272A32] px-3 py-2 rounded-xl cursor-pointer">
                      <input type="checkbox" checked={customInstitution} onChange={(e) => setCustomInstitution(e.target.checked)} className="rounded" />
                      Mod Institusi Bukan-KPM (IPTA/Swasta)
                    </label>
                  </div>

                  {customInstitution ? (
                    <div className="bg-[#F7ECE0] dark:bg-[#CB8654]/14 border border-[#CB8654]/45 dark:border-[#CB8654]/40 rounded-2xl p-6 text-center">
                      <GraduationCap className="w-10 h-10 text-[#CB8654] mx-auto mb-2" />
                      <h3 className="font-bold text-base">Mod Kalendar Institusi Tersuai Aktif</h3>
                      <p className="text-xs text-[#4B5563] dark:text-[#9BA1AE] max-w-lg mx-auto mt-1">
                        Takwim KPM tidak dipaksa ke atas Master Calendar anda. Anda boleh menambah tarikh semester, peperiksaan dan cuti institusi anda secara manual melalui Master Calendar.
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Academic KPIs */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs text-[#6E727A]">Jumlah Hari Persekolahan</p>
                          <p className="text-2xl font-black text-[#B65148] mt-1">{kpm.totalSchoolDays} hari</p>
                          <p className="text-[11px] text-[#868B94]">{kpm.totalSchoolWeeks} minggu rasmi</p>
                        </div>
                        <div className="bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs text-[#6E727A]">Baki Hari Persekolahan</p>
                          <p className="text-2xl font-black text-[#B65148] mt-1">{remainingSchoolDays2027} hari</p>
                          <p className="text-[11px] text-[#868B94]">Dikira automatik</p>
                        </div>
                        <div className="bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs text-[#6E727A]">Jumlah Cuti Penggal</p>
                          <p className="text-2xl font-black text-[#7E8E64] mt-1">{kpm.totalBreakDays} hari</p>
                          <p className="text-[11px] text-[#868B94]">{kpm.totalBreakWeeks} minggu cuti</p>
                        </div>
                        <div className="bg-white dark:bg-[#1E2026] p-4 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                          <p className="text-xs text-[#6E727A]">Cuti Tambahan KPM</p>
                          <p className="text-2xl font-black text-teal-600 mt-1">{kpmAddHols.length} hari</p>
                          <p className="text-[11px] text-[#868B94]">Lampiran C ({currentState.name})</p>
                        </div>
                      </div>

                      {/* Terms Table */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] overflow-hidden">
                        <div className="p-4 border-b border-[#E5E7EB] dark:border-[#2E323C] font-bold text-sm">
                          Jadual Penggal & Cuti Persekolahan 2027
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead className="bg-[#F4F5F7] dark:bg-[#272A32]/85 text-[#6E727A] uppercase">
                              <tr>
                                <th className="p-3.5">Sesi / Cuti</th>
                                <th className="p-3.5">Tarikh Mula</th>
                                <th className="p-3.5">Tarikh Akhir</th>
                                <th className="p-3.5">Hari</th>
                                <th className="p-3.5">Minggu</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#2E323C]">
                              {kpm.terms.map(t => (
                                <tr key={t.id} className={t.type === 'break' ? 'bg-[#EEF2E7]/60 dark:bg-emerald-950/20 font-semibold' : ''}>
                                  <td className="p-3.5 flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${t.type === 'break' ? 'bg-[#7E8E64]' : 'bg-[#B65148]'}`} />
                                    {t.name}
                                  </td>
                                  <td className="p-3.5">{formatDisplayDate(t.start)}</td>
                                  <td className="p-3.5">{formatDisplayDate(t.end)}</td>
                                  <td className="p-3.5">{t.days} hari</td>
                                  <td className="p-3.5">{t.weeks} minggu</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Cuti Tambahan KPM Lampiran C */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C]">
                        <h3 className="font-bold text-sm mb-3">Cuti Tambahan Perayaan KPM 2027 — {currentState.name} (Lampiran C)</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {kpmAddHols.map(h => (
                            <div key={h.id} className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/50">
                              <p className="text-xs font-bold text-teal-900 dark:text-teal-200">{h.name}</p>
                              <p className="text-xs text-teal-700 dark:text-teal-400 mt-1">{formatDisplayDate(h.date)} ({DAY_SHORT[getDayOfWeek(h.date)]})</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })()}

            {/* ============================================================== */}
            {/* MODULE 4: MALAYSIA STATE-BASED HOLIDAY INTELLIGENCE            */}
            {/* ============================================================== */}
            {activeTab === 'holidays' && (
              <div className="space-y-5">
                {/* Sub-tabs */}
                <div className="flex flex-wrap gap-2 bg-white dark:bg-[#1E2026] p-2 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                  {[
                    { id: 'directory', label: 'Direktori Cuti Negeri', icon: Flag },
                    { id: 'checker', label: 'Is It a Holiday? Checker', icon: Search },
                    { id: 'compare', label: 'Perbandingan 16 Negeri', icon: Compass },
                    { id: 'optimizer', label: 'Long Weekend & Kalkulator', icon: Sparkles },
                  ].map(st => {
                    const Icon = st.icon;
                    return (
                      <button
                        key={st.id}
                        onClick={() => setHolidaySubTab(st.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
                          holidaySubTab === st.id ? 'bg-[#B65148] text-white shadow-sm' : 'text-[#4B5563] dark:text-[#D1D5DB] hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" /> {st.label}
                      </button>
                    );
                  })}
                </div>

                {/* SUB-TAB A: DIRECTORY */}
                {holidaySubTab === 'directory' && (
                  <div className="bg-white dark:bg-[#1E2026] rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] overflow-hidden">
                    <div className="p-4 border-b border-[#E5E7EB] dark:border-[#2E323C] flex items-center justify-between">
                      <h3 className="font-bold text-sm">Senarai Cuti {currentState.name} ({selectedYear}) — {stateHolidaysForYear.length} Rekod</h3>
                    </div>
                    <div className="divide-y divide-[#E5E7EB] dark:divide-[#2E323C]">
                      {stateHolidaysForYear.map(h => (
                        <div key={h.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F4F5F7] dark:hover:bg-[#2E323C]/40">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-sm">{h.name}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[h.category]?.bg || ''}`}>{h.subType}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${h.status === 'Verified' ? 'bg-[#E6ECDC] text-[#5D6B47]' : 'bg-[#F3E4D5] text-[#9F5E32]'}`}>
                                {h.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#6E727A] mt-1">
                              {formatDisplayDate(h.date)} ({DAY_SHORT[getDayOfWeek(h.date)]}) • Sumber: <a href={h.url} target="_blank" rel="noreferrer" className="text-[#B65148] hover:underline">{h.source}</a>
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SUB-TAB B: IS IT A HOLIDAY? CHECKER */}
                {holidaySubTab === 'checker' && (() => {
                  const res = checkDateStatus(checkerDate, checkerState);
                  return (
                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-6 border border-[#E5E7EB] dark:border-[#2E323C] max-w-2xl mx-auto space-y-5">
                      <div className="text-center">
                        <h3 className="text-lg font-bold">Semakan "Is It a Holiday?" Malaysia</h3>
                        <p className="text-xs text-[#6E727A]">Pilih sebarang tarikh dan negeri untuk semakan rasmi cuti umum, cuti sekolah & KPM.</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-[#6E727A] block mb-1">Pilih Tarikh</label>
                          <input type="date" value={checkerDate} onChange={(e) => setCheckerDate(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-sm font-semibold" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-[#6E727A] block mb-1">Pilih Negeri</label>
                          <select value={checkerState} onChange={(e) => setCheckerState(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-sm font-semibold">
                            {MALAYSIA_STATES.map(s => <option key={s.id} value={s.id}>{s.name} (Kump. {s.group})</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="p-5 rounded-2xl bg-[#F4F5F7] dark:bg-[#272A32]/75 border border-[#E5E7EB] dark:border-[#2E323C] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#B65148]">{res.verdict}</span>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${res.status === 'Verified' ? 'bg-[#E6ECDC] text-[#5D6B47]' : 'bg-[#F3E4D5] text-[#9F5E32]'}`}>
                            {res.status}
                          </span>
                        </div>
                        <h4 className="text-xl font-black">{res.title}</h4>
                        <p className="text-xs text-[#4B5563] dark:text-[#D1D5DB]">{res.reason}</p>
                        <p className="text-[11px] text-[#6E727A] pt-2 border-t border-[#E5E7EB] dark:border-[#2E323C]">
                          Sumber Rasmi: <a href={res.url} target="_blank" rel="noreferrer" className="text-[#B65148] underline">{res.source}</a>
                        </p>
                      </div>
                    </div>
                  );
                })()}

                {/* SUB-TAB C: STATE HOLIDAY COMPARISON MATRIX */}
                {holidaySubTab === 'compare' && (() => {
                  const uniqueNames = Array.from(new Set(OFFICIAL_HOLIDAYS.filter(h => h.year === selectedYear).map(h => h.name)));
                  const matchingHols = OFFICIAL_HOLIDAYS.filter(h => h.year === selectedYear && h.name === compareFestival);

                  return (
                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-bold text-sm">Matriks Perbandingan 16 Negeri ({selectedYear})</h3>
                        <select value={compareFestival} onChange={(e) => setCompareFestival(e.target.value)} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold">
                          {uniqueNames.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {MALAYSIA_STATES.map(st => {
                          const isHol = matchingHols.some(h => h.states.includes(st.id));
                          const isUnconfirmed = matchingHols.some(h => h.unconfirmedStates?.includes(st.id));
                          const isKpm = matchingHols.some(h => h.states.includes(st.id) && h.category === 'KPM Additional Holiday');
                          return (
                            <div key={st.id} className={`p-3 rounded-xl border ${
                              isHol ? 'bg-[#EEF2E7] dark:bg-emerald-950/30 border-[#C7D1B7] dark:border-emerald-800'
                                : isUnconfirmed ? 'bg-[#F7ECE0] dark:bg-[#CB8654]/14 border-[#CB8654]/45 dark:border-[#CB8654]/40'
                                : 'bg-[#F4F5F7] dark:bg-[#272A32]/65 border-[#E5E7EB] dark:border-[#2E323C]'
                            }`}>
                              <p className="text-xs font-bold">{st.name}</p>
                              <p className={`text-[11px] font-semibold mt-1 ${
                                isHol ? 'text-[#5D6B47] dark:text-[#9BAA7D]' : isUnconfirmed ? 'text-[#9F5E32]' : 'text-[#6E727A]'
                              }`}>
                                {isKpm ? 'Cuti Tambahan KPM' : isHol ? '✓ Bercuti (Verified)' : isUnconfirmed ? '⚠ Belum Disahkan' : '✕ Tidak Bercuti'}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

                {/* SUB-TAB D: LONG WEEKEND FINDER & SMART CALCULATORS */}
                {holidaySubTab === 'optimizer' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#CB8654]" /> Cadangan Long Weekend ({currentState.name} {selectedYear})
                      </h3>
                      <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                        {longWeekendOpportunities.map(op => (
                          <div key={op.id} className="p-3.5 rounded-xl bg-[#F5E9DF]/70 dark:bg-[#CB8654]/15 border border-[#CB8654] dark:border-[#CB8654]/50">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-[#CB8654] dark:text-[#CB8654]">{op.holiday}</span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#CB8654]/15 dark:bg-[#CB8654]/15 text-[#CB8654] dark:text-[#CB8654]">
                                {op.totalDays} Hari Cuti
                              </span>
                            </div>
                            <p className="text-xs text-[#4B5563] dark:text-[#D1D5DB] mt-1">{op.tip}</p>
                            <p className="text-[10px] text-[#868B94] mt-1">{op.type} • Tarikh Cuti: {formatDisplayDate(op.holidayDate)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <Calculator className="w-4 h-4 text-[#B65148]" /> Kalkulator Tarikh, Hari Bekerja & Hari Sekolah
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-[#6E727A] block mb-1">Tarikh Mula</label>
                          <input type="date" value={calcStart} onChange={(e) => setCalcStart(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="text-xs text-[#6E727A] block mb-1">Tarikh Tamat</label>
                          <input type="date" value={calcEnd} onChange={(e) => setCalcEnd(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                        <div className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                          <p className="text-[11px] text-[#6E727A]">Jumlah Hari</p>
                          <p className="text-xl font-black">{calcStats.total}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]/90">
                          <p className="text-[11px] text-[#B65148]">Hari Bekerja</p>
                          <p className="text-xl font-black text-[#B65148] dark:text-[#DF9B80]">{calcStats.working}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
                          <p className="text-[11px] text-[#B65148]">Hari Sekolah (KPM)</p>
                          <p className="text-xl font-black text-[#B65148] dark:text-[#DF9B80]">{calcStats.school}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F9EAE8] dark:bg-[#3F2623]">
                          <p className="text-[11px] text-[#B65148]">Cuti Umum</p>
                          <p className="text-xl font-black text-[#9B3E36] dark:text-[#DF9B80]">{calcStats.holidays}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
                          <p className="text-[11px] text-[#6E727A]">Hujung Minggu</p>
                          <p className="text-xl font-black">{calcStats.weekends}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 5: FLIGHT MANAGER                                       */}
            {/* ============================================================== */}
            {activeTab === 'flights' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold">Flight Manager</h2>
                    <p className="text-xs text-[#6E727A]">Mod kemas kini manual — status penerbangan sebenar tidak direka tanpa kunci API tracking.</p>
                  </div>
                  <button onClick={() => setFlightModal({ open: true, data: null })} className="px-4 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Tambah Penerbangan
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {flights.map(f => {
                    const daysLeft = Math.max(0, daysBetween(todayISO, f.depDate));
                    return (
                      <div key={f.id} className="bg-white dark:bg-[#1E2026] rounded-3xl border border-[#E5E7EB] dark:border-[#2E323C] overflow-hidden shadow-sm">
                        {/* Boarding Pass Header */}
                        <div className="bg-gradient-to-r from-[#B65148] to-[#CB8654] p-5 text-white">
                          <div className="flex justify-between items-center text-xs opacity-90">
                            <span className="font-bold">{f.airline} • {f.flightNumber}</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-white/20 font-semibold">{f.status}</span>
                          </div>
                          <div className="flex items-center justify-between my-4">
                            <div>
                              <p className="text-3xl font-black">{f.depAirport}</p>
                              <p className="text-xs opacity-90">{formatDisplayDate(f.depDate)} • {f.depTime}</p>
                            </div>
                            <div className="text-center">
                              <Plane className="w-6 h-6 mx-auto" />
                              <p className="text-[10px] mt-1 font-semibold">{daysLeft} hari lagi</p>
                            </div>
                            <div className="text-right">
                              <p className="text-3xl font-black">{f.arrAirport}</p>
                              <p className="text-xs opacity-90">{formatDisplayDate(f.arrDate || f.depDate)} • {f.arrTime}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/20 text-xs">
                            <div><span className="opacity-70 block text-[10px]">PNR</span><span className="font-mono font-bold">{f.pnr}</span></div>
                            <div><span className="opacity-70 block text-[10px]">Terminal</span><span className="font-bold">{f.terminal}</span></div>
                            <div><span className="opacity-70 block text-[10px]">Seat / Harga</span><span className="font-bold">{f.seat} • RM{f.price}</span></div>
                          </div>
                        </div>

                        {/* Checklist & Milestone Reminders */}
                        <div className="p-5 space-y-4">
                          <div>
                            <p className="text-xs font-bold mb-2">Senarai Semak Pra-Penerbangan</p>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { k: 'checkin', l: 'Online Check-in' },
                                { k: 'ticket', l: 'E-Tiket / Boarding Pass' },
                                { k: 'passport', l: 'MyKad / Pasport' },
                                { k: 'baggage', l: `Bagasi (${f.baggage})` }
                              ].map(ck => (
                                <label key={ck.k} className="flex items-center gap-2 text-xs p-2 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={f.checklist?.[ck.k] || false}
                                    onChange={() => setFlights(prev => prev.map(fl => fl.id === f.id ? { ...fl, checklist: { ...fl.checklist, [ck.k]: !fl.checklist?.[ck.k] } } : fl))}
                                  />
                                  <span className={f.checklist?.[ck.k] ? 'line-through text-[#868B94]' : ''}>{ck.l}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="text-[11px] text-[#6E727A] bg-[#F4F5F7] dark:bg-[#272A32]/75 p-3 rounded-xl">
                            <p className="font-bold text-[#374151] dark:text-[#D1D5DB] mb-1">Jadual Peringatan Automatik:</p>
                            30 hari, 14 hari, 7 hari, 3 hari, 1 hari, 6 jam & 3 jam sebelum berlepas.
                          </div>

                          <div className="flex justify-end gap-2">
                            <button onClick={() => setFlightModal({ open: true, data: f })} className="px-3 py-1.5 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold">Edit / Status</button>
                            <button onClick={() => { setFlights(prev => prev.filter(x => x.id !== f.id)); showToast('Penerbangan dipadam', 'info'); }} className="px-3 py-1.5 rounded-xl bg-[#F9EAE8] text-[#B65148] text-xs font-semibold">Padam</button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 6: VACATION PLANNER                                     */}
            {/* ============================================================== */}
            {activeTab === 'vacations' && (
              <div className="flex items-center gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setVacSubMode('core')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${vacSubMode === 'core' ? 'terra-btn-primary border-transparent' : ''}`}
                  style={vacSubMode === 'core' ? undefined : { backgroundColor: 'var(--terra-surface)', borderColor: 'var(--terra-border)', color: 'var(--terra-text)' }}
                >
                  Pelan &amp; Bajet Utama
                </button>
                <button
                  type="button"
                  onClick={() => setVacSubMode('planner')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${vacSubMode === 'planner' ? 'terra-btn-primary border-transparent' : ''}`}
                  style={vacSubMode === 'planner' ? undefined : { backgroundColor: 'var(--terra-surface)', borderColor: 'var(--terra-border)', color: 'var(--terra-text)' }}
                >
                  Perancang Lanjutan
                </button>
              </div>
            )}
            {activeTab === 'vacations' && vacSubMode === 'planner' && (
              <div className="mb-6">
                <TravelPlannerPanel onToast={showToast} />
              </div>
            )}
            {activeTab === 'vacations' && vacSubMode === 'core' && (() => {
              const activeVac = vacations.find(v => v.id === selectedVacId) || vacations[0];
              const totalSpent = activeVac ? activeVac.expenses.reduce((s, e) => s + Number(e.amount), 0) : 0;

              return (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Vacation Planner</h2>
                    <button onClick={() => setVacationModal({ open: true, data: null })} className="px-4 py-2 rounded-xl bg-[#CB8654] text-white text-xs font-semibold flex items-center gap-1.5">
                      <Plus className="w-4 h-4" /> Rancang Percutian
                    </button>
                  </div>

                  {/* Trip Selector Pills */}
                  <div className="flex flex-wrap gap-2">
                    {vacations.map(v => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVacId(v.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                          activeVac?.id === v.id ? 'bg-[#CB8654] text-white border-[#CB8654]' : 'bg-white dark:bg-[#1E2026] border-[#E5E7EB] dark:border-[#2E323C]'
                        }`}
                      >
                        🌴 {v.name}
                      </button>
                    ))}
                  </div>

                  {activeVac && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                      {/* Trip Summary & Budget */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                        <div>
                          <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#F0E1D4] text-[#9F5D34]">
                            {Math.max(0, daysBetween(todayISO, activeVac.startDate))} Hari Lagi
                          </span>
                          <h3 className="text-lg font-bold mt-2">{activeVac.name}</h3>
                          <p className="text-xs text-[#6E727A]">{activeVac.destination} • {formatDisplayDate(activeVac.startDate)} – {formatDisplayDate(activeVac.endDate)}</p>
                          <p className="text-xs font-semibold text-[#CB8654] mt-1">
                            {daysBetween(activeVac.startDate, activeVac.endDate) + 1} Hari / {Math.max(0, daysBetween(activeVac.startDate, activeVac.endDate))} Malam
                          </p>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85 space-y-2">
                          <div className="flex justify-between text-xs font-bold">
                            <span>Bajet vs Perbelanjaan</span>
                            <span>RM {totalSpent} / RM {activeVac.budget}</span>
                          </div>
                          <div className="w-full h-2.5 bg-[#ECEEF2] dark:bg-[#F2F3F6] rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${totalSpent > activeVac.budget ? 'bg-[#B65148]' : 'bg-[#CB8654]'}`} style={{ width: `${Math.min(100, (totalSpent / Math.max(1, activeVac.budget)) * 100)}%` }} />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-xs font-bold">Rekod Perbelanjaan</p>
                          {activeVac.expenses.map(ex => (
                            <div key={ex.id} className="flex justify-between text-xs p-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32]/75">
                              <span>{ex.title} <span className="text-[10px] text-[#868B94]">({ex.category})</span></span>
                              <span className="font-bold">RM {ex.amount}</span>
                            </div>
                          ))}
                          <button
                            onClick={() => {
                              const newExp = { id: `ex-${Date.now()}`, category: 'Food', title: 'Makan & Aktiviti Tambahan', amount: 150 };
                              setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, expenses: [...v.expenses, newExp] } : v));
                              showToast('Perbelanjaan RM150 ditambah');
                            }}
                            className="w-full py-2 rounded-xl border border-dashed border-[#D1D5DB] dark:border-[#2E323C] text-xs font-semibold text-[#6E727A] hover:border-[#CB8654]"
                          >
                            + Tambah Perbelanjaan Pantas (RM150)
                          </button>
                        </div>
                      </div>

                      {/* Daily Itinerary */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
                        <h4 className="font-bold text-sm">Itinerari Harian</h4>
                        {activeVac.itinerary.map(it => (
                          <div key={it.id} className="p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-[#F0E1D4] text-[#9F5D34] dark:bg-[#272A32] dark:text-[#DF9B80] text-xs font-bold flex items-center justify-center shrink-0">
                              H{it.day}
                            </span>
                            <div>
                              <p className="text-xs font-bold">{it.title}</p>
                              <p className="text-[11px] text-[#6E727A]">{it.time}</p>
                            </div>
                          </div>
                        ))}
                        <button
                          onClick={() => {
                            const nextDay = activeVac.itinerary.length + 1;
                            setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, itinerary: [...v.itinerary, { id: `it-${Date.now()}`, day: nextDay, title: `Aktiviti Hari ${nextDay}`, time: '10:00' }] } : v));
                          }}
                          className="w-full py-2 rounded-xl bg-[#F5E9DF] dark:bg-[#272A32] text-[#9F5D34] dark:text-[#DF9B80] text-xs font-semibold"
                        >
                          + Tambah Aktiviti Hari Seterusnya
                        </button>
                      </div>

                      {/* Travel & Packing Checklists */}
                      <div className="bg-white dark:bg-[#1E2026] rounded-2xl p-5 border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                        <div>
                          <h4 className="font-bold text-sm mb-2">Travel Checklist</h4>
                          <div className="space-y-1.5">
                            {activeVac.travelChecklist.map(item => (
                              <label key={item.id} className="flex items-center gap-2 text-xs p-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32]/75 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={item.done}
                                  onChange={() => setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, travelChecklist: v.travelChecklist.map(c => c.id === item.id ? { ...c, done: !c.done } : c) } : v))}
                                />
                                <span className={item.done ? 'line-through text-[#868B94]' : ''}>{item.text}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-bold text-sm mb-2">Packing Checklist</h4>
                          <div className="space-y-1.5">
                            {activeVac.packingChecklist.map(item => (
                              <label key={item.id} className="flex items-center gap-2 text-xs p-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32]/75 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={item.done}
                                  onChange={() => setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, packingChecklist: v.packingChecklist.map(c => c.id === item.id ? { ...c, done: !c.done } : c) } : v))}
                                />
                                <span className={item.done ? 'line-through text-[#868B94]' : ''}>{item.text}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* ============================================================== */}
            {/* MODULE 7: REMINDERS & ALERTS                                   */}
            {/* ============================================================== */}
            {activeTab === 'reminders' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">Smart Reminders & Conflict Center</h2>
                    <p className="text-xs text-[#6E727A]">Notifikasi dalam aplikasi, Browser Notification API & status PWA Push.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        if ('Notification' in window) {
                          Notification.requestPermission().then(p => showToast(`Status Browser Notification: ${p}`));
                        } else {
                          showToast('Browser ini tidak menyokong Notification API', 'info');
                        }
                      }}
                      className="px-3.5 py-2 rounded-xl bg-[#ECEEF2] dark:bg-[#272A32] text-xs font-semibold flex items-center gap-1.5"
                    >
                      <BellRing className="w-3.5 h-3.5" /> Aktifkan Push
                    </button>
                    <button onClick={() => setReminderModal({ open: true })} className="px-4 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                      <Plus className="w-4 h-4" /> Tambah Peringatan
                    </button>
                  </div>
                </div>

                {/* Conflict Center */}
                {conflicts.length > 0 && (
                  <div className="bg-[#F7ECE0] dark:bg-[#CB8654]/14 border border-[#CB8654]/45 dark:border-[#CB8654]/40 rounded-2xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-[#CB8654] dark:text-[#CB8654] flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" /> Amaran Pertindihan Jadual ({conflicts.length})
                    </h3>
                    {conflicts.map(c => (
                      <p key={c.id} className="text-xs text-[#8A522B] dark:text-[#DF9B80] bg-white/60 dark:bg-[#1E2026]/50 p-2.5 rounded-xl">
                        • {c.suggestion}
                      </p>
                    ))}
                  </div>
                )}

                {/* Filter Tabs */}
                <div className="flex gap-2">
                  {['all', 'unread', 'snoozed'].map(f => (
                    <button key={f} onClick={() => setRemFilter(f)} className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize ${remFilter === f ? 'bg-[#B65148] text-white' : 'bg-white dark:bg-[#1E2026] border border-[#E5E7EB] dark:border-[#2E323C]'}`}>
                      {f}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {reminders
                    .filter(r => remFilter === 'all' ? true : remFilter === 'unread' ? !r.read : !!r.snoozedUntil)
                    .map(r => (
                      <div key={r.id} className={`bg-white dark:bg-[#1E2026] p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${r.read ? 'opacity-60 border-[#E5E7EB] dark:border-[#2E323C]' : 'border-[#DF9B80] dark:border-[#2E323C]'}`}>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[r.category]?.bg || ''}`}>{r.category}</span>
                            <span className="text-xs font-bold">{r.title}</span>
                          </div>
                          <p className="text-[11px] text-[#6E727A] mt-1">{formatDisplayDate(r.date)} • {r.time} {r.snoozedUntil ? `• Snoozed (${r.snoozedUntil})` : ''}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => setReminders(prev => prev.map(x => x.id === r.id ? { ...x, read: !x.read } : x))} className="px-2.5 py-1 rounded-lg bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold">
                            {r.read ? 'Tanda Belum Baca' : 'Mark as Read'}
                          </button>
                          <button onClick={() => { setReminders(prev => prev.map(x => x.id === r.id ? { ...x, snoozedUntil: '+1 jam' } : x)); showToast('Peringatan ditunda 1 jam'); }} className="px-2.5 py-1 rounded-lg bg-[#F3E4D5] text-[#8A522B] text-xs font-semibold">
                            Snooze +1j
                          </button>
                          <button onClick={() => setReminders(prev => prev.filter(x => x.id !== r.id))} className="p-1.5 text-rose-500 hover:bg-[#F9EAE8] rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 8: REPORTS & ANALYTICS                                  */}
            {/* ============================================================== */}
            {activeTab === 'reports' && (() => {
              const kpm = KPM_ACADEMIC_2027[currentState.group];
              const academicChartData = kpm.terms.map(t => ({ name: t.name.split(' ')[0] + ' ' + (t.name.split(' ')[1] || ''), Hari: t.days }));
              const catCounts = Object.keys(CATEGORIES).map(cat => ({
                name: cat,
                value: masterItems.filter(i => i.category === cat && i.startDate.startsWith(String(selectedYear))).length
              })).filter(c => c.value > 0);
              const PIE_COLORS = ['#B65148', '#CB8654', '#E11D48', '#059669', '#D97706', '#0284C7', '#4F46E5'];

              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold">Reports & Analytics ({currentState.name} {selectedYear})</h2>
                      <p className="text-xs text-[#6E727A]">Laporan akademik, cuti, aktiviti bulanan & perbelanjaan perjalanan.</p>
                    </div>
                    <div className="flex flex-wrap gap-2 print:hidden">
                      <button onClick={handleExportCSV} className="px-3.5 py-2 rounded-xl bg-[#7E8E64] text-white text-xs font-semibold flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Export CSV
                      </button>
                      <button onClick={handleExportICS} className="px-3.5 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                        <CalendarIcon className="w-3.5 h-3.5" /> Export ICS
                      </button>
                      <button onClick={() => window.print()} className="px-3.5 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-[#1D1D1F] dark:text-[#F4F5F7] border border-[#E5E7EB] dark:border-[#2E323C] hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] text-xs font-semibold flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" /> Cetak / PDF
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                      <h3 className="font-bold text-sm mb-4">Taburan Hari Persekolahan & Cuti Penggal 2027 (Kump. {currentState.group})</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={academicChartData}>
                            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                            <YAxis tick={{ fontSize: 10 }} />
                            <RechartsTooltip />
                            <Bar dataKey="Hari" fill="#B65148" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                      <h3 className="font-bold text-sm mb-4">Pecahan Kategori Kalendar ({selectedYear})</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={catCounts} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                              {catCounts.map((_, idx) => <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                            </Pie>
                            <RechartsTooltip />
                            <Legend wrapperStyle={{ fontSize: '11px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* ============================================================== */}
            {/* MODULE 9: SETTINGS & DATA MANAGEMENT                           */}
            {/* ============================================================== */}
            {activeTab === 'settings' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Pusat Sandaran & Eksport (.ICS / JSON) */}
                  <div className="terra-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 border-l-4" style={{ borderLeftColor: '#7C4A2D' }}>
                    <div className="space-y-1 min-w-0">
                      <h3 className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--terra-text)' }}>
                        <Download className="w-4 h-4 text-[#7C4A2D] dark:text-[#C98A55]" />
                        <span>Pusat Sandaran & Eksport Kalendar</span>
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--terra-muted)' }}>
                        Eksport jadual ke Apple/Google Calendar (.ICS) atau simpan & pulihkan sandaran penuh JSON.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleExportICS()}
                      className="px-4 py-2.5 rounded-full bg-[#7C4A2D] hover:bg-[#683C23] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-sm shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Buka Sandaran / .ICS</span>
                    </button>
                  </div>

                <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] space-y-4">
                  <h3 className="font-bold text-base">Tetapan Aplikasi</h3>
                  <div className="space-y-3 text-sm">
                    <label className="flex items-center justify-between p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                      <span className="font-semibold text-xs">Papar Tarikh Gaji Penjawat Awam 2027 (SPANM Bil. 5/2026)</span>
                      <input type="checkbox" checked={showPaydays} onChange={(e) => setShowPaydays(e.target.checked)} />
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-xl bg-[#F4F5F7] dark:bg-[#272A32]/85">
                      <span className="font-semibold text-xs">Mod Gelap (Dark Mode)</span>
                      <input type="checkbox" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
                    </label>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
                    <h4 className="font-bold text-xs uppercase text-[#6E727A]">Pengurusan Data & Backup</h4>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={handleExportJSON} className="px-3.5 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Backup JSON
                      </button>
                      <label className="px-3.5 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" /> Restore JSON
                        <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                      </label>
                      <button
                        onClick={() => {
                          setEvents(INITIAL_EVENTS);
                          setFlights(INITIAL_FLIGHTS);
                          setVacations(INITIAL_VACATIONS);
                          setReminders(INITIAL_REMINDERS);
                          showToast('Data demo ditetapkan semula');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#F9EAE8] text-[#B65148] text-xs font-semibold flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Reset Demo Data
                      </button>
                    </div>
                  </div>
                </div>

                {/* Official Sources & Audit Log */}
                <div className="space-y-5">
                  <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C] space-y-2.5">
                    <h3 className="font-bold text-sm flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#7E8E64]" /> Sumber Rasmi Rujukan</h3>
                    <ul className="text-xs space-y-1.5 text-[#4B5563] dark:text-[#9BA1AE]">
                      <li>• Kementerian Pendidikan Malaysia (KPM): <a href="https://www.moe.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">moe.gov.my</a></li>
                      <li>• Portal Rasmi Kerajaan Malaysia: <a href="https://www.malaysia.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">malaysia.gov.my</a></li>
                      <li>• Jabatan Akauntan Negara Malaysia (SPANM Bil. 5/2026): <a href="https://www.anm.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">anm.gov.my</a></li>
                    </ul>
                  </div>

                  <div className="bg-white dark:bg-[#1E2026] p-5 rounded-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
                    <h3 className="font-bold text-sm mb-3 flex items-center gap-2"><History className="w-4 h-4 text-[#6E727A]" /> Audit Log Aktiviti</h3>
                    <div className="space-y-1.5 max-h-48 overflow-y-auto text-xs">
                      {auditLogs.map(log => (
                        <div key={log.id} className="p-2 rounded-lg bg-[#F4F5F7] dark:bg-[#272A32]/75 flex justify-between gap-2">
                          <span>{log.action}</span>
                          <span className="text-[10px] text-[#868B94] shrink-0">{log.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
        {/* ================================================================ */}
        {/* DAY DETAIL DRAWER                                                */}
        {/* ================================================================ */}
        {dayDrawerDate && (() => {
          const sortedDrawerItems = sortItemsByTime(
            masterItems.filter((it) => isDateInRange(dayDrawerDate, it.startDate, it.endDate))
          );

          return (
            <div className="fixed inset-0 z-50 flex justify-end">
              <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setDayDrawerDate(null)} />
              <div className="relative w-full max-w-md bg-white/95 dark:bg-[#1E2026]/95 backdrop-blur-xl h-full shadow-2xl flex flex-col z-10 overflow-hidden">
                {/* Header Tarikh */}
                <div className="flex items-center justify-between gap-2 px-5 sm:px-6 pt-5 pb-4 border-b border-[#E5E7EB]/80 dark:border-[#2E323C] shrink-0">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#B65148] dark:text-[#DF9B80]">
                      {DAY_SHORT[getDayOfWeek(dayDrawerDate)]}
                    </p>
                    <h3 className="takwim-sf-display text-[19px] font-bold tracking-[-0.02em] truncate">
                      {formatDisplayDate(dayDrawerDate)}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEventModal({ open: true, data: { startDate: dayDrawerDate, endDate: dayDrawerDate } });
                        setDayDrawerDate(null);
                      }}
                      style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[12px] font-bold shadow-[0_8px_18px_-6px_rgba(182,81,72,0.58)] active:scale-95 transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Acara</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDayDrawerDate(null)}
                      aria-label="Tutup"
                      className="p-2 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Senarai Jadual Harian (Boleh Tatal) */}
                <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4">
                  {sortedDrawerItems.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#E5E7EB] dark:border-[#2E323C] py-10 px-4 text-center space-y-3">
                      <p className="text-sm font-semibold text-[#6E6E73] dark:text-[#9BA1AE]">
                        Tiada jadual pada tarikh ini.
                      </p>
                    </div>
                  ) : (
                    <div className="takwim-agenda-group rounded-2xl overflow-hidden divide-y divide-[#E5E7EB]/80 dark:divide-[#2E323C]/80">
                      {sortedDrawerItems.map((it) => {
                        const meta = TAKWIM_CATEGORY_META[it.category] || TAKWIM_CATEGORY_META['Others'];
                        const timeMeta = parseItemTimeMeta(it.startTime);
                        const rangeMeta = getEventTimeRange(it);
                        const cleanTitle =
                          it.category === 'Payday'
                            ? it.title.replace(/\s*\([^)]*\)\s*$/, '').trim()
                            : it.title;
                        const cleanLoc =
                          it.location &&
                          it.location !== currentState.name &&
                          it.location !== 'JANM Malaysia'
                            ? it.location
                            : '';
                        const userNote = !it.readonly && it.notes ? it.notes.trim() : '';

                        return (
                          <div key={it.id} className="flex items-center gap-3.5 px-3.5 py-3">
                            {/* KIRI: Paparan UI/UX Masa Premium Apple */}
                            <div className="takwim-apple-time-tile w-[64px] shrink-0 rounded-[14px] overflow-hidden text-center select-none">
                              <div
                                className={`${meta.headerBg} text-white text-[8.5px] font-extrabold uppercase tracking-[0.09em] py-[3px] leading-none`}
                              >
                                {timeMeta.period}
                              </div>
                              <div className="bg-white dark:bg-[#242730] py-1.5 px-1">
                                <div
                                  className={`takwim-sf-display font-bold leading-none terra-tabular ${
                                    timeMeta.isTimed
                                      ? 'text-[15px] text-[#1D1D1F] dark:text-[#F5F5F7]'
                                      : 'text-[11.5px] text-[#6E6E73] dark:text-[#D1D5DB]'
                                  }`}
                                >
                                  {timeMeta.clock}
                                </div>
                                {timeMeta.isTimed && rangeMeta && (
                                  <div className="text-[9px] font-semibold terra-tabular text-[#86868B] dark:text-[#9BA1AE] mt-0.5 leading-none">
                                    – {rangeMeta.endClock}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* KANAN: Deskripsi Ringkas & Premium */}
                            <div className="flex-1 min-w-0">
                              <p className="takwim-sf-display text-[14px] font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                                {cleanTitle}
                              </p>
                              <div className="mt-1.5 flex items-center gap-2 min-w-0">
                                <span
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold leading-tight shrink-0 ${meta.pillBg}`}
                                >
                                  {meta.label}
                                </span>
                                {cleanLoc && (
                                  <span className="text-[11.5px] font-medium text-[#6E6E73] dark:text-[#9BA1AE] truncate">
                                    {cleanLoc}
                                  </span>
                                )}
                              </div>
                              {userNote && (
                                <p className="mt-1 text-[11.5px] text-[#6E6E73] dark:text-[#9BA1AE] truncate">
                                  {userNote}
                                </p>
                              )}
                            </div>

                            {!it.readonly && (
                              <div className="flex items-center gap-0.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEventModal({ open: true, data: it });
                                    setDayDrawerDate(null);
                                  }}
                                  aria-label="Edit acara"
                                  className="p-1.5 rounded-full text-[#8C4730] dark:text-[#DF9B80] hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteEvent(it.id)}
                                  aria-label="Padam acara"
                                  className="p-1.5 rounded-full text-[#B65148] hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Bar Bawah Sticky: Butang "+ Acara" Sentiasa Tersedia */}
                <div className="px-5 sm:px-6 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#E5E7EB]/80 dark:border-[#2E323C] bg-white/90 dark:bg-[#1E2026]/90 backdrop-blur-md flex justify-center shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEventModal({ open: true, data: { startDate: dayDrawerDate, endDate: dayDrawerDate } });
                      setDayDrawerDate(null);
                    }}
                    style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
                    className="w-full max-w-[240px] inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full text-[13px] font-bold shadow-[0_10px_22px_-8px_rgba(182,81,72,0.58)] active:scale-95 transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                    <span>Acara</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ================================================================ */}
        {/* MODALS: EVENT, FLIGHT, VACATION, REMINDER                        */}
        {/* ================================================================ */}
        {eventModal.open && (
          <EventModalForm
            initial={eventModal.data}
            defaultDate={formatDateISO(calCursor)}
            existingEvents={events}
            existingFlights={flights}
            onClose={() => setEventModal({ open: false, data: null })}
            onSave={saveEvent}
          />
        )}

        {flightModal.open && (
          <FlightModalForm
            initial={flightModal.data}
            onClose={() => setFlightModal({ open: false, data: null })}
            onSave={saveFlight}
          />
        )}

        {vacationModal.open && (
          <VacationModalForm
            initial={vacationModal.data}
            onClose={() => setVacationModal({ open: false, data: null })}
            onSave={saveVacation}
          />
        )}

        {reminderModal.open && (
          <ReminderModalForm
            onClose={() => setReminderModal({ open: false })}
            onSave={(rem) => {
              setReminders(prev => [{ ...rem, id: `rem-${Date.now()}`, read: false, snoozedUntil: null }, ...prev]);
              showToast('Peringatan baharu ditambah');
              setReminderModal({ open: false });
            }}
          />
        )}

        {/* TOAST NOTIFICATION */}
        {toast && (
          <div className="fixed bottom-5 right-4 lg:bottom-6 lg:right-6 z-50 px-4 py-3 rounded-2xl bg-[#1D1D1F] dark:bg-white text-white dark:text-[#1D1D1F] text-xs font-bold shadow-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-[#7E8E64]" />
            {toast.message}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 10. MODAL FORM COMPONENTS
// ============================================================================

function EventModalForm({
  initial,
  defaultDate,
  existingEvents = [],
  existingFlights = [],
  onClose,
  onSave,
}: {
  initial: any;
  defaultDate?: string;
  existingEvents?: any[];
  existingFlights?: any[];
  onClose: () => void;
  onSave: (data: any) => void;
}) {
  const [error, setError] = useState('');
  const initialDate = initial?.startDate || defaultDate || '2027-01-15';
  const initialStart =
    initial?.startTime && /^\d{1,2}:\d{2}/.test(initial.startTime)
      ? initial.startTime.slice(0, 5)
      : '09:00';
  const initRange = getEventTimeRange({
    startTime: initialStart,
    endTime: initial?.endTime,
    durationMinutes: initial?.durationMinutes || 60,
  });
  const initDuration = initRange ? initRange.durationMinutes : 60;
  const presetValues = new Set([30, 60, 90, 120, 180, 240]);

  const [form, setForm] = useState({
    id: initial?.id || null,
    title: initial?.title || '',
    category: initial?.category || 'Academic',
    startDate: initialDate,
    startTime: initialStart,
    durationMode: presetValues.has(initDuration) ? initDuration : -1,
    customEndTime: initRange ? initRange.endClock : '10:00',
    location: initial?.location || '',
    notes: initial?.notes || '',
  });

  const startMeta = parseItemTimeMeta(form.startTime);
  const computedEndTime =
    form.durationMode === -1
      ? form.customEndTime
      : minutesToClock(startMeta.minutes + form.durationMode);
  const endMeta = parseItemTimeMeta(computedEndTime);
  const computedDuration =
    endMeta.isTimed && startMeta.isTimed && endMeta.minutes > startMeta.minutes
      ? endMeta.minutes - startMeta.minutes
      : 0;

  // Semak pertindihan masa secara langsung SEBELUM pengguna tekan Simpan Acara
  const liveOverlaps = React.useMemo(() => {
    if (!computedDuration) return [];
    return findTimeOverlapsForCandidate(
      {
        id: form.id,
        startDate: form.startDate,
        endDate: form.startDate,
        startTime: form.startTime,
        endTime: computedEndTime,
        durationMinutes: computedDuration,
      },
      existingEvents,
      existingFlights
    );
  }, [form.id, form.startDate, form.startTime, computedEndTime, computedDuration, existingEvents, existingFlights]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
      <div className="bg-white/95 dark:bg-[#1E2026]/95 backdrop-blur-xl rounded-[28px] w-full max-w-md p-6 space-y-4 shadow-2xl border border-[#E5E7EB]/80 dark:border-[#2E323C] terra-modal-in max-h-[92vh] overflow-y-auto">
        <div className="flex justify-between items-center">
          <h3 className="takwim-sf-display font-bold text-[17px] tracking-[-0.02em]">
            {form.id ? 'Edit Acara' : 'Acara Baharu'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-1.5 rounded-full bg-[#F2F3F6] dark:bg-[#272A32] hover:bg-[#E5E7EB] dark:hover:bg-[#363B47] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE] mb-1 px-1">
              Tajuk
            </label>
            <input
              required
              placeholder="Contoh: Mesyuarat Kurikulum"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32] text-[13px] font-semibold"
            />
          </div>

          {/* Satu Tarikh Sahaja */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE] mb-1 px-1">
              Tarikh
            </label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32] text-[13px] font-semibold terra-tabular"
            />
          </div>

          {/* Masa Mula + Tempoh Masa */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE] mb-1 px-1">
                Masa Mula
              </label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                className="w-full px-3 py-2.5 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32] text-[13px] font-semibold terra-tabular"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE] mb-1 px-1">
                Tempoh Masa
              </label>
              <select
                value={form.durationMode}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setForm((prev) => ({
                    ...prev,
                    durationMode: val,
                    customEndTime:
                      val === -1
                        ? minutesToClock(parseItemTimeMeta(prev.startTime).minutes + 60)
                        : prev.customEndTime,
                  }));
                }}
                className="w-full px-3 py-2.5 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32] text-[13px] font-semibold"
              >
                {TAKWIM_DURATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {form.durationMode === -1 && (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE] mb-1 px-1">
                Masa Tamat
              </label>
              <input
                type="time"
                value={form.customEndTime}
                onChange={(e) => setForm({ ...form, customEndTime: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32] text-[13px] font-semibold terra-tabular"
              />
            </div>
          )}

          {/* Ringkasan Julat Masa */}
          <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[#F5F5F7] dark:bg-[#272A32]/75 text-[11.5px] font-semibold text-[#4B4F56] dark:text-[#D1D5DB]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#8C4730] dark:text-[#DF9B80]" />
              <span className="terra-tabular">
                {form.startTime} – {computedEndTime}
              </span>
            </span>
            <span className="text-[11px] font-bold text-[#8C4730] dark:text-[#DF9B80]">
              {computedDuration > 0 ? formatDurationLabel(computedDuration) : 'Masa tidak sah'}
            </span>
          </div>

          {/* AMARAN PERTINDIHAN SEBELUM + ACARA DISIMPAN */}
          {liveOverlaps.length > 0 && (
            <div className="rounded-2xl p-3 bg-[#FFF4EC] dark:bg-[#B65148]/18 border border-[#CB8654]/50 dark:border-[#DF9B80]/40 space-y-1.5 terra-animate-in">
              <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#9B3E36] dark:text-[#F4B8B0]">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Pertindihan Masa Dikesan ({liveOverlaps.length})</span>
              </div>
              <div className="space-y-0.5 pl-5">
                {liveOverlaps.map((hit) => (
                  <p key={hit.id} className="text-[11px] font-semibold text-[#7C4A2D] dark:text-[#F2C79B] truncate terra-tabular">
                    • {hit.title} ({hit.startClock}–{hit.endClock})
                  </p>
                ))}
              </div>
              <p className="text-[10.5px] text-[#8A522B] dark:text-[#DF9B80] pl-5">
                Laraskan masa atau terus simpan untuk merekod amaran di Notifikasi.
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE] mb-1 px-1">
                Kategori
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2.5 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32] text-[13px] font-semibold"
              >
                {Object.keys(CATEGORIES).map((c) => (
                  <option key={c} value={c}>
                    {TAKWIM_CATEGORY_META[c]?.label || c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE] mb-1 px-1">
                Lokasi
              </label>
              <input
                placeholder="Pilihan"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3 py-2.5 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32] text-[13px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#6E6E73] dark:text-[#9BA1AE] mb-1 px-1">
              Nota Ringkas
            </label>
            <textarea
              placeholder="Catatan tambahan (pilihan)..."
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F2F3F6] dark:bg-[#272A32] text-[13px]"
            />
          </div>
        </div>

        {error && <p className="text-[11px] font-semibold text-[#B65148] px-1">{error}</p>}

        <button
          type="button"
          onClick={() => {
            if (!form.title.trim()) {
              setError('Sila masukkan tajuk acara.');
              return;
            }
            if (computedDuration <= 0) {
              setError('Masa tamat mesti selepas masa mula.');
              return;
            }
            onSave({
              id: form.id,
              title: form.title.trim(),
              category: form.category,
              startDate: form.startDate,
              endDate: form.startDate,
              startTime: form.startTime,
              endTime: computedEndTime,
              durationMinutes: computedDuration,
              location: form.location,
              notes: form.notes,
              recurrence: 'None',
              reminder: 'None',
            });
          }}
          style={{ backgroundColor: '#B65148', color: '#FFFFFF' }}
          className="w-full py-3 rounded-full text-[13px] font-bold shadow-[0_10px_22px_-8px_rgba(182,81,72,0.58)] active:scale-[0.98] transition cursor-pointer"
        >
          {liveOverlaps.length > 0 ? 'Simpan Meskipun Bertindih' : 'Simpan Acara'}
        </button>
      </div>
    </div>
  );
}

function FlightModalForm({ initial, onClose, onSave }) {
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    id: initial?.id || null,
    airline: initial?.airline || 'Malaysia Airlines',
    flightNumber: initial?.flightNumber || '',
    pnr: initial?.pnr || '',
    depAirport: initial?.depAirport || 'KUL',
    arrAirport: initial?.arrAirport || 'PEN',
    depDate: initial?.depDate || '2027-06-01',
    depTime: initial?.depTime || '09:00',
    arrDate: initial?.arrDate || '2027-06-01',
    arrTime: initial?.arrTime || '10:00',
    terminal: initial?.terminal || 'Terminal 1',
    seat: initial?.seat || '12A',
    baggage: initial?.baggage || '20kg',
    price: initial?.price || 250,
    status: initial?.status || 'Confirmed',
    notes: initial?.notes || ''
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#1E2026] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C] max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">{form.id ? 'Edit Penerbangan' : 'Tambah Penerbangan'}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <input placeholder="Syarikat (cth: AirAsia)" value={form.airline} onChange={e => setForm({ ...form, airline: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="No. Flight (cth: AK 5110)" value={form.flightNumber} onChange={e => setForm({ ...form, flightNumber: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="Berlepas (KUL)" value={form.depAirport} onChange={e => setForm({ ...form, depAirport: e.target.value.toUpperCase() })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="Tiba (BKI)" value={form.arrAirport} onChange={e => setForm({ ...form, arrAirport: e.target.value.toUpperCase() })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input type="date" value={form.depDate} onChange={e => setForm({ ...form, depDate: e.target.value, arrDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input type="time" value={form.depTime} onChange={e => setForm({ ...form, depTime: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="PNR / Booking Ref" value={form.pnr} onChange={e => setForm({ ...form, pnr: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
            {['Confirmed', 'Checked-In', 'Delayed', 'Completed', 'Manual Update'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <input placeholder="Seat" value={form.seat} onChange={e => setForm({ ...form, seat: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input type="number" placeholder="Harga (RM)" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
        </div>
        {error && <p className="text-[11px] font-semibold text-[#B65148]">{error}</p>}
        <button
          onClick={() => {
            if (!form.flightNumber.trim()) { setError('Sila masukkan nombor penerbangan.'); return; }
            onSave({ ...form, arrDate: (form.arrDate || form.depDate) < form.depDate ? form.depDate : (form.arrDate || form.depDate) });
          }}
          className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold"
        >
          Simpan Penerbangan
        </button>
      </div>
    </div>
  );
}

function VacationModalForm({ initial, onClose, onSave }) {
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    id: initial?.id || null,
    name: initial?.name || '',
    destination: initial?.destination || '',
    startDate: initial?.startDate || '2027-08-28',
    endDate: initial?.endDate || '2027-09-01',
    accommodation: initial?.accommodation || '',
    transport: initial?.transport || '',
    budget: initial?.budget || 2500,
    notes: initial?.notes || ''
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#1E2026] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">Rancang Percutian Baharu</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-2.5 text-xs">
          <input placeholder="Nama Percutian" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input placeholder="Destinasi" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value, endDate: e.target.value > form.endDate ? e.target.value : form.endDate })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
            <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          </div>
          <input placeholder="Penginapan" value={form.accommodation} onChange={e => setForm({ ...form, accommodation: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <input type="number" placeholder="Bajet (RM)" value={form.budget} onChange={e => setForm({ ...form, budget: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
        </div>
        {error && <p className="text-[11px] font-semibold text-[#B65148]">{error}</p>}
        <button
          onClick={() => {
            if (!form.name.trim()) { setError('Sila masukkan nama percutian.'); return; }
            onSave({ ...form, endDate: form.endDate < form.startDate ? form.startDate : form.endDate });
          }}
          className="w-full py-2.5 rounded-xl bg-[#CB8654] text-white text-xs font-bold"
        >
          Simpan Percutian
        </button>
      </div>
    </div>
  );
}

function ReminderModalForm({ onClose, onSave }) {
  const [error, setError] = useState('');
  const [form, setForm] = useState({ title: '', date: '2027-01-10', time: '09:00', category: 'Personal', priority: 'Medium' });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-[#1E2026] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">Tambah Peringatan</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-2.5 text-xs">
          <input placeholder="Tajuk Peringatan" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
            <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]" />
          </div>
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32]">
            {Object.keys(CATEGORIES).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {error && <p className="text-[11px] font-semibold text-[#B65148]">{error}</p>}
        <button
          onClick={() => {
            if (!form.title.trim()) { setError('Sila masukkan tajuk peringatan.'); return; }
            onSave(form);
          }}
          className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold"
        >
          Simpan Peringatan
        </button>
      </div>
    
    </div>
  );
}

export default function App() {
  const [phase1DbReady, setPhase1DbReady] = React.useState(false);

  React.useEffect(() => {
    saveToIDB('alc_phase2_init', true).finally(() => setPhase1DbReady(true));
  }, []);

  return (
    <MalaysiaStateProvider phase1DbReady={phase1DbReady}>
      <Phase1AppInner />
      <FirstTimeStateModal />
      <TerraAmbientBackdrop />
      <TransferModalHost />
      <PwaStatusBanner />
    </MalaysiaStateProvider>
  );
}

