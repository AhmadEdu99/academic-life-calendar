export interface FlightReminderMilestone {
  id: '1w' | '2d' | '1d' | '3h';
  label: string;
  shortNote: string;
  hoursBefore: number;
  priority: 'High' | 'Medium';
}

export interface FlightLike {
  id: string;
  airline?: string;
  flightNumber?: string;
  depAirport?: string;
  arrAirport?: string;
  depDate?: string;
  depTime?: string;
  status?: string;
}

export interface ReminderLike {
  id: string;
  title: string;
  date: string;
  time: string;
  category: string;
  priority: string;
  read: boolean;
  snoozedUntil: any;
}

export const AUTO_FLIGHT_REMINDER_PREFIX = 'rem-flt-';

/**
 * Jadual Peringatan Automatik Penerbangan (Berpusat):
 * 1 minggu (168 jam), 2 hari (48 jam), 1 hari (24 jam), dan 3 jam sebelum penerbangan.
 */
export const FLIGHT_REMINDER_MILESTONES: readonly FlightReminderMilestone[] = [
  { id: '1w', label: '1 minggu sebelum', shortNote: 'Semak dokumen & persiapan awal', hoursBefore: 168, priority: 'Medium' },
  { id: '2d', label: '2 hari sebelum', shortNote: 'Sediakan bagasi & semak jadual', hoursBefore: 48, priority: 'High' },
  { id: '1d', label: '1 hari sebelum', shortNote: 'Buka Online Check-in & E-Tiket', hoursBefore: 24, priority: 'High' },
  { id: '3h', label: '3 jam sebelum', shortNote: 'Sedia bertolak ke lapangan terbang', hoursBefore: 3, priority: 'High' },
] as const;

export const FLIGHT_REMINDER_HOURS: readonly number[] = [168, 48, 24, 3] as const;

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function parseLocalDeparture(depDate?: string, depTime?: string): Date | null {
  if (!depDate || !/^\d{4}-\d{2}-\d{2}$/.test(depDate.trim())) return null;
  const [y, m, d] = depDate.trim().split('-').map(Number);
  const timeMatch = (depTime || '09:00').trim().match(/^(\d{1,2}):(\d{2})/);
  const hh = timeMatch ? Math.min(23, Math.max(0, Number(timeMatch[1]))) : 9;
  const mm = timeMatch ? Math.min(59, Math.max(0, Number(timeMatch[2]))) : 0;
  const dt = new Date(y, m - 1, d, hh, mm, 0, 0);
  return Number.isNaN(dt.getTime()) ? null : dt;
}

function formatLocalDate(dt: Date): string {
  return `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`;
}

function formatLocalTime(dt: Date): string {
  return `${pad2(dt.getHours())}:${pad2(dt.getMinutes())}`;
}

export function buildAutoRemindersForFlight(flight: FlightLike): ReminderLike[] {
  if (!flight?.id) return [];
  const statusNorm = (flight.status || '').toLowerCase();
  if (statusNorm.includes('batal') || statusNorm.includes('cancel')) return [];

  const depDt = parseLocalDeparture(flight.depDate, flight.depTime);
  if (!depDt) return [];

  const airlineLabel = [flight.airline, flight.flightNumber].filter(Boolean).join(' ').trim() || 'Penerbangan';
  const routeLabel =
    flight.depAirport && flight.arrAirport
      ? ` (${flight.depAirport} → ${flight.arrAirport})`
      : '';

  return FLIGHT_REMINDER_MILESTONES.map((ms) => {
    const triggerDt = new Date(depDt.getTime() - ms.hoursBefore * 60 * 60 * 1000);
    return {
      id: `${AUTO_FLIGHT_REMINDER_PREFIX}${flight.id}-${ms.id}`,
      title: `${ms.label}: ${airlineLabel}${routeLabel} — ${ms.shortNote}`,
      date: formatLocalDate(triggerDt),
      time: formatLocalTime(triggerDt),
      category: 'Flight',
      priority: ms.priority,
      read: false,
      snoozedUntil: null,
    };
  });
}

/**
 * Selaraskan senarai reminders dengan semua penerbangan aktif tanpa duplikasi.
 * Mengembalikan rujukan asal (existingReminders) jika tiada perubahan bagi mengelakkan render berulang.
 */
export function syncFlightReminders<T extends ReminderLike>(
  flights: readonly FlightLike[],
  existingReminders: readonly T[]
): T[] {
  const existingMap = new Map<string, T>();
  for (const r of existingReminders) {
    existingMap.set(r.id, r);
  }

  const hasMh2610 = flights.some(
    (f) => (f.flightNumber || '').replace(/\s+/g, '').toUpperCase() === 'MH2610'
  );

  // Kekalkan peringatan manual; buang auto-flight lama & placeholder statik rem-2 jika MH 2610 aktif
  const manualReminders = existingReminders.filter((r) => {
    if (r.id.startsWith(AUTO_FLIGHT_REMINDER_PREFIX)) return false;
    if (hasMh2610 && r.id === 'rem-2') return false;
    return true;
  });

  const generatedAuto: T[] = [];
  for (const flight of flights) {
    const items = buildAutoRemindersForFlight(flight);
    for (const item of items) {
      const prev = existingMap.get(item.id);
      if (prev && prev.date === item.date && prev.time === item.time) {
        generatedAuto.push({
          ...item,
          read: prev.read,
          snoozedUntil: prev.snoozedUntil,
        } as T);
      } else {
        generatedAuto.push(item as T);
      }
    }
  }

  const merged = [...manualReminders, ...generatedAuto];

  if (merged.length === existingReminders.length) {
    let identical = true;
    for (let i = 0; i < merged.length; i += 1) {
      const a = merged[i];
      const b = existingReminders[i];
      if (
        a.id !== b.id ||
        a.title !== b.title ||
        a.date !== b.date ||
        a.time !== b.time ||
        a.priority !== b.priority ||
        a.read !== b.read ||
        a.snoozedUntil !== b.snoozedUntil
      ) {
        identical = false;
        break;
      }
    }
    if (identical) return existingReminders as T[];
  }

  return merged;
}

const NOTIFIED_STORAGE_KEY = 'takwimmy_flight_notified_v1';

export function checkDueFlightNotifications(
  reminders: readonly ReminderLike[],
  onDue?: (reminder: ReminderLike) => void
): void {
  if (typeof window === 'undefined') return;

  let notified: Record<string, number> = {};
  try {
    notified = JSON.parse(window.localStorage.getItem(NOTIFIED_STORAGE_KEY) || '{}');
  } catch {
    notified = {};
  }

  const nowMs = Date.now();
  const maxPastWindowMs = 6 * 60 * 60 * 1000;
  let changed = false;

  for (const r of reminders) {
    if (!r.id.startsWith(AUTO_FLIGHT_REMINDER_PREFIX) || r.read) continue;
    const dueDt = parseLocalDeparture(r.date, r.time);
    if (!dueDt) continue;

    const diff = nowMs - dueDt.getTime();
    const notifyKey = `${r.id}@${r.date}T${r.time}`;
    if (diff >= 0 && diff <= maxPastWindowMs && !notified[notifyKey]) {
      notified[notifyKey] = nowMs;
      changed = true;

      if ('Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('Ready Nak Fly? — Peringatan Penerbangan', { body: r.title });
        } catch {
          // Abaikan sekatan notifikasi pelayar
        }
      }
      if (onDue) onDue(r);
    }
  }

  if (changed) {
    try {
      window.localStorage.setItem(NOTIFIED_STORAGE_KEY, JSON.stringify(notified));
    } catch {
      // Abaikan ralat kuota storan
    }
  }
}
