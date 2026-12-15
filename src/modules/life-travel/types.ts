export type TripStatus = 'Rancangan' | 'Disahkan' | 'Selesai';

export type BudgetCategory =
  | 'Pengangkutan & Penerbangan'
  | 'Penginapan'
  | 'Makan & Minum'
  | 'Tiket & Aktiviti'
  | 'Membeli-belah & Lain-lain';

export type PackingCategory =
  | 'Dokumen & Kewangan'
  | 'Pakaian'
  | 'Elektronik & Gajet'
  | 'Kesihatan & Toiletries'
  | 'Keperluan Keluarga';

export type PackingTemplateKey = 'DOMESTIC' | 'FLIGHT' | 'FAMILY';

export interface TripBudgetItem {
  id: string;
  category: BudgetCategory;
  title: string;
  estimatedRM: number;
  actualRM: number;
}

export interface PackingItem {
  id: string;
  category: PackingCategory;
  label: string;
  qty: number;
  packed: boolean;
}

export interface TripPlan {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  status: TripStatus;
  totalBudgetLimitRM: number;
  notes: string;
  budgetItems: TripBudgetItem[];
  packingItems: PackingItem[];
  updatedAt: string;
}
