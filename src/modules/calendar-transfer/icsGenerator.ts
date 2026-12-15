import { STATE_RECORD_MAP, resolveSchoolGroup } from '../malaysia-state/statesData';
import { getHolidaysForStateAndYear } from '../malaysia-calendar/holidaysData';
import { getKpmSchedule } from '../malaysia-calendar/academicKpmData';
import { getPaydaysForYear } from '../malaysia-calendar/paydaysData';
import type { IcsExportOptions, PersonalCalendarItem } from './types';

function escapeIcsText(raw: string): string {
  return raw
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function toCompactDate(isoDate: string): string {
  return isoDate.replace(/-/g, '').slice(0, 8);
}

function addOneDayCompact(isoDate: string): string {
  const [y, m, d] = isoDate.slice(0, 10).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + 1);
  const ny = dt.getUTCFullYear();
  const nm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const nd = String(dt.getUTCDate()).padStart(2, '0');
  return `${ny}${nm}${nd}`;
}

function formatUtcTimestamp(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

export function extractPersonalItemsFromAppState(appState: unknown): PersonalCalendarItem[] {
  if (!appState || typeof appState !== 'object') return [];
  const root = appState as Record<string, unknown>;
  const results: PersonalCalendarItem[] = [];
  const seenIds = new Set<string>();

  const collectArray = (arr: unknown, defaultCategory: string) => {
    if (!Array.isArray(arr)) return;
    arr.forEach((item, idx) => {
      if (!item || typeof item !== 'object') return;
      const rec = item as Record<string, unknown>;
      const title =
        (typeof rec.title === 'string' && rec.title) ||
        (typeof rec.name === 'string' && rec.name) ||
        (typeof rec.destination === 'string' && `Percutian: ${rec.destination}`) ||
        '';
      const startDate =
        (typeof rec.date === 'string' && rec.date) ||
        (typeof rec.startDate === 'string' && rec.startDate) ||
        (typeof rec.start === 'string' && rec.start) ||
        (typeof rec.departureDate === 'string' && rec.departureDate) ||
        '';
      const endDate =
        (typeof rec.endDate === 'string' && rec.endDate) ||
        (typeof rec.end === 'string' && rec.end) ||
        (typeof rec.returnDate === 'string' && rec.returnDate) ||
        undefined;

      if (title && /^\d{4}-\d{2}-\d{2}/.test(startDate)) {
        const itemId =
          typeof rec.id === 'string' ? rec.id : `${defaultCategory}-${idx}-${startDate.slice(0, 10)}`;
        if (seenIds.has(itemId)) return;
        seenIds.add(itemId);

        results.push({
          id: itemId,
          title,
          startDate: startDate.slice(0, 10),
          endDate: endDate && /^\d{4}-\d{2}-\d{2}/.test(endDate) ? endDate.slice(0, 10) : undefined,
          category: typeof rec.category === 'string' ? rec.category : defaultCategory,
          notes:
            (typeof rec.notes === 'string' && rec.notes) ||
            (typeof rec.note === 'string' && rec.note) ||
            undefined,
        });
      }
    });
  };

  // Ekstrak rekod bersarang di dalam kunci utama alc_state_v1 (events, flights, vacations)
  const coreState = root.alc_state_v1;
  if (coreState && typeof coreState === 'object') {
    const core = coreState as Record<string, unknown>;
    collectArray(core.events, 'Acara Peribadi');
    if (Array.isArray(core.flights)) {
      const mappedFlights = core.flights.map((f) => {
        if (!f || typeof f !== 'object') return f;
        const fl = f as Record<string, unknown>;
        const title = fl.flightNumber
          ? `✈️ ${fl.airline ?? ''} ${fl.flightNumber} (${fl.depAirport ?? ''} → ${fl.arrAirport ?? ''})`.trim()
          : fl.title;
        return {
          ...fl,
          title,
          startDate: fl.depDate,
          endDate: fl.arrDate || fl.depDate,
          notes: `PNR: ${fl.pnr ?? '-'} | ${fl.notes ?? ''}`.trim(),
        };
      });
      collectArray(mappedFlights, 'Penerbangan');
    }
    collectArray(core.vacations, 'Percutian');
  }

  Object.entries(root).forEach(([key, val]) => {
    if (key === 'alc_state_v1') return;
    const lower = key.toLowerCase();
    const label = lower.includes('trip')
      ? 'Percutian'
      : lower.includes('flight')
      ? 'Penerbangan'
      : 'Acara Peribadi';
    collectArray(val, label);
    if (val && typeof val === 'object' && Array.isArray((val as Record<string, unknown>).plans)) {
      collectArray((val as Record<string, unknown>).plans, 'Percutian');
    }
  });

  return results;
}

export function buildIcsCalendarContent(
  options: IcsExportOptions,
  personalItems: PersonalCalendarItem[] = []
): { content: string; eventCount: number } {
  const stateRecord = STATE_RECORD_MAP[options.stateCode] ?? STATE_RECORD_MAP.PRK;
  const dtStamp = formatUtcTimestamp(new Date());
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Academic & Life Calendar Malaysia//MY Edition//MS',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(`Takwim ${stateRecord.shortName} ${options.year}`)}`,
    'X-WR-TIMEZONE:Asia/Kuala_Lumpur',
  ];

  let eventCount = 0;

  const pushAllDayEvent = (
    uid: string,
    summary: string,
    startISO: string,
    endISOInclusive: string,
    description: string,
    category: string
  ) => {
    eventCount++;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}@academic-life-calendar.my`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${toCompactDate(startISO)}`,
      `DTEND;VALUE=DATE:${addOneDayCompact(endISOInclusive)}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      `CATEGORIES:${escapeIcsText(category)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT'
    );
  };

  const holidays = getHolidaysForStateAndYear(options.stateCode, options.year);
  holidays.forEach((h) => {
    const isKpmAdd = h.category === 'KPM Additional Holiday';
    if (isKpmAdd && !options.includeKpmAdditionalHolidays) return;
    if (!isKpmAdd && !options.includePublicAndStateHolidays) return;

    pushAllDayEvent(
      `hol-${h.id}-${options.stateCode}`,
      `${h.name} (${stateRecord.shortName})`,
      h.date,
      h.date,
      `Kategori: ${h.subType} | Status: ${h.status} | Sumber: ${h.source}`,
      h.subType
    );
  });

  if (options.includeKpmSchoolBreaks) {
    const group = resolveSchoolGroup(options.stateCode, options.year);
    const schedule = getKpmSchedule(options.year, group);
    if (schedule) {
      schedule.terms
        .filter((t) => t.type === 'break')
        .forEach((term) => {
          pushAllDayEvent(
            `kpm-${term.id}-${options.stateCode}`,
            `${term.name} (Kumpulan ${group})`,
            term.start,
            term.end,
            `Takwim Akademik KPM ${options.year} (${term.days} hari / ${term.weeks} minggu). Sumber: ${schedule.source}`,
            'Cuti Sekolah KPM'
          );
        });
    }
  }

  if (options.includePaydays) {
    const paydays = getPaydaysForYear(options.year);
    paydays.forEach((p) => {
      pushAllDayEvent(
        `pay-${p.id}`,
        `Tarikh Gaji (${p.month} ${p.year})`,
        p.date,
        p.date,
        `Catatan: ${p.note} | Sumber: ${p.source}`,
        'Tarikh Gaji'
      );
    });
  }

  if (options.includePersonalEvents) {
    personalItems.forEach((item) => {
      const endISO = item.endDate && item.endDate >= item.startDate ? item.endDate : item.startDate;
      pushAllDayEvent(
        `personal-${item.id}`,
        item.title,
        item.startDate,
        endISO,
        item.notes ? `${item.category ?? 'Peribadi'} — ${item.notes}` : `${item.category ?? 'Acara Peribadi'}`,
        item.category ?? 'Acara Peribadi'
      );
    });
  }

  lines.push('END:VCALENDAR');
  return {
    content: lines.join('\r\n'),
    eventCount,
  };
}
