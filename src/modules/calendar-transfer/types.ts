import type { MalaysiaStateCode, UserStateSettings } from '../malaysia-state/types';

export interface BackupPayloadV1 {
  app: 'AcademicLifeCalendarMY';
  schemaVersion: 1;
  exportedAt: string;
  stateSettings: UserStateSettings | null;
  appState: unknown;
}

export interface IcsExportOptions {
  year: number;
  stateCode: MalaysiaStateCode;
  includePublicAndStateHolidays: boolean;
  includeKpmAdditionalHolidays: boolean;
  includeKpmSchoolBreaks: boolean;
  includePaydays: boolean;
  includePersonalEvents: boolean;
}

export interface PersonalCalendarItem {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate?: string;  // YYYY-MM-DD
  category?: string;
  notes?: string;
}