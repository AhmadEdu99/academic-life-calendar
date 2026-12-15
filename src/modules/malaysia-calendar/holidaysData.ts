import type { MalaysiaStateCode } from '../malaysia-state/types';
import type { OfficialHolidayRecord } from './types';

export const ALL_STATE_IDS: MalaysiaStateCode[] = [
  'JHR', 'KDH', 'KTN', 'MLK', 'NSN', 'PHG', 'PRK', 'PLS',
  'PNG', 'SBH', 'SWK', 'SGR', 'TRG', 'KUL', 'LBN', 'PJY',
];

export const GROUP_A_IDS: MalaysiaStateCode[] = ['KDH', 'KTN', 'TRG'];
export const GROUP_B_IDS: MalaysiaStateCode[] = ALL_STATE_IDS.filter(
  (id) => !GROUP_A_IDS.includes(id)
);

export const OFFICIAL_HOLIDAYS: OfficialHolidayRecord[] = [
  // --- 2027 FEDERAL, STATE & KPM ADDITIONAL HOLIDAYS ---
  { id: 'h27-ny', name: 'Tahun Baru 2027', date: '2027-01-01', year: 2027, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KUL', 'LBN', 'PJY', 'MLK', 'NSN', 'PHG', 'PNG', 'PRK', 'SBH', 'SWK', 'SGR'], status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-tp', name: 'Hari Thaipusam', date: '2027-01-22', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['JHR', 'KUL', 'NSN', 'PNG', 'PRK', 'PJY', 'SGR'], unconfirmedStates: ['KDH'], status: 'Provisional', source: 'Warta Kerajaan Negeri', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-wp', name: 'Hari Wilayah Persekutuan', date: '2027-02-01', year: 2027, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KUL', 'LBN', 'PJY'], status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-kpm-tbc1', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-05', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_B_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-tbc1', name: 'Tahun Baharu Cina (Hari Pertama)', date: '2027-02-06', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM & Portal Kerajaan Malaysia', url: 'https://www.moe.gov.my/' },
  { id: 'h27-tbc2', name: 'Tahun Baharu Cina (Hari Kedua)', date: '2027-02-07', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM & Portal Kerajaan Malaysia', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc2', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-08', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ['KTN', 'TRG'], status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc3', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-09', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc4', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-10', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc5', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-11', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-tbc6', name: 'Cuti Tambahan KPM (Tahun Baharu Cina)', date: '2027-02-12', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_B_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-nz', name: 'Hari Nuzul Al-Quran', date: '2027-02-24', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['KUL', 'LBN', 'PJY', 'KTN', 'PHG', 'PRK', 'PLS', 'PNG', 'SGR', 'TRG'], status: 'Provisional', source: 'Portal Kerajaan Negeri (Tertakluk Cerapan)', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-hra1', name: 'Hari Raya Aidilfitri (Hari Pertama)', date: '2027-03-10', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C & SPANM 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-hra2', name: 'Hari Raya Aidilfitri (Hari Kedua)', date: '2027-03-11', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C & SPANM 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-hra', name: 'Cuti Tambahan KPM (Hari Raya Puasa)', date: '2027-03-14', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_A_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-gf', name: 'Good Friday', date: '2027-03-26', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SBH', 'SWK'], status: 'Verified', source: 'Kerajaan Negeri Sabah & Sarawak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-hp', name: 'Hari Pekerja', date: '2027-05-01', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-kpm-hrh1', name: 'Cuti Tambahan KPM (Hari Raya Korban)', date: '2027-05-16', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_A_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-hrh1', name: 'Hari Raya Aidiladha (Hari Pertama)', date: '2027-05-17', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C & SPANM 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-hrh2', name: 'Hari Raya Aidiladha (Hari Kedua)', date: '2027-05-18', year: 2027, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KTN', 'TRG'], unconfirmedStates: ['KDH', 'PLS'], status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-hrh2', name: 'Cuti Tambahan KPM (Hari Raya Korban)', date: '2027-05-18', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ['KDH', ...GROUP_B_IDS], status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-hrh3', name: 'Cuti Tambahan KPM (Hari Raya Korban)', date: '2027-05-19', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-wsk', name: 'Hari Wesak', date: '2027-05-20', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-wsk', name: 'Cuti Tambahan KPM (Hari Wesak)', date: '2027-05-21', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_B_IDS, status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-km1', name: 'Pesta Kaamatan (Hari Pertama)', date: '2027-05-30', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SBH', 'LBN'], status: 'Verified', source: 'KPM Lampiran C & Kerajaan Sabah', url: 'https://www.moe.gov.my/' },
  { id: 'h27-km2', name: 'Pesta Kaamatan (Hari Kedua)', date: '2027-05-31', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SBH', 'LBN'], status: 'Verified', source: 'KPM Lampiran C & Kerajaan Sabah', url: 'https://www.moe.gov.my/' },
  { id: 'h27-gw1', name: 'Hari Gawai Dayak (Hari Pertama)', date: '2027-06-01', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SWK'], status: 'Verified', source: 'KPM Lampiran C & Kerajaan Sarawak', url: 'https://www.moe.gov.my/' },
  { id: 'h27-gw2', name: 'Hari Gawai Dayak (Hari Kedua)', date: '2027-06-02', year: 2027, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SWK'], status: 'Verified', source: 'KPM Lampiran C & Kerajaan Sarawak', url: 'https://www.moe.gov.my/' },
  { id: 'h27-am', name: 'Awal Muharram (Maal Hijrah)', date: '2027-06-06', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Provisional', source: 'Portal Kerajaan Malaysia (Tertakluk Pengesahan)', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-ydpa', name: 'Hari Keputeraan Rasmi YDP Agong', date: '2027-06-07', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-mr', name: 'Maulidur Rasul', date: '2027-08-15', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Provisional', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-mdk', name: 'Hari Kebangsaan (Merdeka)', date: '2027-08-31', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-hm', name: 'Hari Malaysia', date: '2027-09-16', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h27-kpm-dp1', name: 'Cuti Tambahan KPM (Hari Deepavali)', date: '2027-10-27', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ALL_STATE_IDS.filter((s) => s !== 'SWK'), status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-dp', name: 'Hari Deepavali', date: '2027-10-28', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan (Kecuali Sarawak)', states: ALL_STATE_IDS.filter((s) => s !== 'SWK'), status: 'Verified', source: 'KPM Lampiran C & SPANM 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-dp-swk', name: 'Cuti Tambahan KPM (Hari Deepavali - Sarawak)', date: '2027-10-28', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: ['SWK'], status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-kpm-dp2', name: 'Cuti Tambahan KPM (Hari Deepavali)', date: '2027-10-29', year: 2027, category: 'KPM Additional Holiday', subType: 'Cuti Tambahan KPM', states: GROUP_B_IDS.filter((s) => s !== 'SWK'), status: 'Verified', source: 'KPM Lampiran C 2027', url: 'https://www.moe.gov.my/' },
  { id: 'h27-xmas', name: 'Hari Krismas', date: '2027-12-25', year: 2027, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'KPM & Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },

  // --- 2026 VERIFIED HIGHLIGHTS ---
  { id: 'h26-ny', name: 'Tahun Baru 2026', date: '2026-01-01', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KUL', 'LBN', 'PJY', 'MLK', 'NSN', 'PHG', 'PNG', 'PRK', 'SBH', 'SWK', 'SGR'], status: 'Verified', source: 'Kalendar 2026 Rasmi', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-nsn', name: 'Hari Keputeraan YDP Besar Negeri Sembilan', date: '2026-01-14', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['NSN'], status: 'Verified', source: 'Kerajaan Negeri Sembilan', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-im', name: 'Cuti Ganti Israk dan Mikraj', date: '2026-01-18', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['TRG'], status: 'Verified', source: 'Kerajaan Negeri Terengganu', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-tp', name: 'Hari Thaipusam', date: '2026-02-01', year: 2026, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['JHR', 'KUL', 'NSN', 'PNG', 'PRK', 'PJY', 'SGR'], status: 'Verified', source: 'Warta Kerajaan Negeri 2026', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-wp', name: 'Hari Wilayah Persekutuan', date: '2026-02-01', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['KUL', 'LBN', 'PJY'], status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-tpg', name: 'Cuti Ganti Hari Thaipusam', date: '2026-02-02', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['JHR', 'KUL', 'NSN', 'PNG', 'PRK', 'PJY', 'SGR'], status: 'Verified', source: 'Warta Kerajaan Negeri 2026', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-trg', name: 'Hari Pertabalan Sultan Terengganu', date: '2026-03-04', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['TRG'], status: 'Verified', source: 'Kerajaan Negeri Terengganu', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-nzg', name: 'Cuti Ganti Nuzul Al-Quran', date: '2026-03-08', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['KTN', 'TRG'], status: 'Verified', source: 'Kerajaan Negeri Kelantan & Terengganu', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-hra', name: 'Hari Raya Aidilfitri', date: '2026-03-21', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-gf', name: 'Good Friday', date: '2026-04-03', year: 2026, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SBH', 'SWK'], status: 'Verified', source: 'Kerajaan Sabah & Sarawak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-hp', name: 'Hari Pekerja', date: '2026-05-01', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-hpg', name: 'Cuti Ganti Hari Pekerja', date: '2026-05-03', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['KDH'], status: 'Verified', source: 'Kerajaan Negeri Kedah', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-ydpa', name: 'Hari Keputeraan Rasmi YDP Agong', date: '2026-06-01', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-gw1', name: 'Hari Gawai Dayak', date: '2026-06-01', year: 2026, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SWK'], status: 'Verified', source: 'Kerajaan Negeri Sarawak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-gw2', name: 'Hari Gawai Dayak (Hari Kedua)', date: '2026-06-02', year: 2026, category: 'State Holiday', subType: 'Cuti Perayaan Negeri', states: ['SWK'], status: 'Verified', source: 'Kerajaan Negeri Sarawak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-png1', name: 'Hari Perisytiharan Tapak Warisan Dunia', date: '2026-07-07', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['PNG'], status: 'Verified', source: 'Kerajaan Pulau Pinang', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-jhr', name: 'Hari Hol Almarhum Sultan Iskandar', date: '2026-07-21', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['JHR'], status: 'Verified', source: 'Kerajaan Negeri Johor', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-mr', name: 'Maulidur Rasul', date: '2026-08-25', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-mdk', name: 'Hari Merdeka', date: '2026-08-31', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-hm', name: 'Hari Malaysia', date: '2026-09-16', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-prk', name: 'Hari Keputeraan Sultan Perak', date: '2026-11-06', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['PRK'], status: 'Verified', source: 'Kerajaan Negeri Perak', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-dp', name: 'Hari Deepavali', date: '2026-11-08', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan (Kecuali Sarawak)', states: ALL_STATE_IDS.filter((s) => s !== 'SWK'), status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-dpg', name: 'Cuti Ganti Deepavali', date: '2026-11-09', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ALL_STATE_IDS.filter((s) => s !== 'SWK' && !GROUP_A_IDS.includes(s)), status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-sgr', name: 'Hari Keputeraan Sultan Selangor', date: '2026-12-11', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['SGR'], status: 'Verified', source: 'Kerajaan Negeri Selangor', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-xmas-e', name: 'Christmas Eve', date: '2026-12-24', year: 2026, category: 'State Holiday', subType: 'Cuti Umum Negeri', states: ['SBH'], status: 'Verified', source: 'Kerajaan Negeri Sabah', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-xmas', name: 'Hari Krismas', date: '2026-12-25', year: 2026, category: 'Public Holiday', subType: 'Cuti Umum Persekutuan', states: ALL_STATE_IDS, status: 'Verified', source: 'Portal Kerajaan Malaysia', url: 'https://www.malaysia.gov.my/' },
  { id: 'h26-xmas-g', name: 'Cuti Ganti Hari Krismas', date: '2026-12-27', year: 2026, category: 'State Holiday', subType: 'Cuti Gantian', states: ['KDH'], status: 'Verified', source: 'Kerajaan Negeri Kedah', url: 'https://www.malaysia.gov.my/' },
];

export function getHolidaysForStateAndYear(
  stateCode: MalaysiaStateCode,
  year: number
): OfficialHolidayRecord[] {
  return OFFICIAL_HOLIDAYS.filter(
    (h) => h.year === year && h.states.includes(stateCode)
  );
}

export function getHolidaysForDate(
  dateISO: string,
  stateCode: MalaysiaStateCode
): OfficialHolidayRecord[] {
  return OFFICIAL_HOLIDAYS.filter(
    (h) => h.date === dateISO && h.states.includes(stateCode)
  );
}