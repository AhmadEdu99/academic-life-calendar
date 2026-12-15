import type {
  MalaysiaStateCode,
  MalaysiaStateRecord,
  SchoolGroup,
  YearlyStateRule,
} from './types';

const RULE_2027_A: YearlyStateRule = {
  schoolGroup: 'A',
  weekendDays: [5, 6],
  verificationStatus: 'VERIFIED',
  source: 'Kalendar Akademik KPM 2027 (Lampiran A)',
  sourceUrl: 'https://www.moe.gov.my/',
};

const RULE_2027_B: YearlyStateRule = {
  schoolGroup: 'B',
  weekendDays: [0, 6],
  verificationStatus: 'VERIFIED',
  source: 'Kalendar Akademik KPM 2027 (Lampiran B)',
  sourceUrl: 'https://www.moe.gov.my/',
};

const RULE_2026_A: YearlyStateRule = {
  schoolGroup: 'A',
  weekendDays: [5, 6],
  verificationStatus: 'VERIFIED',
  source: 'Takwim & Kalendar Rasmi Malaysia 2026',
  sourceUrl: 'https://www.moe.gov.my/',
};

const RULE_2026_B: YearlyStateRule = {
  schoolGroup: 'B',
  weekendDays: [0, 6],
  verificationStatus: 'VERIFIED',
  source: 'Takwim & Kalendar Rasmi Malaysia 2026',
  sourceUrl: 'https://www.moe.gov.my/',
};

const GROUP_A_RULES = { 2026: RULE_2026_A, 2027: RULE_2027_A };
const GROUP_B_RULES = { 2026: RULE_2026_B, 2027: RULE_2027_B };

export const MALAYSIA_STATES_DATA: MalaysiaStateRecord[] = [
  { id: 'JHR', name: 'Johor', shortName: 'Johor', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.johor.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'KDH', name: 'Kedah', shortName: 'Kedah', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.kedah.gov.my/', verifiedRulesByYear: GROUP_A_RULES },
  { id: 'KTN', name: 'Kelantan', shortName: 'Kelantan', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.kelantan.gov.my/', verifiedRulesByYear: GROUP_A_RULES },
  { id: 'MLK', name: 'Melaka', shortName: 'Melaka', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.melaka.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'NSN', name: 'Negeri Sembilan', shortName: 'N. Sembilan', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.ns.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PHG', name: 'Pahang', shortName: 'Pahang', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.pahang.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PRK', name: 'Perak', shortName: 'Perak', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.perak.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PLS', name: 'Perlis', shortName: 'Perlis', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.perlis.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PNG', name: 'Pulau Pinang', shortName: 'P. Pinang', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.penang.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'SBH', name: 'Sabah', shortName: 'Sabah', region: 'Sabah & Labuan', isFederalTerritory: false, officialPortalUrl: 'https://www.sabah.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'SWK', name: 'Sarawak', shortName: 'Sarawak', region: 'Sarawak', isFederalTerritory: false, officialPortalUrl: 'https://www.sarawak.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'SGR', name: 'Selangor', shortName: 'Selangor', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.selangor.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'TRG', name: 'Terengganu', shortName: 'Terengganu', region: 'Semenanjung', isFederalTerritory: false, officialPortalUrl: 'https://www.terengganu.gov.my/', verifiedRulesByYear: GROUP_A_RULES },
  { id: 'KUL', name: 'WP Kuala Lumpur', shortName: 'WP Kuala Lumpur', region: 'Semenanjung', isFederalTerritory: true, officialPortalUrl: 'https://www.jwp.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'LBN', name: 'WP Labuan', shortName: 'WP Labuan', region: 'Sabah & Labuan', isFederalTerritory: true, officialPortalUrl: 'https://www.pl.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
  { id: 'PJY', name: 'WP Putrajaya', shortName: 'WP Putrajaya', region: 'Semenanjung', isFederalTerritory: true, officialPortalUrl: 'https://www.ppj.gov.my/', verifiedRulesByYear: GROUP_B_RULES },
];

export const STATE_RECORD_MAP: Record<MalaysiaStateCode, MalaysiaStateRecord> =
  MALAYSIA_STATES_DATA.reduce((acc, st) => {
    acc[st.id] = st;
    return acc;
  }, {} as Record<MalaysiaStateCode, MalaysiaStateRecord>);

export function getVerifiedYearlyRule(
  stateCode: MalaysiaStateCode | null,
  year: number
): YearlyStateRule | null {
  if (!stateCode) return null;
  const record = STATE_RECORD_MAP[stateCode];
  if (!record) return null;
  return record.verifiedRulesByYear[year] ?? null;
}

export function resolveSchoolGroup(
  stateCode: MalaysiaStateCode | null,
  year: number
): SchoolGroup | 'UNVERIFIED' {
  const rule = getVerifiedYearlyRule(stateCode, year);
  return rule ? rule.schoolGroup : 'UNVERIFIED';
}

export function resolveWeekendDays(
  stateCode: MalaysiaStateCode | null,
  year: number
): [number, number] | 'UNVERIFIED' {
  const rule = getVerifiedYearlyRule(stateCode, year);
  return rule ? rule.weekendDays : 'UNVERIFIED';
}

export function formatWeekendLabel(weekendDays: [number, number] | 'UNVERIFIED'): string {
  if (weekendDays === 'UNVERIFIED') return 'Hujung Minggu: UNVERIFIED';
  return weekendDays.includes(5) ? 'Jumaat – Sabtu' : 'Sabtu – Ahad';
}