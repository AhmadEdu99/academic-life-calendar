import type { SchoolGroup } from '../malaysia-state/types';
import type { KpmAcademicGroupSchedule, KpmAcademicTerm } from './types';

export const KPM_ACADEMIC_BY_YEAR: Record<
  number,
  Record<SchoolGroup, KpmAcademicGroupSchedule>
> = {
  2027: {
    A: {
      year: 2027,
      group: 'A',
      groupName: 'Kumpulan A (Kedah, Kelantan, Terengganu)',
      totalSchoolDays: 201,
      totalSchoolWeeks: 44,
      totalBreakDays: 63,
      totalBreakWeeks: 8,
      openingDate: '2027-01-04',
      source: 'Kalendar Akademik KPM 2027 (Lampiran A)',
      sourceUrl: 'https://www.moe.gov.my/',
      verificationStatus: 'Verified',
      terms: [
        { id: 'a-p1-1', name: 'Penggal 1 (Bahagian 1)', type: 'school', start: '2027-01-04', end: '2027-03-04', days: 39, weeks: 9 },
        { id: 'a-c1', name: 'Cuti Penggal 1, Tahun 2027', type: 'break', start: '2027-03-05', end: '2027-03-13', days: 9, weeks: 1 },
        { id: 'a-p1-2', name: 'Penggal 1 (Bahagian 2)', type: 'school', start: '2027-03-14', end: '2027-05-20', days: 43, weeks: 10 },
        { id: 'a-cpt', name: 'Cuti Pertengahan Tahun 2027', type: 'break', start: '2027-05-21', end: '2027-06-05', days: 16, weeks: 2 },
        { id: 'a-p2-1', name: 'Penggal 2 (Bahagian 1)', type: 'school', start: '2027-06-06', end: '2027-08-26', days: 57, weeks: 12 },
        { id: 'a-c2', name: 'Cuti Penggal 2, Tahun 2027', type: 'break', start: '2027-08-27', end: '2027-09-04', days: 9, weeks: 1 },
        { id: 'a-p2-2', name: 'Penggal 2 (Bahagian 2)', type: 'school', start: '2027-09-05', end: '2027-12-02', days: 62, weeks: 13 },
        { id: 'a-cat', name: 'Cuti Akhir Persekolahan Tahun 2027', type: 'break', start: '2027-12-03', end: '2027-12-31', days: 29, weeks: 4 },
      ],
    },
    B: {
      year: 2027,
      group: 'B',
      groupName: 'Kumpulan B (Johor, Melaka, N. Sembilan, Pahang, Perak, Perlis, P. Pinang, Sabah, Sarawak, Selangor & WP)',
      totalSchoolDays: 203,
      totalSchoolWeeks: 44,
      totalBreakDays: 62,
      totalBreakWeeks: 8,
      openingDate: '2027-01-04',
      source: 'Kalendar Akademik KPM 2027 (Lampiran B)',
      sourceUrl: 'https://www.moe.gov.my/',
      verificationStatus: 'Verified',
      terms: [
        { id: 'b-p1-1', name: 'Penggal 1 (Bahagian 1)', type: 'school', start: '2027-01-04', end: '2027-03-05', days: 39, weeks: 9 },
        { id: 'b-c1', name: 'Cuti Penggal 1, Tahun 2027', type: 'break', start: '2027-03-06', end: '2027-03-14', days: 9, weeks: 1 },
        { id: 'b-p1-2', name: 'Penggal 1 (Bahagian 2)', type: 'school', start: '2027-03-15', end: '2027-05-21', days: 45, weeks: 10 },
        { id: 'b-cpt', name: 'Cuti Pertengahan Tahun 2027', type: 'break', start: '2027-05-22', end: '2027-06-06', days: 16, weeks: 2 },
        { id: 'b-p2-1', name: 'Penggal 2 (Bahagian 1)', type: 'school', start: '2027-06-07', end: '2027-08-27', days: 58, weeks: 12 },
        { id: 'b-c2', name: 'Cuti Penggal 2, Tahun 2027', type: 'break', start: '2027-08-28', end: '2027-09-05', days: 9, weeks: 1 },
        { id: 'b-p2-2', name: 'Penggal 2 (Bahagian 2)', type: 'school', start: '2027-09-06', end: '2027-12-03', days: 61, weeks: 13 },
        { id: 'b-cat', name: 'Cuti Akhir Persekolahan Tahun 2027', type: 'break', start: '2027-12-04', end: '2027-12-31', days: 28, weeks: 4 },
      ],
    },
  },
};

export const KPM_ACADEMIC_2027 = KPM_ACADEMIC_BY_YEAR[2027];

export function getKpmSchedule(
  year: number,
  group: SchoolGroup | 'UNVERIFIED'
): KpmAcademicGroupSchedule | null {
  if (group === 'UNVERIFIED') return null;
  return KPM_ACADEMIC_BY_YEAR[year]?.[group] ?? null;
}

export function findKpmBreakForDate(
  dateISO: string,
  group: SchoolGroup | 'UNVERIFIED'
): KpmAcademicTerm | null {
  const year = Number(dateISO.slice(0, 4));
  const schedule = getKpmSchedule(year, group);
  if (!schedule) return null;
  return (
    schedule.terms.find(
      (t) => t.type === 'break' && dateISO >= t.start && dateISO <= t.end
    ) ?? null
  );
}