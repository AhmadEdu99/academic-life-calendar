import type { MalaysiaStateCode, SchoolGroup } from '../malaysia-state/types';

export type VerificationStatus =
  | 'Verified'
  | 'Provisional'
  | 'Pending Announcement'
  | 'Unverified';

export type HolidayCategory =
  | 'Public Holiday'
  | 'State Holiday'
  | 'KPM Additional Holiday';

export interface OfficialHolidayRecord {
  id: string;
  name: string;
  date: string; // Format YYYY-MM-DD
  year: number;
  category: HolidayCategory;
  subType: string;
  states: MalaysiaStateCode[];
  unconfirmedStates?: MalaysiaStateCode[];
  status: VerificationStatus;
  source: string;
  url: string;
}

export interface KpmAcademicTerm {
  id: string;
  name: string;
  type: 'school' | 'break';
  start: string;
  end: string;
  days: number;
  weeks: number;
}

export interface KpmAcademicGroupSchedule {
  year: number;
  group: SchoolGroup;
  groupName: string;
  totalSchoolDays: number;
  totalSchoolWeeks: number;
  totalBreakDays: number;
  totalBreakWeeks: number;
  openingDate: string;
  source: string;
  sourceUrl: string;
  verificationStatus: VerificationStatus;
  terms: KpmAcademicTerm[];
}

export interface PaydayRecord {
  id: string;
  year: number;
  date: string;
  month: string;
  note: string;
  source: string;
  verificationStatus: VerificationStatus;
}

export interface DateStatusEvaluation {
  date: string;
  stateCode: MalaysiaStateCode;
  verdict: string;
  category: string;
  title: string;
  reason: string;
  status: VerificationStatus;
  source: string;
  url: string;
  isWeekend: boolean;
  kpmBreak: KpmAcademicTerm | null;
}

export interface LongWeekendOpportunity {
  id: string;
  holiday: string;
  holidayDate: string;
  leaveDate: string | null;
  totalDays: number;
  leaveNeeded: number;
  type: string;
  tip: string;
}

export interface DateRangeStats {
  total: number;
  working: number;
  school: number;
  weekends: number;
  holidays: number;
  isVerifiedYear: boolean;
}