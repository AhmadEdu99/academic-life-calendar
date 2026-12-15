// @ts-nocheck
import { PwaStatusBanner } from './modules/pwa/PwaStatusBanner';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { TerraAmbientBackdrop, TerraDashboardHero, TerraDigitalClock } from './modules/terra-ui';
import { ALC_IDB_VERSION, runSafeSchemaMigration } from './modules/malaysia-state/dbConfig';
import { MalaysiaStateProvider, useMalaysiaState } from './modules/malaysia-state/StateContext';
import { StateSelector, FirstTimeStateModal } from './modules/malaysia-state/StateSelector';
import { TransferModalHost, openTransferModal } from './modules/calendar-transfer/TransferModal';
import { TravelPlannerPanel } from './modules/life-travel';
import {
  KPM_ACADEMIC_2027,
  PAYDAYS_2027,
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
  LayoutDashboard, Calendar as CalendarIcon, GraduationCap, Flag, Plane, Palmtree,
  Bell, BarChart3, Settings, Search, Sun, Moon, Plus, ChevronLeft, ChevronRight,
  MapPin, Clock, AlertTriangle, CheckCircle2, Info, Trash2, Edit3, Download,
  Upload, FileText, Check, X, Sparkles, Compass, Calculator, ShieldCheck,
  Briefcase, Wallet, Luggage, ListChecks, RefreshCw, Menu, ExternalLink,
  CalendarDays, Filter, ArrowRight, Eye, BellRing, History, Database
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
  'Academic': { color: '#B65148', bg: 'bg-[#E8DFCD] text-[#B65148] dark:bg-[#3A312A] dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'School Events': { color: '#4F46E5', bg: 'bg-[#E8DFCD] text-[#B65148] dark:bg-indigo-900/40 dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'Examination': { color: '#DC2626', bg: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300', dot: 'bg-red-600' },
  'Public Holiday': { color: '#E11D48', bg: 'bg-[#F4DFDC] text-[#9B3E36] dark:bg-rose-900/40 dark:text-[#DF9B80]', dot: 'bg-[#B65148]' },
  'State Holiday': { color: '#D97706', bg: 'bg-[#F3E4D5] text-[#9F5E32] dark:bg-amber-900/40 dark:text-[#DF9B80]', dot: 'bg-[#CB8654]' },
  'School Holiday': { color: '#059669', bg: 'bg-[#E6ECDC] text-[#5D6B47] dark:bg-emerald-900/40 dark:text-[#9BAA7D]', dot: 'bg-[#7E8E64]' },
  'KPM Additional Holiday': { color: '#0D9488', bg: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300', dot: 'bg-teal-600' },
  'Payday': { color: '#16A34A', bg: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300', dot: 'bg-green-600' },
  'Meeting': { color: '#7C3AED', bg: 'bg-[#F0E1D4] text-[#9F5D34] dark:bg-purple-900/40 dark:text-[#DF9B80]', dot: 'bg-[#CB8654]' },
  'Personal': { color: '#475569', bg: 'bg-[#E8DFCD] text-[#52473E] dark:bg-[#3A312A] dark:text-[#D5C9B8]', dot: 'bg-slate-500' },
  'Flight': { color: '#0284C7', bg: 'bg-[#E8DFCD] text-[#8F5531] dark:bg-sky-900/40 dark:text-sky-300', dot: 'bg-sky-600' },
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
      req.onsuccess = (e) => {
        const db = e.target.result;
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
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
      req.onsuccess = (e) => {
        const db = e.target.result;
        const tx = db.transaction(IDB_STORE, 'readonly');
        const getReq = tx.objectStore(IDB_STORE).get(key);
        getReq.onsuccess = () => resolve(getReq.result || null);
        getReq.onerror = () => resolve(null);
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

function Phase1AppInner() {
  // Core Navigation & UI State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  // App Data State
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [flights, setFlights] = useState(INITIAL_FLIGHTS);
  const [vacations, setVacations] = useState(INITIAL_VACATIONS);
  const [reminders, setReminders] = useState(INITIAL_REMINDERS);
  const [auditLogs, setAuditLogs] = useState([
    { id: 'log-1', time: new Date().toLocaleTimeString('ms-MY'), action: 'Sistem dimulakan dengan data rasmi KPM 2027 & SPANM Bil. 5/2026.' }
  ]);
  const [idbStatus, setIdbStatus] = useState('Active');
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
    })();
  }, []);

  // Auto-save to IndexedDB whenever core state changes
  useEffect(() => {
    saveToIDB('alc_state_v1', {
      events, flights, vacations, reminders, selectedStateId, selectedYear, darkMode, showPaydays
    }).then(ok => setIdbStatus(ok ? 'Synced (IndexedDB)' : 'In-Memory Mode'));
  }, [events, flights, vacations, reminders, selectedStateId, selectedYear, darkMode, showPaydays]);

  // Sync calendar cursor year when selectedYear changes
  useEffect(() => {
    setCalCursor(prev => new Date(selectedYear, prev.getMonth(), 1));
  }, [selectedYear]);

  const currentState = useMemo(
    () => MALAYSIA_STATES.find(s => s.id === selectedStateId) || MALAYSIA_STATES[0],
    [selectedStateId]
  );

  const todayISO = useMemo(() => formatDateISO(new Date()), []);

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

  // Conflict Detection Engine (Non-destructive)
  const conflicts = useMemo(() => {
    const found = [];
    const checkPairs = [
      ...events.map(e => ({ id: e.id, title: e.title, category: e.category, start: e.startDate, end: e.endDate })),
      ...flights.map(f => ({ id: f.id, title: `Penerbangan ${f.flightNumber}`, category: 'Flight', start: f.depDate, end: f.arrDate || f.depDate })),
      ...vacations.map(v => ({ id: v.id, title: v.name, category: 'Vacation', start: v.startDate, end: v.endDate }))
    ];

    for (let i = 0; i < checkPairs.length; i++) {
      for (let j = i + 1; j < checkPairs.length; j++) {
        const a = checkPairs[i];
        const b = checkPairs[j];
        // Ignore Flight inside its own Vacation unless it's Exam/Meeting overlap
        if ((a.category === 'Flight' && b.category === 'Vacation') || (a.category === 'Vacation' && b.category === 'Flight')) continue;
        if (a.start <= b.end && b.start <= a.end) {
          found.push({
            id: `conf-${a.id}-${b.id}`,
            itemA: a,
            itemB: b,
            suggestion: `Pertindihan dikesan antara "${a.title}" dan "${b.title}". Sila semak dan laraskan tarikh secara manual jika perlu.`
          });
        }
      }
    }

    // Check if Vacation overlaps with 2027 KPM School Days (non-break)
    if (!customInstitution) {
      const kpmTerms = KPM_ACADEMIC_2027[currentState.group].terms.filter(t => t.type === 'school');
      vacations.forEach(v => {
        kpmTerms.forEach(term => {
          if (v.startDate <= term.end && term.start <= v.endDate) {
            found.push({
              id: `conf-sch-${v.id}-${term.id}`,
              itemA: { title: v.name, category: 'Vacation', start: v.startDate, end: v.endDate },
              itemB: { title: term.name, category: 'Academic', start: term.start, end: term.end },
              suggestion: `Percutian "${v.name}" bertindih dengan hari persekolahan (${term.name}). Pertimbangkan Cuti Penggal KPM.`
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
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Academic & Life Calendar//Malaysia Edition//MY',
      'CALSCALE:GREGORIAN',
    ];
    masterItems.forEach(item => {
      const dtStart = item.startDate.replace(/-/g, '');
      const dtEnd = item.endDate.replace(/-/g, '');
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:${item.id}@academiclifecalendar.my`);
      lines.push(`DTSTART;VALUE=DATE:${dtStart}`);
      lines.push(`DTEND;VALUE=DATE:${dtEnd}`);
      lines.push(`SUMMARY:${item.title}`);
      lines.push(`DESCRIPTION:${(item.notes || '').replace(/\n/g, ' ')}`);
      lines.push(`LOCATION:${item.location || currentState.name}`);
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    downloadFile(lines.join('\r\n'), `Academic_Life_Calendar_${currentState.id}_${selectedYear}.ics`, 'text/calendar;charset=utf-8;');
    logAudit('Eksport iCalendar (.ics) berjaya.');
    showToast('Fail .ICS (Apple/Google Calendar) berjaya dimuat turun!');
  };

  const handleExportJSON = () => {
    const backup = { version: 1, exportedAt: new Date().toISOString(), selectedStateId, selectedYear, events, flights, vacations, reminders };
    downloadFile(JSON.stringify(backup, null, 2), `ALC_Backup_${formatDateISO(new Date())}.json`, 'application/json');
    logAudit('Backup penuh JSON dimuat turun.');
    showToast('Backup JSON berjaya disimpan!');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.events) setEvents(parsed.events);
        if (parsed.flights) setFlights(parsed.flights);
        if (parsed.vacations) setVacations(parsed.vacations);
        if (parsed.reminders) setReminders(parsed.reminders);
        if (parsed.selectedStateId) setSelectedStateId(parsed.selectedStateId);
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
    if (formData.id) {
      setEvents(prev => prev.map(e => e.id === formData.id ? formData : e));
      logAudit(`Acara dikemas kini: ${formData.title}`);
      showToast('Acara berjaya dikemas kini');
    } else {
      const newEvt = { ...formData, id: `evt-${Date.now()}` };
      setEvents(prev => [...prev, newEvt]);
      logAudit(`Acara ditambah: ${newEvt.title}`);
      showToast('Acara baharu ditambah ke Master Calendar');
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
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar', label: 'Master Calendar', icon: CalendarIcon },
    { id: 'academic', label: 'Academic Calendar', icon: GraduationCap },
    { id: 'holidays', label: 'Holidays & Intel', icon: Flag },
    { id: 'flights', label: 'Flight Manager', icon: Plane },
    { id: 'vacations', label: 'Vacation Planner', icon: Palmtree },
    { id: 'reminders', label: 'Reminders & Alerts', icon: Bell, badge: reminders.filter(r => !r.read).length + conflicts.length },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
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
      <div className="min-h-screen flex bg-[#F5F5F7] dark:bg-[#0B0F19] text-[#3B332C] dark:text-[#F4EDE2] transition-colors duration-200">

        {/* DESKTOP LEFT SIDEBAR */}
        <aside className={`hidden lg:flex flex-col border-r border-[#E8DFCD]/80 dark:border-[#493D32] bg-[#FFFCF6]/85 dark:bg-[#302B25]/85 backdrop-blur-xl transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} sticky top-0 h-screen z-30 print:hidden`}>
          <div className="p-4 flex items-center justify-between border-b border-[#E8DFCD]/70 dark:border-[#493D32]">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#B65148] to-[#7C3AED] flex items-center justify-center text-white shadow-md shrink-0">
                <CalendarDays className="w-5 h-5" />
              </div>
              {sidebarOpen && (
                <div className="truncate">
                  <h1 className="text-sm font-bold tracking-tight leading-tight">ACADEMIC & LIFE</h1>
                  <p className="text-[10px] font-medium text-[#81776B] dark:text-[#B8AA98]">Malaysia Edition</p>
                </div>
              )}
            </div>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A] text-[#81776B]">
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
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#B65148] text-white shadow-sm shadow-blue-500/25'
                      : 'text-[#6B6156] dark:text-[#D5C9B8] hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A]/70'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {sidebarOpen && <span className="truncate flex-1 text-left">{item.label}</span>}
                  {sidebarOpen && item.badge > 0 && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-[#FFFCF6]/25 text-white' : 'bg-[#B65148] text-white'}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {sidebarOpen && (
            <div className="p-3 m-3 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/40 dark:to-purple-950/40 border border-blue-100 dark:border-[#493D32]/40">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B65148] dark:text-[#DF9B80]">
                <ShieldCheck className="w-4 h-4" />
                <span>KPM 2027 Verified</span>
              </div>
              <p className="text-[11px] text-[#6B6156] dark:text-[#B8AA98] mt-1">
                {currentState.name} • Kumpulan {currentState.group}
              </p>
              <p className="text-[10px] text-[#968B7D] dark:text-[#81776B] mt-1 flex items-center gap-1">
                <Database className="w-3 h-3" /> {idbStatus}
              </p>
            </div>
          )}
        </aside>

        {/* MOBILE SLIDE-OUT DRAWER */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            <div className="relative w-72 max-w-[85vw] bg-[#FFFCF6] dark:bg-[#302B25] h-full shadow-2xl p-4 flex flex-col z-10">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8DFCD] dark:border-[#493D32]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#B65148] to-[#7C3AED] flex items-center justify-center text-white">
                    <CalendarDays className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">ACADEMIC & LIFE</p>
                    <p className="text-[10px] text-[#81776B]">One Calendar. Every State.</p>
                  </div>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A]">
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
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium ${
                        activeTab === item.id ? 'bg-[#B65148] text-white' : 'text-[#52473E] dark:text-[#D5C9B8]'
                      }`}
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
        <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">

          {/* TOP GLOBAL HEADER */}
          <header className="sticky top-0 z-20 bg-[#FFFCF6]/85 dark:bg-[#302B25]/85 backdrop-blur-xl border-b border-[#E8DFCD]/80 dark:border-[#493D32] px-4 lg:px-6 py-3 print:hidden terra-glass relative z-20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]">
                  <Menu className="w-5 h-5" />
                </button>

                {/* Global State Selector Pill */}
                <StateSelector onChangedToast={showToast} />
              <button
                type="button"
                onClick={openTransferModal}
                title="Sandaran Data JSON & Eksport Kalendar (.ICS)"
                className="flex items-center gap-1.5 bg-[#E8DFCD]/70 dark:bg-[#3A312A]/90 hover:bg-[#E8DFCD] dark:hover:bg-[#493D32] px-3 py-1.5 rounded-full border border-[#E8DFCD]/80 dark:border-[#493D32] text-xs font-semibold transition cursor-pointer"
              >
                <span>Sandaran / .ICS</span>
              </button>

                {/* Year Selector Pill */}
                <div className="flex items-center bg-[#E8DFCD]/70 dark:bg-[#3A312A]/90 p-0.5 rounded-full border border-[#E8DFCD]/80 dark:border-[#493D32]">
                  {[2027].map(yr => (
                    <button
                      key={yr}
                      onClick={() => setSelectedYear(yr)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                        selectedYear === yr
                          ? 'bg-[#FFFCF6] dark:bg-slate-700 text-[#B65148] dark:text-[#DF9B80] shadow-sm'
                          : 'text-[#81776B] hover:text-[#52473E] dark:text-[#B8AA98]'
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
                  <Search className="w-4 h-4 text-[#968B7D] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                    placeholder="Cari cuti, acara, flight..."
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#E8DFCD]/70 dark:bg-[#3A312A] border border-transparent focus:border-[#B65148] rounded-full focus:outline-none transition-all"
                  />
                  {searchResults.length > 0 && (
                    <div className="absolute right-0 mt-2 w-80 bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl shadow-xl border border-[#E8DFCD] dark:border-[#493D32] p-2 z-50">
                      <p className="text-[10px] font-semibold text-[#968B7D] px-2 py-1 uppercase">Hasil Carian</p>
                      {searchResults.map(res => (
                        <button
                          key={res.id}
                          onClick={() => {
                            setDayDrawerDate(res.startDate);
                            setGlobalSearch('');
                          }}
                          className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A] flex items-center justify-between gap-2"
                        >
                          <div className="truncate">
                            <p className="text-xs font-semibold truncate">{res.title}</p>
                            <p className="text-[10px] text-[#81776B]">{formatDisplayDate(res.startDate)} • {res.category}</p>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#968B7D] shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setActiveTab('reminders')}
                  className="relative p-2 rounded-full bg-[#E8DFCD]/70 dark:bg-[#3A312A] hover:bg-[#E8DFCD] dark:hover:bg-[#493D32] transition-colors"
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
                  className="p-2 rounded-full bg-[#E8DFCD]/70 dark:bg-[#3A312A] hover:bg-[#E8DFCD] dark:hover:bg-[#493D32] transition-colors"
                  title="Tukar Tema"
                >
                  {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#6B6156]" />}
                </button>
              </div>
            </div>
          </header>

          {/* DYNAMIC MODULE CONTENT */}
          <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto space-y-6 pb-24 md:pb-8 relative z-10">

            {/* ============================================================== */}
            {/* MODULE 1: SMART DASHBOARD                                      */}
            {/* ============================================================== */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
            <TerraDashboardHero
              stateName={currentState?.name}
              groupLabel={currentState?.group}
              year={selectedYear}
              darkMode={darkMode}
              onToggleDark={() => setDarkMode(!darkMode)}
              onNavigate={setActiveTab}
            />
                {/* Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-[#B65148] via-[#B65148] to-[#7C3AED] p-6 text-white shadow-lg shadow-blue-500/15">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                        One Calendar. Every State. Every Plan.
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                        {new Date().toLocaleDateString('ms-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                      </h2>
                      <div className="flex flex-wrap items-center gap-2 mt-3">
                        <span className="px-3 py-1 rounded-full bg-[#FFFCF6]/20 backdrop-blur-md text-xs font-semibold">
                          📍 {currentState.name}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#FFFCF6]/20 backdrop-blur-md text-xs font-semibold">
                          🎓 KPM Kumpulan {currentState.group} ({currentState.group === 'A' ? 'Cuti Jum-Sab' : 'Cuti Sab-Ahd'})
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#FFFCF6]/20 backdrop-blur-md text-xs font-semibold">
                          📅 Tahun Akademik {selectedYear}
                        </span>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => setEventModal({ open: true, data: null })} className="px-3.5 py-2 rounded-xl bg-[#FFFCF6] text-[#B65148] font-semibold text-xs flex items-center gap-1.5 shadow-sm hover:bg-[#E8DFCD]/65 transition">
                        <Plus className="w-3.5 h-3.5" /> Add Event
                      </button>
                      <button onClick={() => setFlightModal({ open: true, data: null })} className="px-3.5 py-2 rounded-xl bg-[#FFFCF6]/15 hover:bg-[#FFFCF6]/25 backdrop-blur-md text-white font-semibold text-xs flex items-center gap-1.5 transition">
                        <Plane className="w-3.5 h-3.5" /> Add Flight
                      </button>
                      <button onClick={() => setVacationModal({ open: true, data: null })} className="px-3.5 py-2 rounded-xl bg-[#FFFCF6]/15 hover:bg-[#FFFCF6]/25 backdrop-blur-md text-white font-semibold text-xs flex items-center gap-1.5 transition">
                        <Palmtree className="w-3.5 h-3.5" /> Plan Vacation
                      </button>
                      <button onClick={() => setReminderModal({ open: true })} className="px-3.5 py-2 rounded-xl bg-[#FFFCF6]/15 hover:bg-[#FFFCF6]/25 backdrop-blur-md text-white font-semibold text-xs flex items-center gap-1.5 transition">
                        <Bell className="w-3.5 h-3.5" /> Reminder
                      </button>
                      <button onClick={() => { setActiveTab('holidays'); setHolidaySubTab('checker'); }} className="px-3.5 py-2 rounded-xl bg-[#FFFCF6]/15 hover:bg-[#FFFCF6]/25 backdrop-blur-md text-white font-semibold text-xs flex items-center gap-1.5 transition">
                        <Search className="w-3.5 h-3.5" /> Is It a Holiday?
                      </button>
                    </div>
                  </div>
                </div>

                {/* Conflict Alert Banner */}
                {conflicts.length > 0 && (
                  <div className="rounded-2xl bg-[#F7ECE0] dark:bg-[#3D3025] border border-amber-200 dark:border-amber-800/60 p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#CB8654] dark:text-amber-400 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
                          {conflicts.length} Pertindihan Jadual Dikesan
                        </p>
                        <p className="text-xs text-[#9F5E32] dark:text-[#DF9B80]">{conflicts[0].suggestion}</p>
                      </div>
                    </div>
                    <button onClick={() => setActiveTab('reminders')} className="px-3 py-1.5 rounded-xl bg-[#CB8654] text-white text-xs font-semibold shrink-0">
                      Semak
                    </button>
                  </div>
                )}

                {/* KPI Stat Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
                  {[
                    { label: 'Baki Hari Sekolah', value: `${remainingSchoolDays2027} hari`, sub: `Kump. ${currentState.group} (2027)`, icon: GraduationCap, color: 'text-[#B65148] bg-[#E8DFCD]/65 dark:bg-blue-950/50' },
                    { label: `Cuti ${selectedYear}`, value: stateHolidaysForYear.length, sub: currentState.name, icon: Flag, color: 'text-[#B65148] bg-[#F9EAE8] dark:bg-rose-950/50' },
                    { label: 'Acara Peribadi', value: events.length, sub: 'Master Calendar', icon: CalendarIcon, color: 'text-[#B65148] bg-[#E8DFCD]/70 dark:bg-indigo-950/50' },
                    { label: 'Penerbangan', value: flights.length, sub: flights[0] ? `${flights[0].depAirport}→${flights[0].arrAirport}` : 'Tiada', icon: Plane, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/50' },
                    { label: 'Peringatan Aktif', value: reminders.filter(r => !r.read).length, sub: 'Belum dibaca', icon: Bell, color: 'text-[#CB8654] bg-[#F5E9DF] dark:bg-purple-950/50' },
                    {
                      label: 'Countdown Cuti',
                      value: vacations[0] ? `${Math.max(0, daysBetween(todayISO, vacations[0].startDate))} hari` : '-',
                      sub: vacations[0] ? vacations[0].destination : 'Tiada pelan',
                      icon: Palmtree,
                      color: 'text-[#7E8E64] bg-[#EEF2E7] dark:bg-emerald-950/50'
                    },
                  ].map((kpi, i) => {
                    const Icon = kpi.icon;
                    return (
                      <div key={i} className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-4 border border-[#E8DFCD]/80 dark:border-[#493D32] shadow-sm">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${kpi.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <p className="text-xl font-bold tracking-tight">{kpi.value}</p>
                        <p className="text-xs font-semibold text-[#52473E] dark:text-[#D5C9B8] mt-0.5">{kpi.label}</p>
                        <p className="text-[10px] text-[#81776B] truncate">{kpi.sub}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Dashboard Widgets Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  {/* Upcoming Holidays for Selected State */}
                  <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD]/80 dark:border-[#493D32] shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <Flag className="w-4 h-4 text-rose-500" /> Cuti Negeri {currentState.name} ({selectedYear})
                      </h3>
                      <button onClick={() => setActiveTab('holidays')} className="text-xs text-[#B65148] font-semibold">Lihat Semua</button>
                    </div>
                    <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                      {stateHolidaysForYear.slice(0, 6).map(h => (
                        <div key={h.id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F1E8] dark:bg-[#3A312A]/80">
                          <div className="min-w-0 pr-2">
                            <p className="text-xs font-bold truncate">{h.name}</p>
                            <p className="text-[11px] text-[#81776B]">{formatDisplayDate(h.date)} • {h.subType}</p>
                          </div>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                            h.status === 'Verified' ? 'bg-[#E6ECDC] text-[#5D6B47] dark:bg-emerald-900/40 dark:text-[#9BAA7D]' : 'bg-[#F3E4D5] text-[#9F5E32]'
                          }`}>
                            {h.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Next Payday (SPANM 2027) & Upcoming Events */}
                  <div className="space-y-5">
                    {showPaydays && (
                      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 rounded-2xl p-5 border border-[#C7D1B7]/70 dark:border-emerald-800/50">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#5D6B47] dark:text-[#9BAA7D] flex items-center gap-1.5">
                            <Wallet className="w-4 h-4" /> Tarikh Gaji Penjawat Awam 2027
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-200/70 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200">
                            SPANM Bil. 5/2026
                          </span>
                        </div>
                        <div className="mt-3 flex items-baseline justify-between">
                          <div>
                            <p className="text-lg font-bold text-emerald-900 dark:text-emerald-100">25 Januari 2027</p>
                            <p className="text-xs text-[#5D6B47] dark:text-[#9BAA7D]">Gaji Pertama 2027 (Isnin) • JANM</p>
                          </div>
                          <button onClick={() => setActiveTab('calendar')} className="text-xs font-semibold text-[#5D6B47] dark:text-[#9BAA7D] underline">
                            Jadual Penuh
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD]/80 dark:border-[#493D32] shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-sm">Acara Terdekat</h3>
                        <button onClick={() => setEventModal({ open: true, data: null })} className="text-xs text-[#B65148] font-semibold">+ Tambah</button>
                      </div>
                      <div className="space-y-2.5">
                        {events.length === 0 ? (
                          <p className="text-xs text-[#81776B]">Tiada acara dijadualkan.</p>
                        ) : events.slice(0, 3).map(ev => (
                          <div key={ev.id} className="p-2.5 rounded-xl bg-[#F5F1E8] dark:bg-[#3A312A]/80 flex items-center justify-between">
                            <div>
                              <p className="text-xs font-bold">{ev.title}</p>
                              <p className="text-[11px] text-[#81776B]">{formatDisplayDate(ev.startDate)} • {ev.startTime}</p>
                            </div>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${CATEGORIES[ev.category]?.bg || ''}`}>
                              {ev.category}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Upcoming Flight & Vacation */}
                  <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD]/80 dark:border-[#493D32] shadow-sm flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                        <Plane className="w-4 h-4 text-sky-500" /> Penerbangan & Percutian
                      </h3>
                      {flights[0] && (
                        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 text-white mb-3">
                          <div className="flex justify-between text-[11px] opacity-90">
                            <span>{flights[0].airline}</span>
                            <span className="font-mono font-bold">{flights[0].flightNumber}</span>
                          </div>
                          <div className="flex items-center justify-between my-2">
                            <span className="text-xl font-black">{flights[0].depAirport}</span>
                            <ArrowRight className="w-4 h-4 opacity-80" />
                            <span className="text-xl font-black">{flights[0].arrAirport}</span>
                          </div>
                          <div className="flex justify-between text-[11px] opacity-90">
                            <span>{formatDisplayDate(flights[0].depDate)} • {flights[0].depTime}</span>
                            <span>Seat {flights[0].seat}</span>
                          </div>
                        </div>
                      )}
                      {vacations[0] && (
                        <div className="p-3.5 rounded-2xl bg-[#F5E9DF] dark:bg-[#3A312A] border border-purple-100 dark:border-purple-900/50">
                          <p className="text-xs font-bold text-purple-900 dark:text-purple-200">🌴 {vacations[0].name}</p>
                          <p className="text-[11px] text-[#9F5D34] dark:text-[#DF9B80] mt-1">
                            {formatDisplayDate(vacations[0].startDate)} – {formatDisplayDate(vacations[0].endDate)} ({daysBetween(vacations[0].startDate, vacations[0].endDate) + 1} Hari)
                          </p>
                        </div>
                      )}
                    </div>
                    <button onClick={() => setActiveTab('vacations')} className="w-full py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-xs font-semibold hover:bg-[#E8DFCD] dark:hover:bg-[#493D32] transition">
                      Urus Pelan Percutian
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 2: INTERACTIVE MASTER CALENDAR                          */}
            {/* ============================================================== */}
            {activeTab === 'calendar' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFFCF6] dark:bg-[#302B25] p-4 rounded-2xl border border-[#E8DFCD]/80 dark:border-[#493D32] shadow-sm">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setCalCursor(new Date(calCursor.getFullYear(), calCursor.getMonth() - 1, 1))} className="p-2 rounded-xl hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A]">
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <h2 className="text-base sm:text-lg font-bold min-w-[160px] text-center">
                      {calView === 'yearly' ? calCursor.getFullYear() : `${MONTH_NAMES[calCursor.getMonth()]} ${calCursor.getFullYear()}`}
                    </h2>
                    <button onClick={() => setCalCursor(new Date(calCursor.getFullYear(), calCursor.getMonth() + 1, 1))} className="p-2 rounded-xl hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A]">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* 5 Calendar Views Switcher */}
                  <div className="flex items-center bg-[#E8DFCD]/70 dark:bg-[#3A312A] p-1 rounded-xl">
                    {['monthly', 'weekly', 'daily', 'yearly', 'agenda'].map(v => (
                      <button
                        key={v}
                        onClick={() => setCalView(v)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                          calView === v ? 'bg-[#FFFCF6] dark:bg-slate-700 text-[#B65148] shadow-sm' : 'text-[#81776B]'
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

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {Object.keys(CATEGORIES).map(cat => {
                    const active = activeCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        onClick={() => setActiveCategories(prev => active ? prev.filter(c => c !== cat) : [...prev, cat])}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 border transition ${
                          active ? 'bg-[#FFFCF6] dark:bg-[#3A312A] border-[#D9CCB6] dark:border-[#493D32] shadow-xs' : 'opacity-40 border-transparent'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${CATEGORIES[cat].dot}`} />
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* MONTHLY VIEW (With Drag & Drop) */}
                {calView === 'monthly' && (() => {
                  const year = calCursor.getFullYear();
                  const month = calCursor.getMonth();
                  const firstDay = new Date(year, month, 1).getDay();
                  const daysInMonth = new Date(year, month + 1, 0).getDate();
                  const cells = [];
                  for (let i = 0; i < firstDay; i++) cells.push(null);
                  for (let d = 1; d <= daysInMonth; d++) cells.push(formatDateISO(new Date(year, month, d)));

                  return (
                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl border border-[#E8DFCD]/80 dark:border-[#493D32] overflow-hidden shadow-sm">
                      <div className="grid grid-cols-7 border-b border-[#E8DFCD] dark:border-[#493D32] bg-[#F5F1E8] dark:bg-[#3A312A]/70">
                        {DAY_SHORT.map((d, idx) => (
                          <div key={d} className={`py-2.5 text-center text-xs font-bold ${currentState.weekend.includes(idx) ? 'text-rose-500' : 'text-[#81776B]'}`}>
                            {d}
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 auto-rows-fr">
                        {cells.map((iso, idx) => {
                          if (!iso) return <div key={`empty-${idx}`} className="min-h-[96px] border-b border-r border-[#E8DFCD] dark:border-[#493D32]/60 bg-[#F5F1E8]/40 dark:bg-[#302B25]/40" />;
                          const dayItems = masterItems.filter(it => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate));
                          const isWknd = currentState.weekend.includes(getDayOfWeek(iso));
                          const dayNum = Number(iso.split('-')[2]);

                          return (
                            <div
                              key={iso}
                              onClick={() => setDayDrawerDate(iso)}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={() => handleDropOnDate(iso)}
                              className={`min-h-[100px] p-1.5 border-b border-r border-[#E8DFCD] dark:border-[#493D32]/60 cursor-pointer hover:bg-[#E8DFCD]/65/40 dark:hover:bg-blue-950/20 transition ${
                                isWknd ? 'bg-[#F5F1E8]/70 dark:bg-[#3A312A]/20' : ''
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full ${
                                  iso === todayISO ? 'bg-[#B65148] text-white' : isWknd ? 'text-rose-500' : ''
                                }`}>
                                  {dayNum}
                                </span>
                                {dayItems.length > 3 && <span className="text-[9px] text-[#968B7D]">+{dayItems.length - 3}</span>}
                              </div>
                              <div className="space-y-1">
                                {dayItems.slice(0, 3).map(it => (
                                  <div
                                    key={it.id}
                                    draggable={!it.readonly}
                                    onDragStart={() => !it.readonly && setDraggedEventId(it.id)}
                                    className={`text-[10px] font-semibold px-1.5 py-0.5 rounded truncate ${CATEGORIES[it.category]?.bg || ''}`}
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
                          <div key={iso} onClick={() => setDayDrawerDate(iso)} className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-3 border border-[#E8DFCD] dark:border-[#493D32] min-h-[240px] cursor-pointer hover:border-[#B65148]">
                            <p className="text-xs font-bold text-[#81776B]">{DAY_SHORT[getDayOfWeek(iso)]}</p>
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

                {/* DAILY VIEW */}
                {calView === 'daily' && (() => {
                  const iso = formatDateISO(calCursor);
                  const dayItems = masterItems.filter(it => activeCategories.includes(it.category) && isDateInRange(iso, it.startDate, it.endDate));
                  return (
                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-6 border border-[#E8DFCD] dark:border-[#493D32] space-y-4">
                      <h3 className="text-lg font-bold">{formatDisplayDate(iso)} ({DAY_SHORT[getDayOfWeek(iso)]})</h3>
                      {dayItems.length === 0 ? (
                        <p className="text-sm text-[#81776B]">Tiada acara atau cuti pada tarikh ini.</p>
                      ) : dayItems.map(it => (
                        <div key={it.id} className="p-4 rounded-2xl bg-[#F5F1E8] dark:bg-[#3A312A]/80 flex items-center justify-between">
                          <div>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[it.category]?.bg || ''}`}>{it.category}</span>
                            <p className="font-bold text-sm mt-1">{it.title}</p>
                            <p className="text-xs text-[#81776B]">{it.startTime} • {it.location}</p>
                            {it.notes && <p className="text-xs text-[#6B6156] dark:text-[#B8AA98] mt-1">{it.notes}</p>}
                          </div>
                        </div>
                      ))}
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
                        <div key={mName} className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-3.5 border border-[#E8DFCD] dark:border-[#493D32]">
                          <p className="text-xs font-bold text-[#B65148] mb-2">{mName} {yr}</p>
                          <div className="grid grid-cols-7 gap-1 text-center text-[10px]">
                            {DAY_SHORT.map(d => <span key={d} className="text-[#968B7D] font-semibold">{d[0]}</span>)}
                            {mCells.map((day, i) => {
                              if (!day) return <span key={i} />;
                              const iso = `${yr}-${String(mIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                              const hasHol = stateHolidaysForYear.some(h => h.date === iso);
                              return (
                                <button
                                  key={i}
                                  onClick={() => setDayDrawerDate(iso)}
                                  className={`py-1 rounded-md font-semibold ${hasHol ? 'bg-[#B65148] text-white' : 'hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A]'}`}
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

                {/* AGENDA VIEW */}
                {calView === 'agenda' && (
                  <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD] dark:border-[#493D32] space-y-2.5">
                    {masterItems
                      .filter(it => activeCategories.includes(it.category) && it.startDate.startsWith(String(selectedYear)))
                      .sort((a, b) => a.startDate.localeCompare(b.startDate))
                      .map(it => (
                        <div key={it.id} onClick={() => setDayDrawerDate(it.startDate)} className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F5F1E8] dark:hover:bg-[#3A312A]/60 border border-[#E8DFCD] dark:border-[#493D32] cursor-pointer">
                          <div className="flex items-center gap-3">
                            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${CATEGORIES[it.category]?.dot || 'bg-slate-400'}`} />
                            <div>
                              <p className="text-sm font-bold">{it.title}</p>
                              <p className="text-xs text-[#81776B]">{formatDisplayDate(it.startDate)} {it.endDate !== it.startDate ? `– ${formatDisplayDate(it.endDate)}` : ''} • {it.location}</p>
                            </div>
                          </div>
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${CATEGORIES[it.category]?.bg || ''}`}>{it.category}</span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* ============================================================== */}
            {/* MODULE 3: ACADEMIC CALENDAR (KPM 2027 OFFICIAL DATA)           */}
            {/* ============================================================== */}
            {activeTab === 'academic' && (() => {
              const kpm = KPM_ACADEMIC_2027[currentState.group];
              const kpmAddHols = OFFICIAL_HOLIDAYS.filter(h => h.year === 2027 && h.category === 'KPM Additional Holiday' && h.states.includes(selectedStateId));
              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FFFCF6] dark:bg-[#302B25] p-5 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E8DFCD] text-[#B65148] dark:bg-blue-900/50 dark:text-[#DF9B80] text-xs font-bold">
                          KPM 2027 Rasmi (Lampiran {currentState.group})
                        </span>
                        <a href="https://www.moe.gov.my/" target="_blank" rel="noreferrer" className="text-xs text-[#B65148] flex items-center gap-1 hover:underline">
                          moe.gov.my <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <h2 className="text-xl font-bold mt-1">Kalendar Akademik {currentState.name} — Kumpulan {currentState.group}</h2>
                      <p className="text-xs text-[#81776B] mt-0.5">{kpm.groupName}</p>
                    </div>
                    <label className="flex items-center gap-2 text-xs font-semibold bg-[#E8DFCD]/70 dark:bg-[#3A312A] px-3 py-2 rounded-xl cursor-pointer">
                      <input type="checkbox" checked={customInstitution} onChange={(e) => setCustomInstitution(e.target.checked)} className="rounded" />
                      Mod Institusi Bukan-KPM (IPTA/Swasta)
                    </label>
                  </div>

                  {customInstitution ? (
                    <div className="bg-[#F7ECE0] dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 text-center">
                      <GraduationCap className="w-10 h-10 text-[#CB8654] mx-auto mb-2" />
                      <h3 className="font-bold text-base">Mod Kalendar Institusi Tersuai Aktif</h3>
                      <p className="text-xs text-[#6B6156] dark:text-[#B8AA98] max-w-lg mx-auto mt-1">
                        Takwim KPM tidak dipaksa ke atas Master Calendar anda. Anda boleh menambah tarikh semester, peperiksaan dan cuti institusi anda secara manual melalui Master Calendar.
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Academic KPIs */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-4 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
                          <p className="text-xs text-[#81776B]">Jumlah Hari Persekolahan</p>
                          <p className="text-2xl font-black text-[#B65148] mt-1">{kpm.totalSchoolDays} hari</p>
                          <p className="text-[11px] text-[#968B7D]">{kpm.totalSchoolWeeks} minggu rasmi</p>
                        </div>
                        <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-4 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
                          <p className="text-xs text-[#81776B]">Baki Hari Persekolahan</p>
                          <p className="text-2xl font-black text-[#B65148] mt-1">{remainingSchoolDays2027} hari</p>
                          <p className="text-[11px] text-[#968B7D]">Dikira automatik</p>
                        </div>
                        <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-4 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
                          <p className="text-xs text-[#81776B]">Jumlah Cuti Penggal</p>
                          <p className="text-2xl font-black text-[#7E8E64] mt-1">{kpm.totalBreakDays} hari</p>
                          <p className="text-[11px] text-[#968B7D]">{kpm.totalBreakWeeks} minggu cuti</p>
                        </div>
                        <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-4 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
                          <p className="text-xs text-[#81776B]">Cuti Tambahan KPM</p>
                          <p className="text-2xl font-black text-teal-600 mt-1">{kpmAddHols.length} hari</p>
                          <p className="text-[11px] text-[#968B7D]">Lampiran C ({currentState.name})</p>
                        </div>
                      </div>

                      {/* Terms Table */}
                      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl border border-[#E8DFCD] dark:border-[#493D32] overflow-hidden">
                        <div className="p-4 border-b border-[#E8DFCD] dark:border-[#493D32] font-bold text-sm">
                          Jadual Penggal & Cuti Persekolahan 2027
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead className="bg-[#F5F1E8] dark:bg-[#3A312A]/80 text-[#81776B] uppercase">
                              <tr>
                                <th className="p-3.5">Sesi / Cuti</th>
                                <th className="p-3.5">Tarikh Mula</th>
                                <th className="p-3.5">Tarikh Akhir</th>
                                <th className="p-3.5">Hari</th>
                                <th className="p-3.5">Minggu</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E8DFCD] dark:divide-[#493D32]">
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
                      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD] dark:border-[#493D32]">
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
                <div className="flex flex-wrap gap-2 bg-[#FFFCF6] dark:bg-[#302B25] p-2 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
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
                          holidaySubTab === st.id ? 'bg-[#B65148] text-white shadow-sm' : 'text-[#6B6156] dark:text-[#D5C9B8] hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" /> {st.label}
                      </button>
                    );
                  })}
                </div>

                {/* SUB-TAB A: DIRECTORY */}
                {holidaySubTab === 'directory' && (
                  <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl border border-[#E8DFCD] dark:border-[#493D32] overflow-hidden">
                    <div className="p-4 border-b border-[#E8DFCD] dark:border-[#493D32] flex items-center justify-between">
                      <h3 className="font-bold text-sm">Senarai Cuti {currentState.name} ({selectedYear}) — {stateHolidaysForYear.length} Rekod</h3>
                    </div>
                    <div className="divide-y divide-[#E8DFCD] dark:divide-[#493D32]">
                      {stateHolidaysForYear.map(h => (
                        <div key={h.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F5F1E8] dark:hover:bg-[#3A312A]/40">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-sm">{h.name}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[h.category]?.bg || ''}`}>{h.subType}</span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${h.status === 'Verified' ? 'bg-[#E6ECDC] text-[#5D6B47]' : 'bg-[#F3E4D5] text-[#9F5E32]'}`}>
                                {h.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#81776B] mt-1">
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
                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-6 border border-[#E8DFCD] dark:border-[#493D32] max-w-2xl mx-auto space-y-5">
                      <div className="text-center">
                        <h3 className="text-lg font-bold">Semakan "Is It a Holiday?" Malaysia</h3>
                        <p className="text-xs text-[#81776B]">Pilih sebarang tarikh dan negeri untuk semakan rasmi cuti umum, cuti sekolah & KPM.</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-[#81776B] block mb-1">Pilih Tarikh</label>
                          <input type="date" value={checkerDate} onChange={(e) => setCheckerDate(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-sm font-semibold" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-[#81776B] block mb-1">Pilih Negeri</label>
                          <select value={checkerState} onChange={(e) => setCheckerState(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-sm font-semibold">
                            {MALAYSIA_STATES.map(s => <option key={s.id} value={s.id}>{s.name} (Kump. {s.group})</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="p-5 rounded-2xl bg-[#F5F1E8] dark:bg-[#3A312A]/70 border border-[#E8DFCD] dark:border-[#493D32] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#B65148]">{res.verdict}</span>
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${res.status === 'Verified' ? 'bg-[#E6ECDC] text-[#5D6B47]' : 'bg-[#F3E4D5] text-[#9F5E32]'}`}>
                            {res.status}
                          </span>
                        </div>
                        <h4 className="text-xl font-black">{res.title}</h4>
                        <p className="text-xs text-[#6B6156] dark:text-[#D5C9B8]">{res.reason}</p>
                        <p className="text-[11px] text-[#81776B] pt-2 border-t border-[#E8DFCD] dark:border-[#493D32]">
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
                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD] dark:border-[#493D32] space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-bold text-sm">Matriks Perbandingan 16 Negeri ({selectedYear})</h3>
                        <select value={compareFestival} onChange={(e) => setCompareFestival(e.target.value)} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-xs font-semibold">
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
                                : isUnconfirmed ? 'bg-[#F7ECE0] dark:bg-amber-950/30 border-amber-200 dark:border-amber-800'
                                : 'bg-[#F5F1E8] dark:bg-[#3A312A]/60 border-[#E8DFCD] dark:border-[#493D32]'
                            }`}>
                              <p className="text-xs font-bold">{st.name}</p>
                              <p className={`text-[11px] font-semibold mt-1 ${
                                isHol ? 'text-[#5D6B47] dark:text-[#9BAA7D]' : isUnconfirmed ? 'text-[#9F5E32]' : 'text-[#81776B]'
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
                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD] dark:border-[#493D32] space-y-3">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#CB8654]" /> Cadangan Long Weekend ({currentState.name} {selectedYear})
                      </h3>
                      <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                        {longWeekendOpportunities.map(op => (
                          <div key={op.id} className="p-3.5 rounded-xl bg-[#F5E9DF]/70 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-purple-900 dark:text-purple-200">{op.holiday}</span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-200 dark:bg-purple-800 text-purple-900 dark:text-purple-100">
                                {op.totalDays} Hari Cuti
                              </span>
                            </div>
                            <p className="text-xs text-[#6B6156] dark:text-[#D5C9B8] mt-1">{op.tip}</p>
                            <p className="text-[10px] text-[#968B7D] mt-1">{op.type} • Tarikh Cuti: {formatDisplayDate(op.holidayDate)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD] dark:border-[#493D32] space-y-4">
                      <h3 className="font-bold text-sm flex items-center gap-2">
                        <Calculator className="w-4 h-4 text-[#B65148]" /> Kalkulator Tarikh, Hari Bekerja & Hari Sekolah
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-[#81776B] block mb-1">Tarikh Mula</label>
                          <input type="date" value={calcStart} onChange={(e) => setCalcStart(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-xs font-semibold" />
                        </div>
                        <div>
                          <label className="text-xs text-[#81776B] block mb-1">Tarikh Tamat</label>
                          <input type="date" value={calcEnd} onChange={(e) => setCalcEnd(e.target.value)} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-xs font-semibold" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                        <div className="p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#3A312A]/80">
                          <p className="text-[11px] text-[#81776B]">Jumlah Hari</p>
                          <p className="text-xl font-black">{calcStats.total}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#E8DFCD]/65 dark:bg-[#3A312A]/85">
                          <p className="text-[11px] text-[#B65148]">Hari Bekerja</p>
                          <p className="text-xl font-black text-[#B65148] dark:text-[#DF9B80]">{calcStats.working}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]">
                          <p className="text-[11px] text-[#B65148]">Hari Sekolah (KPM)</p>
                          <p className="text-xl font-black text-[#B65148] dark:text-[#DF9B80]">{calcStats.school}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#F9EAE8] dark:bg-[#3F2623]">
                          <p className="text-[11px] text-[#B65148]">Cuti Umum</p>
                          <p className="text-xl font-black text-[#9B3E36] dark:text-[#DF9B80]">{calcStats.holidays}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]">
                          <p className="text-[11px] text-[#81776B]">Hujung Minggu</p>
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
                    <p className="text-xs text-[#81776B]">Mod kemas kini manual — status penerbangan sebenar tidak direka tanpa kunci API tracking.</p>
                  </div>
                  <button onClick={() => setFlightModal({ open: true, data: null })} className="px-4 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Tambah Penerbangan
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {flights.map(f => {
                    const daysLeft = Math.max(0, daysBetween(todayISO, f.depDate));
                    return (
                      <div key={f.id} className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-3xl border border-[#E8DFCD] dark:border-[#493D32] overflow-hidden shadow-sm">
                        {/* Boarding Pass Header */}
                        <div className="bg-gradient-to-r from-[#B65148] to-[#CB8654] p-5 text-white">
                          <div className="flex justify-between items-center text-xs opacity-90">
                            <span className="font-bold">{f.airline} • {f.flightNumber}</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FFFCF6]/20 font-semibold">{f.status}</span>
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
                                <label key={ck.k} className="flex items-center gap-2 text-xs p-2 rounded-xl bg-[#F5F1E8] dark:bg-[#3A312A]/80 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={f.checklist?.[ck.k] || false}
                                    onChange={() => setFlights(prev => prev.map(fl => fl.id === f.id ? { ...fl, checklist: { ...fl.checklist, [ck.k]: !fl.checklist?.[ck.k] } } : fl))}
                                  />
                                  <span className={f.checklist?.[ck.k] ? 'line-through text-[#968B7D]' : ''}>{ck.l}</span>
                                </label>
                              ))}
                            </div>
                          </div>

                          <div className="text-[11px] text-[#81776B] bg-[#F5F1E8] dark:bg-[#3A312A]/70 p-3 rounded-xl">
                            <p className="font-bold text-[#52473E] dark:text-[#D5C9B8] mb-1">Jadual Peringatan Automatik:</p>
                            30 hari, 14 hari, 7 hari, 3 hari, 1 hari, 6 jam & 3 jam sebelum berlepas.
                          </div>

                          <div className="flex justify-end gap-2">
                            <button onClick={() => setFlightModal({ open: true, data: f })} className="px-3 py-1.5 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-xs font-semibold">Edit / Status</button>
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
          <div className="mb-6">
            <TravelPlannerPanel onToast={showToast} />
          </div>
        )}
        {activeTab === 'vacations' && (() => {
              const activeVac = vacations.find(v => v.id === selectedVacId) || vacations[0];
              const totalSpent = activeVac ? activeVac.expenses.reduce((s, e) => s + Number(e.amount), 0) : 0;

              return (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Vacation Planner</h2>
                    <button onClick={() => setVacationModal({ open: true, data: null })} className="px-4 py-2 rounded-xl bg-[#7C3AED] text-white text-xs font-semibold flex items-center gap-1.5">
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
                          activeVac?.id === v.id ? 'bg-[#CB8654] text-white border-purple-600' : 'bg-[#FFFCF6] dark:bg-[#302B25] border-[#E8DFCD] dark:border-[#493D32]'
                        }`}
                      >
                        🌴 {v.name}
                      </button>
                    ))}
                  </div>

                  {activeVac && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                      {/* Trip Summary & Budget */}
                      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD] dark:border-[#493D32] space-y-4">
                        <div>
                          <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#F0E1D4] text-[#9F5D34]">
                            {Math.max(0, daysBetween(todayISO, activeVac.startDate))} Hari Lagi
                          </span>
                          <h3 className="text-lg font-bold mt-2">{activeVac.name}</h3>
                          <p className="text-xs text-[#81776B]">{activeVac.destination} • {formatDisplayDate(activeVac.startDate)} – {formatDisplayDate(activeVac.endDate)}</p>
                          <p className="text-xs font-semibold text-[#CB8654] mt-1">
                            {daysBetween(activeVac.startDate, activeVac.endDate) + 1} Hari / {Math.max(0, daysBetween(activeVac.startDate, activeVac.endDate))} Malam
                          </p>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[#F5F1E8] dark:bg-[#3A312A]/80 space-y-2">
                          <div className="flex justify-between text-xs font-bold">
                            <span>Bajet vs Perbelanjaan</span>
                            <span>RM {totalSpent} / RM {activeVac.budget}</span>
                          </div>
                          <div className="w-full h-2.5 bg-[#E8DFCD] dark:bg-slate-700 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${totalSpent > activeVac.budget ? 'bg-[#B65148]' : 'bg-[#CB8654]'}`} style={{ width: `${Math.min(100, (totalSpent / Math.max(1, activeVac.budget)) * 100)}%` }} />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <p className="text-xs font-bold">Rekod Perbelanjaan</p>
                          {activeVac.expenses.map(ex => (
                            <div key={ex.id} className="flex justify-between text-xs p-2 rounded-lg bg-[#F5F1E8] dark:bg-[#3A312A]/70">
                              <span>{ex.title} <span className="text-[10px] text-[#968B7D]">({ex.category})</span></span>
                              <span className="font-bold">RM {ex.amount}</span>
                            </div>
                          ))}
                          <button
                            onClick={() => {
                              const newExp = { id: `ex-${Date.now()}`, category: 'Food', title: 'Makan & Aktiviti Tambahan', amount: 150 };
                              setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, expenses: [...v.expenses, newExp] } : v));
                              showToast('Perbelanjaan RM150 ditambah');
                            }}
                            className="w-full py-2 rounded-xl border border-dashed border-[#D9CCB6] dark:border-[#493D32] text-xs font-semibold text-[#81776B] hover:border-purple-500"
                          >
                            + Tambah Perbelanjaan Pantas (RM150)
                          </button>
                        </div>
                      </div>

                      {/* Daily Itinerary */}
                      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD] dark:border-[#493D32] space-y-3">
                        <h4 className="font-bold text-sm">Itinerari Harian</h4>
                        {activeVac.itinerary.map(it => (
                          <div key={it.id} className="p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#3A312A]/80 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-lg bg-[#F0E1D4] text-[#9F5D34] dark:bg-purple-900/50 dark:text-[#DF9B80] text-xs font-bold flex items-center justify-center shrink-0">
                              H{it.day}
                            </span>
                            <div>
                              <p className="text-xs font-bold">{it.title}</p>
                              <p className="text-[11px] text-[#81776B]">{it.time}</p>
                            </div>
                          </div>
                        ))}
                        <button
                          onClick={() => {
                            const nextDay = activeVac.itinerary.length + 1;
                            setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, itinerary: [...v.itinerary, { id: `it-${Date.now()}`, day: nextDay, title: `Aktiviti Hari ${nextDay}`, time: '10:00' }] } : v));
                          }}
                          className="w-full py-2 rounded-xl bg-[#F5E9DF] dark:bg-[#3A312A] text-[#9F5D34] dark:text-[#DF9B80] text-xs font-semibold"
                        >
                          + Tambah Aktiviti Hari Seterusnya
                        </button>
                      </div>

                      {/* Travel & Packing Checklists */}
                      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-2xl p-5 border border-[#E8DFCD] dark:border-[#493D32] space-y-4">
                        <div>
                          <h4 className="font-bold text-sm mb-2">Travel Checklist</h4>
                          <div className="space-y-1.5">
                            {activeVac.travelChecklist.map(item => (
                              <label key={item.id} className="flex items-center gap-2 text-xs p-2 rounded-lg bg-[#F5F1E8] dark:bg-[#3A312A]/70 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={item.done}
                                  onChange={() => setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, travelChecklist: v.travelChecklist.map(c => c.id === item.id ? { ...c, done: !c.done } : c) } : v))}
                                />
                                <span className={item.done ? 'line-through text-[#968B7D]' : ''}>{item.text}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-bold text-sm mb-2">Packing Checklist</h4>
                          <div className="space-y-1.5">
                            {activeVac.packingChecklist.map(item => (
                              <label key={item.id} className="flex items-center gap-2 text-xs p-2 rounded-lg bg-[#F5F1E8] dark:bg-[#3A312A]/70 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={item.done}
                                  onChange={() => setVacations(prev => prev.map(v => v.id === activeVac.id ? { ...v, packingChecklist: v.packingChecklist.map(c => c.id === item.id ? { ...c, done: !c.done } : c) } : v))}
                                />
                                <span className={item.done ? 'line-through text-[#968B7D]' : ''}>{item.text}</span>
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
                    <p className="text-xs text-[#81776B]">Notifikasi dalam aplikasi, Browser Notification API & status PWA Push.</p>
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
                      className="px-3.5 py-2 rounded-xl bg-[#E8DFCD] dark:bg-[#3A312A] text-xs font-semibold flex items-center gap-1.5"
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
                  <div className="bg-[#F7ECE0] dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 space-y-2">
                    <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" /> Amaran Pertindihan Jadual ({conflicts.length})
                    </h3>
                    {conflicts.map(c => (
                      <p key={c.id} className="text-xs text-[#8A522B] dark:text-[#DF9B80] bg-[#FFFCF6]/60 dark:bg-[#302B25]/50 p-2.5 rounded-xl">
                        • {c.suggestion}
                      </p>
                    ))}
                  </div>
                )}

                {/* Filter Tabs */}
                <div className="flex gap-2">
                  {['all', 'unread', 'snoozed'].map(f => (
                    <button key={f} onClick={() => setRemFilter(f)} className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize ${remFilter === f ? 'bg-[#B65148] text-white' : 'bg-[#FFFCF6] dark:bg-[#302B25] border border-[#E8DFCD] dark:border-[#493D32]'}`}>
                      {f}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  {reminders
                    .filter(r => remFilter === 'all' ? true : remFilter === 'unread' ? !r.read : !!r.snoozedUntil)
                    .map(r => (
                      <div key={r.id} className={`bg-[#FFFCF6] dark:bg-[#302B25] p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${r.read ? 'opacity-60 border-[#E8DFCD] dark:border-[#493D32]' : 'border-[#DF9B80] dark:border-[#493D32]'}`}>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[r.category]?.bg || ''}`}>{r.category}</span>
                            <span className="text-xs font-bold">{r.title}</span>
                          </div>
                          <p className="text-[11px] text-[#81776B] mt-1">{formatDisplayDate(r.date)} • {r.time} {r.snoozedUntil ? `• Snoozed (${r.snoozedUntil})` : ''}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => setReminders(prev => prev.map(x => x.id === r.id ? { ...x, read: !x.read } : x))} className="px-2.5 py-1 rounded-lg bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-xs font-semibold">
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
              const PIE_COLORS = ['#B65148', '#7C3AED', '#E11D48', '#059669', '#D97706', '#0284C7', '#4F46E5'];

              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold">Reports & Analytics ({currentState.name} {selectedYear})</h2>
                      <p className="text-xs text-[#81776B]">Laporan akademik, cuti, aktiviti bulanan & perbelanjaan perjalanan.</p>
                    </div>
                    <div className="flex flex-wrap gap-2 print:hidden">
                      <button onClick={handleExportCSV} className="px-3.5 py-2 rounded-xl bg-[#7E8E64] text-white text-xs font-semibold flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Export CSV
                      </button>
                      <button onClick={handleExportICS} className="px-3.5 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                        <CalendarIcon className="w-3.5 h-3.5" /> Export ICS
                      </button>
                      <button onClick={() => window.print()} className="px-3.5 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" /> Cetak / PDF
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-5 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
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

                    <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-5 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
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
                <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-5 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32] space-y-4">
                  <h3 className="font-bold text-base">Tetapan Aplikasi</h3>
                  <div className="space-y-3 text-sm">
                    <label className="flex items-center justify-between p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#3A312A]/80">
                      <span className="font-semibold text-xs">Papar Tarikh Gaji Penjawat Awam 2027 (SPANM Bil. 5/2026)</span>
                      <input type="checkbox" checked={showPaydays} onChange={(e) => setShowPaydays(e.target.checked)} />
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#3A312A]/80">
                      <span className="font-semibold text-xs">Mod Gelap (Dark Mode)</span>
                      <input type="checkbox" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
                    </label>
                  </div>

                  <div className="pt-4 border-t border-[#E8DFCD] dark:border-[#493D32] space-y-3">
                    <h4 className="font-bold text-xs uppercase text-[#81776B]">Pengurusan Data & Backup</h4>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={handleExportJSON} className="px-3.5 py-2 rounded-xl bg-[#B65148] text-white text-xs font-semibold flex items-center gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Backup JSON
                      </button>
                      <label className="px-3.5 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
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
                  <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-5 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32] space-y-2.5">
                    <h3 className="font-bold text-sm flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#7E8E64]" /> Sumber Rasmi Rujukan</h3>
                    <ul className="text-xs space-y-1.5 text-[#6B6156] dark:text-[#B8AA98]">
                      <li>• Kementerian Pendidikan Malaysia (KPM): <a href="https://www.moe.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">moe.gov.my</a></li>
                      <li>• Portal Rasmi Kerajaan Malaysia: <a href="https://www.malaysia.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">malaysia.gov.my</a></li>
                      <li>• Jabatan Akauntan Negara Malaysia (SPANM Bil. 5/2026): <a href="https://www.anm.gov.my/" target="_blank" rel="noreferrer" className="text-[#B65148] underline">anm.gov.my</a></li>
                    </ul>
                  </div>

                  <div className="bg-[#FFFCF6] dark:bg-[#302B25] p-5 rounded-2xl border border-[#E8DFCD] dark:border-[#493D32]">
                    <h3 className="font-bold text-sm mb-3 flex items-center gap-2"><History className="w-4 h-4 text-[#81776B]" /> Audit Log Aktiviti</h3>
                    <div className="space-y-1.5 max-h-48 overflow-y-auto text-xs">
                      {auditLogs.map(log => (
                        <div key={log.id} className="p-2 rounded-lg bg-[#F5F1E8] dark:bg-[#3A312A]/70 flex justify-between gap-2">
                          <span>{log.action}</span>
                          <span className="text-[10px] text-[#968B7D] shrink-0">{log.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* MOBILE BOTTOM NAVIGATION */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-[#FFFCF6]/92 dark:bg-[#302B25]/92 backdrop-blur-xl border-t border-[#E8DFCD] dark:border-[#493D32] flex justify-around py-2 px-1 z-30 print:hidden alc-safe-bottom">
          {NAV_ITEMS.slice(0, 5).map(item => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl ${active ? 'text-[#B65148]' : 'text-[#81776B]'}`}>
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </nav>

        {/* ================================================================ */}
        {/* DAY DETAIL DRAWER                                                */}
        {/* ================================================================ */}
        {dayDrawerDate && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setDayDrawerDate(null)} />
            <div className="relative w-full max-w-md bg-[#FFFCF6] dark:bg-[#302B25] h-full shadow-2xl p-6 flex flex-col z-10 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8DFCD] dark:border-[#493D32]">
                <div>
                  <p className="text-xs font-semibold text-[#B65148]">{DAY_SHORT[getDayOfWeek(dayDrawerDate)]} • {currentState.name}</p>
                  <h3 className="text-lg font-bold">{formatDisplayDate(dayDrawerDate)}</h3>
                </div>
                <button onClick={() => setDayDrawerDate(null)} className="p-2 rounded-xl hover:bg-[#E8DFCD]/70 dark:hover:bg-[#3A312A]"><X className="w-5 h-5" /></button>
              </div>
              <div className="flex-1 py-4 space-y-3">
                {masterItems.filter(it => isDateInRange(dayDrawerDate, it.startDate, it.endDate)).map(it => (
                  <div key={it.id} className="p-3.5 rounded-2xl bg-[#F5F1E8] dark:bg-[#3A312A]/80 border border-[#E8DFCD]/70 dark:border-[#493D32] space-y-1">
                    <div className="flex justify-between items-center">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${CATEGORIES[it.category]?.bg || ''}`}>{it.category}</span>
                      {!it.readonly && (
                        <div className="flex gap-1">
                          <button onClick={() => { setEventModal({ open: true, data: it }); setDayDrawerDate(null); }} className="p-1 text-[#B65148]"><Edit3 className="w-3.5 h-3.5" /></button>
                          <button onClick={() => deleteEvent(it.id)} className="p-1 text-[#B65148]"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      )}
                    </div>
                    <p className="font-bold text-sm">{it.title}</p>
                    <p className="text-xs text-[#81776B]">{it.startTime} • {it.location}</p>
                    {it.notes && <p className="text-xs text-[#6B6156] dark:text-[#B8AA98]">{it.notes}</p>}
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setEventModal({ open: true, data: { startDate: dayDrawerDate, endDate: dayDrawerDate } }); setDayDrawerDate(null); }}
                className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold"
              >
                + Tambah Acara pada Tarikh Ini
              </button>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* MODALS: EVENT, FLIGHT, VACATION, REMINDER                        */}
        {/* ================================================================ */}
        {eventModal.open && (
          <EventModalForm
            initial={eventModal.data}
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
          <div className="fixed bottom-20 lg:bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-[#3B332C] dark:bg-[#FFFCF6] text-white dark:text-[#3B332C] text-xs font-bold shadow-xl flex items-center gap-2">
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

function EventModalForm({ initial, onClose, onSave }) {
  const [form, setForm] = useState({
    id: initial?.id || null,
    title: initial?.title || '',
    category: initial?.category || 'Academic',
    startDate: initial?.startDate || '2027-01-15',
    endDate: initial?.endDate || initial?.startDate || '2027-01-15',
    startTime: initial?.startTime || '09:00',
    endTime: initial?.endTime || '10:00',
    location: initial?.location || '',
    notes: initial?.notes || '',
    recurrence: initial?.recurrence || 'None',
    reminder: initial?.reminder || '1 day before',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl border border-[#E8DFCD] dark:border-[#493D32]">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">{form.id ? 'Edit Acara' : 'Tambah Acara Baharu'}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-3 text-xs">
          <input required placeholder="Tajuk Acara" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2.5 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] font-semibold" />
          <div className="grid grid-cols-2 gap-2">
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="px-3 py-2.5 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] font-semibold">
              {Object.keys(CATEGORIES).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={form.recurrence} onChange={e => setForm({ ...form, recurrence: e.target.value })} className="px-3 py-2.5 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] font-semibold">
              {['None', 'Daily', 'Weekly', 'Monthly', 'Yearly'].map(r => <option key={r} value={r}>Ulang: {r}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value, endDate: e.target.value > form.endDate ? e.target.value : form.endDate })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
            <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input type="time" value={form.startTime} onChange={e => setForm({ ...form, startTime: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
            <input placeholder="Lokasi" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          </div>
          <textarea placeholder="Nota tambahan..." rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
        </div>
        <button onClick={() => form.title.trim() && onSave(form)} className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold">
          Simpan Acara
        </button>
      </div>
    </div>
  );
}

function FlightModalForm({ initial, onClose, onSave }) {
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
      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E8DFCD] dark:border-[#493D32] max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">{form.id ? 'Edit Penerbangan' : 'Tambah Penerbangan'}</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <input placeholder="Syarikat (cth: AirAsia)" value={form.airline} onChange={e => setForm({ ...form, airline: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input placeholder="No. Flight (cth: AK 5110)" value={form.flightNumber} onChange={e => setForm({ ...form, flightNumber: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input placeholder="Berlepas (KUL)" value={form.depAirport} onChange={e => setForm({ ...form, depAirport: e.target.value.toUpperCase() })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input placeholder="Tiba (BKI)" value={form.arrAirport} onChange={e => setForm({ ...form, arrAirport: e.target.value.toUpperCase() })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input type="date" value={form.depDate} onChange={e => setForm({ ...form, depDate: e.target.value, arrDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input type="time" value={form.depTime} onChange={e => setForm({ ...form, depTime: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input placeholder="PNR / Booking Ref" value={form.pnr} onChange={e => setForm({ ...form, pnr: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]">
            {['Confirmed', 'Checked-In', 'Delayed', 'Completed', 'Manual Update'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <input placeholder="Seat" value={form.seat} onChange={e => setForm({ ...form, seat: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input type="number" placeholder="Harga (RM)" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
        </div>
        <button onClick={() => form.flightNumber.trim() && onSave(form)} className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold">
          Simpan Penerbangan
        </button>
      </div>
    </div>
  );
}

function VacationModalForm({ initial, onClose, onSave }) {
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
      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E8DFCD] dark:border-[#493D32]">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">Rancang Percutian Baharu</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-2.5 text-xs">
          <input placeholder="Nama Percutian" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input placeholder="Destinasi" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
            <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          </div>
          <input placeholder="Penginapan" value={form.accommodation} onChange={e => setForm({ ...form, accommodation: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <input type="number" placeholder="Bajet (RM)" value={form.budget} onChange={e => setForm({ ...form, budget: Number(e.target.value) })} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
        </div>
        <button onClick={() => form.name.trim() && onSave(form)} className="w-full py-2.5 rounded-xl bg-[#7C3AED] text-white text-xs font-bold">
          Simpan Percutian
        </button>
      </div>
    </div>
  );
}

function ReminderModalForm({ onClose, onSave }) {
  const [form, setForm] = useState({ title: '', date: '2027-01-10', time: '09:00', category: 'Personal', priority: 'Medium' });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-3xl w-full max-w-md p-6 space-y-3 shadow-2xl border border-[#E8DFCD] dark:border-[#493D32]">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base">Tambah Peringatan</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <div className="space-y-2.5 text-xs">
          <input placeholder="Tajuk Peringatan" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
            <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} className="px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]" />
          </div>
          <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A]">
            {Object.keys(CATEGORIES).map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <button onClick={() => form.title.trim() && onSave(form)} className="w-full py-2.5 rounded-xl bg-[#B65148] text-white text-xs font-bold">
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
