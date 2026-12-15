import type { MalaysiaStateCode } from '../malaysia-state/types';
import {
  STATE_RECORD_MAP,
  resolveSchoolGroup,
  resolveWeekendDays,
} from '../malaysia-state/statesData';
import type {
  DateRangeStats,
  DateStatusEvaluation,
  LongWeekendOpportunity,
} from './types';
import { OFFICIAL_HOLIDAYS, getHolidaysForStateAndYear } from './holidaysData';
import { findKpmBreakForDate, getKpmSchedule } from './academicKpmData';

export function formatDateISO(d: Date | string | number): string {
  const dt = new Date(d);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const day = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatDisplayDate(isoStr: string): string {
  if (!isoStr) return '-';
  const [y, m, d] = isoStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('ms-MY', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function daysBetween(startISO: string, endISO: string): number {
  const s = new Date(startISO + 'T00:00:00');
  const e = new Date(endISO + 'T00:00:00');
  return Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDayOfWeek(isoStr: string): number {
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d).getDay();
}

export function isDateInRange(target: string, start: string, end: string): boolean {
  return target >= start && target <= end;
}

export function evaluateDateStatus(
  dateISO: string,
  stateCode: MalaysiaStateCode
): DateStatusEvaluation {
  const st = STATE_RECORD_MAP[stateCode] ?? STATE_RECORD_MAP.PRK;
  const year = Number(dateISO.slice(0, 4));
  const dow = getDayOfWeek(dateISO);
  const schoolGroup = resolveSchoolGroup(stateCode, year);
  const weekendDays = resolveWeekendDays(stateCode, year);
  const fallbackWeekend: [number, number] =
    schoolGroup === 'A' ? [5, 6] : [0, 6];
  const activeWeekend =
    weekendDays === 'UNVERIFIED' ? fallbackWeekend : weekendDays;
  const isWeekend = activeWeekend.includes(dow);

  const matches = OFFICIAL_HOLIDAYS.filter(
    (h) => h.date === dateISO && h.states.includes(stateCode)
  );
  const unconfirmedMatches = OFFICIAL_HOLIDAYS.filter(
    (h) => h.date === dateISO && h.unconfirmedStates?.includes(stateCode)
  );
  const kpmBreak = findKpmBreakForDate(dateISO, schoolGroup);

  if (matches.length > 0) {
    const primary = matches[0];
    return {
      date: dateISO,
      stateCode,
      verdict: primary.subType,
      category: primary.category,
      title: primary.name,
      reason: `${primary.name} adalah ${primary.subType} bagi negeri ${st.name}.`,
      status: primary.status,
      source: primary.source,
      url: primary.url,
      isWeekend,
      kpmBreak,
    };
  }

  if (unconfirmedMatches.length > 0) {
    const u = unconfirmedMatches[0];
    return {
      date: dateISO,
      stateCode,
      verdict: 'Belum Disahkan',
      category: 'State Holiday',
      title: u.name,
      reason: `Tarikh ${u.name} bagi negeri ${st.name} masih menunggu pengesahan warta rasmi kerajaan negeri.`,
      status: 'Pending Announcement',
      source: u.source,
      url: u.url,
      isWeekend,
      kpmBreak,
    };
  }

  if (kpmBreak) {
    return {
      date: dateISO,
      stateCode,
      verdict: 'Cuti Sekolah',
      category: 'School Holiday',
      title: kpmBreak.name,
      reason: `Termasuk dalam ${kpmBreak.name} (Kumpulan ${schoolGroup} KPM ${year}). Bukan cuti umum pekerjaan.`,
      status: 'Verified',
      source: 'Kementerian Pendidikan Malaysia (KPM)',
      url: 'https://www.moe.gov.my/',
      isWeekend,
      kpmBreak,
    };
  }

  return {
    date: dateISO,
    stateCode,
    verdict: isWeekend ? 'Hujung Minggu' : 'Bukan Cuti Umum',
    category: 'Personal',
    title: isWeekend
      ? `Hujung Minggu (${schoolGroup === 'A' ? 'Jumaat/Sabtu' : 'Sabtu/Ahad'})`
      : 'Hari Bekerja / Persekolahan Biasa',
    reason: isWeekend
      ? `Hari rehat hujung minggu rasmi bagi negeri ${st.name}${schoolGroup !== 'UNVERIFIED' ? ` (Kumpulan ${schoolGroup})` : ''}.`
      : `Tiada rekod cuti umum atau cuti sekolah rasmi pada tarikh ini bagi negeri ${st.name}.`,
    status: schoolGroup === 'UNVERIFIED' ? 'Unverified' : 'Verified',
    source: 'Takwim Rasmi Malaysia',
    url: 'https://www.malaysia.gov.my/',
    isWeekend,
    kpmBreak: null,
  };
}

export function findLongWeekendOpportunities(
  stateCode: MalaysiaStateCode,
  year: number
): LongWeekendOpportunity[] {
  const ops: LongWeekendOpportunity[] = [];
  const schoolGroup = resolveSchoolGroup(stateCode, year);
  const isGroupA = schoolGroup === 'A';
  const hols = getHolidaysForStateAndYear(stateCode, year).filter(
    (h) => h.category === 'Public Holiday' || h.category === 'State Holiday'
  );

  hols.forEach((h) => {
    const dow = getDayOfWeek(h.date);
    if (!isGroupA) {
      if (dow === 2) {
        const d = new Date(h.date + 'T00:00:00');
        d.setDate(d.getDate() - 1);
        const leaveISO = formatDateISO(d);
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: leaveISO,
          totalDays: 4,
          leaveNeeded: 1,
          type: 'Cuti Pekerjaan',
          tip: `Ambil 1 hari cuti pada ${formatDisplayDate(leaveISO)} (Isnin) untuk nikmati 4 hari cuti berterusan!`,
        });
      } else if (dow === 4) {
        const d = new Date(h.date + 'T00:00:00');
        d.setDate(d.getDate() + 1);
        const leaveISO = formatDateISO(d);
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: leaveISO,
          totalDays: 4,
          leaveNeeded: 1,
          type: 'Cuti Pekerjaan',
          tip: `Ambil 1 hari cuti pada ${formatDisplayDate(leaveISO)} (Jumaat) untuk nikmati 4 hari cuti berterusan!`,
        });
      } else if (dow === 1 || dow === 5) {
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: null,
          totalDays: 3,
          leaveNeeded: 0,
          type: 'Hujung Minggu Panjang Automatik',
          tip: 'Hujung minggu panjang 3 hari tanpa perlu mengambil cuti tambahan!',
        });
      }
    } else {
      if (dow === 1) {
        const d = new Date(h.date + 'T00:00:00');
        d.setDate(d.getDate() - 1);
        const leaveISO = formatDateISO(d);
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: leaveISO,
          totalDays: 4,
          leaveNeeded: 1,
          type: 'Cuti Pekerjaan (Kumpulan A)',
          tip: `Ambil 1 hari cuti pada ${formatDisplayDate(leaveISO)} (Ahad) untuk nikmati 4 hari cuti berterusan!`,
        });
      } else if (dow === 3) {
        const d = new Date(h.date + 'T00:00:00');
        d.setDate(d.getDate() + 1);
        const leaveISO = formatDateISO(d);
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: leaveISO,
          totalDays: 4,
          leaveNeeded: 1,
          type: 'Cuti Pekerjaan (Kumpulan A)',
          tip: `Ambil 1 hari cuti pada ${formatDisplayDate(leaveISO)} (Khamis) untuk nikmati 4 hari cuti berterusan!`,
        });
      } else if (dow === 0 || dow === 4) {
        ops.push({
          id: `lw-${h.id}`,
          holiday: h.name,
          holidayDate: h.date,
          leaveDate: null,
          totalDays: 3,
          leaveNeeded: 0,
          type: 'Hujung Minggu Panjang Automatik',
          tip: 'Hujung minggu panjang 3 hari secara automatik bagi Kumpulan A!',
        });
      }
    }
  });

  return ops;
}

export function calculateDateRangeStats(
  startISO: string,
  endISO: string,
  stateCode: MalaysiaStateCode
): DateRangeStats {
  if (!startISO || !endISO || endISO < startISO) {
    return { total: 0, working: 0, school: 0, weekends: 0, holidays: 0, isVerifiedYear: true };
  }

  let total = 0;
  let working = 0;
  let school = 0;
  let weekends = 0;
  let holidays = 0;

  const startYear = Number(startISO.slice(0, 4));
  const schoolGroup = resolveSchoolGroup(stateCode, startYear);
  const weekendDays = resolveWeekendDays(stateCode, startYear);
  const activeWeekend: [number, number] =
    weekendDays === 'UNVERIFIED' ? (schoolGroup === 'A' ? [5, 6] : [0, 6]) : weekendDays;

  const holDates = new Set(
    OFFICIAL_HOLIDAYS.filter(
      (h) =>
        h.states.includes(stateCode) &&
        (h.category === 'Public Holiday' || h.category === 'State Holiday')
    ).map((h) => h.date)
  );
  const kpmAddDates = new Set(
    OFFICIAL_HOLIDAYS.filter(
      (h) =>
        h.states.includes(stateCode) && h.category === 'KPM Additional Holiday'
    ).map((h) => h.date)
  );

  const cur = new Date(startISO + 'T00:00:00');
  const end = new Date(endISO + 'T00:00:00');

  while (cur <= end && total < 1000) {
    total++;
    const iso = formatDateISO(cur);
    const isWknd = activeWeekend.includes(cur.getDay());
    const isHol = holDates.has(iso);
    const isKpmAdd = kpmAddDates.has(iso);
    const isKpmBreak = Boolean(findKpmBreakForDate(iso, schoolGroup));

    if (isWknd) weekends++;
    else if (isHol) holidays++;
    else {
      working++;
      if (!isKpmBreak && !isKpmAdd) school++;
    }
    cur.setDate(cur.getDate() + 1);
  }

  return {
    total,
    working,
    school,
    weekends,
    holidays,
    isVerifiedYear: schoolGroup !== 'UNVERIFIED',
  };
}

export function calculateRemainingSchoolDays(
  year: number,
  stateCode: MalaysiaStateCode,
  todayISO: string
): number {
  const schoolGroup = resolveSchoolGroup(stateCode, year);
  const schedule = getKpmSchedule(year, schoolGroup);
  if (!schedule) return 0;

  const opening = schedule.openingDate;
  const schoolTerms = schedule.terms.filter((t) => t.type === 'school');
  const lastSchoolDay = schoolTerms[schoolTerms.length - 1]?.end ?? `${year}-12-03`;

  const refDate = todayISO < opening ? opening : todayISO;
  if (refDate > lastSchoolDay) return 0;
  if (refDate <= opening) return schedule.totalSchoolDays;

  let remaining = 0;
  schoolTerms.forEach((t) => {
    if (refDate <= t.start) {
      remaining += t.days;
    } else if (refDate <= t.end) {
      const totalSpan = Math.max(1, daysBetween(t.start, t.end) + 1);
      const leftSpan = Math.max(0, daysBetween(refDate, t.end) + 1);
      remaining += Math.round((leftSpan / totalSpan) * t.days);
    }
  });

  return remaining;
}