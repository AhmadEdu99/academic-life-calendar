export type MalaysiaStateCode =
  | 'JHR' | 'KDH' | 'KTN' | 'MLK' | 'NSN' | 'PHG' | 'PRK' | 'PLS'
  | 'PNG' | 'SBH' | 'SWK' | 'SGR' | 'TRG' | 'KUL' | 'LBN' | 'PJY';

export type SchoolGroup = 'A' | 'B';
export type InstitutionType = 'KPM_SCHOOL' | 'NON_KPM_INSTITUTION' | 'GENERAL_PUBLIC';

export interface YearlyStateRule {
  schoolGroup: SchoolGroup;
  /** 0 = Ahad, 5 = Jumaat, 6 = Sabtu */
  weekendDays: [number, number];
  verificationStatus: 'VERIFIED';
  source: string;
  sourceUrl: string;
}

export interface MalaysiaStateRecord {
  id: MalaysiaStateCode;
  name: string;
  shortName: string;
  region: 'Semenanjung' | 'Sabah & Labuan' | 'Sarawak';
  isFederalTerritory: boolean;
  officialPortalUrl: string;
  verifiedRulesByYear: Record<number, YearlyStateRule>;
}

export interface UserStateSettings {
  id: 'primary_state_config';
  stateCode: MalaysiaStateCode | null;
  academicYear: number;
  institutionType: InstitutionType;
  isConfirmed: boolean;
  confirmedAt: string | null;
  updatedAt: string;
}

export type StateStorageErrorCode =
  | 'INDEXEDDB_UNAVAILABLE'
  | 'PHASE1_DB_NOT_FOUND'
  | 'MIGRATION_FAILED'
  | 'READ_FAILED'
  | 'WRITE_FAILED';

export interface StateStorageResult<T> {
  ok: boolean;
  data: T | null;
  errorCode?: StateStorageErrorCode;
  message?: string;
}