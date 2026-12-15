import type { PaydayRecord } from './types';

const SPANM_2027_SOURCE = 'SPANM Bil. 5/2026 (JANM Malaysia)';

export const PAYDAYS_BY_YEAR: Record<number, PaydayRecord[]> = {
  2027: [
    { id: 'pay-2027-01', year: 2027, date: '2027-01-25', month: 'Januari', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-02', year: 2027, date: '2027-02-25', month: 'Februari', note: 'Tahun Baharu Cina (6 & 7 Feb)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-03', year: 2027, date: '2027-03-25', month: 'Mac', note: 'Hari Raya Puasa (10 & 11 Mac)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-04', year: 2027, date: '2027-04-22', month: 'April', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-05', year: 2027, date: '2027-05-12', month: 'Mei', note: 'Awal sempena Hari Raya Haji (17 & 18 Mei)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-06', year: 2027, date: '2027-06-17', month: 'Jun', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-07', year: 2027, date: '2027-07-21', month: 'Julai', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-08', year: 2027, date: '2027-08-25', month: 'Ogos', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-09', year: 2027, date: '2027-09-23', month: 'September', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-10', year: 2027, date: '2027-10-21', month: 'Oktober', note: 'Awal sempena Hari Deepavali (28 Okt)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-11', year: 2027, date: '2027-11-25', month: 'November', note: 'Pembayaran Emolumen Bulanan', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
    { id: 'pay-2027-12', year: 2027, date: '2027-12-20', month: 'Disember', note: 'Awal sempena Hari Krismas (25 Dis)', source: SPANM_2027_SOURCE, verificationStatus: 'Verified' },
  ],
};

export const PAYDAYS_2027 = PAYDAYS_BY_YEAR[2027];

export function getPaydaysForYear(year: number): PaydayRecord[] {
  return PAYDAYS_BY_YEAR[year] ?? [];
}

export function getNextPayday(fromDateISO: string): PaydayRecord | null {
  const allPaydays = Object.values(PAYDAYS_BY_YEAR)
    .flat()
    .sort((a, b) => a.date.localeCompare(b.date));
  return allPaydays.find((p) => p.date >= fromDateISO) ?? null;
}