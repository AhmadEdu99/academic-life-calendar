import {
  ALC_IDB_NAME,
  ALC_IDB_VERSION,
  ALC_STORE_USER_STATE_SETTINGS,
  runSafeSchemaMigration,
} from '../malaysia-state/dbConfig';
import type { PackingItem, PackingTemplateKey, TripPlan } from './types';

const TRAVEL_STORAGE_KEY = 'alc_life_travel_plans_v1';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB tidak disokong oleh pelayar ini.'));
      return;
    }

    const req = window.indexedDB.open(ALC_IDB_NAME, ALC_IDB_VERSION);
    req.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      runSafeSchemaMigration(db);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () =>
      reject(req.error ?? new Error('Gagal membuka pangkalan data IndexedDB.'));
  });
}

function readLocalFallback(): TripPlan[] {
  try {
    const raw = window.localStorage.getItem(TRAVEL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TripPlan[]) : [];
  } catch {
    return [];
  }
}

function writeLocalFallback(plans: TripPlan[]): void {
  try {
    window.localStorage.setItem(TRAVEL_STORAGE_KEY, JSON.stringify(plans));
  } catch {
    // Abaikan jika kuota localStorage penuh
  }
}

export async function loadTravelPlans(): Promise<TripPlan[]> {
  try {
    const db = await openDatabase();
    return await new Promise<TripPlan[]>((resolve) => {
      const allStores = Array.from(db.objectStoreNames);
      const primaryStore =
        allStores.find((name) => name !== ALC_STORE_USER_STATE_SETTINGS) ?? null;

      if (!primaryStore) {
        db.close();
        resolve(readLocalFallback());
        return;
      }

      const tx = db.transaction(primaryStore, 'readonly');
      const req = tx.objectStore(primaryStore).get(TRAVEL_STORAGE_KEY);

      tx.oncomplete = () => {
        db.close();
        const res = req.result;
        if (Array.isArray(res)) {
          resolve(res as TripPlan[]);
          return;
        }
        if (res && typeof res === 'object' && Array.isArray((res as { plans?: unknown }).plans)) {
          resolve((res as { plans: TripPlan[] }).plans);
          return;
        }
        resolve(readLocalFallback());
      };

      tx.onerror = () => {
        db.close();
        resolve(readLocalFallback());
      };
    });
  } catch {
    return readLocalFallback();
  }
}

export async function saveTravelPlans(plans: TripPlan[]): Promise<void> {
  writeLocalFallback(plans);
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve) => {
      const allStores = Array.from(db.objectStoreNames);
      const primaryStore =
        allStores.find((name) => name !== ALC_STORE_USER_STATE_SETTINGS) ?? null;

      if (!primaryStore) {
        db.close();
        resolve();
        return;
      }

      const tx = db.transaction(primaryStore, 'readwrite');
      const store = tx.objectStore(primaryStore);

      if (typeof store.keyPath === 'string') {
        store.put({ [store.keyPath]: TRAVEL_STORAGE_KEY, plans });
      } else if (store.keyPath === null) {
        store.put(plans, TRAVEL_STORAGE_KEY);
      }

      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Disimpan dalam localStorage sebagai sandaran
  }
}

export function calculateTripDays(startDate: string, endDate: string): number {
  if (!startDate || !endDate) return 1;
  const start = new Date(startDate + 'T00:00:00');
  const end = new Date(endDate + 'T00:00:00');
  const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
  return diff >= 0 ? diff + 1 : 1;
}

export function createPresetPackingItems(template: PackingTemplateKey): PackingItem[] {
  const baseStamp = Date.now();
  const presets: Record<PackingTemplateKey, Omit<PackingItem, 'id' | 'packed'>[]> = {
    DOMESTIC: [
      { category: 'Dokumen & Kewangan', label: 'Kad Pengenalan (MyKad) & Lesen Memandu', qty: 1 },
      { category: 'Dokumen & Kewangan', label: 'Kad Touch n Go / RFID & Tunai Kecemasan', qty: 1 },
      { category: 'Pakaian', label: 'Pakaian Harian & Pakaian Tidur', qty: 3 },
      { category: 'Pakaian', label: 'Selipar / Kasut Selesa', qty: 1 },
      { category: 'Elektronik & Gajet', label: 'Pengecas Telefon & Powerbank', qty: 1 },
      { category: 'Kesihatan & Toiletries', label: 'Berus Gigi, Ubat Gigi & Sabun', qty: 1 },
      { category: 'Kesihatan & Toiletries', label: 'Ubat Demam / Panadol & Plaster', qty: 1 },
    ],
    FLIGHT: [
      { category: 'Dokumen & Kewangan', label: 'Pasport / MyKad & Pas Masuk (Boarding Pass)', qty: 1 },
      { category: 'Dokumen & Kewangan', label: 'Tempahan Hotel & Insurans Perjalanan', qty: 1 },
      { category: 'Dokumen & Kewangan', label: 'Kad Kredit / Debit Antarabangsa & Mata Wang', qty: 1 },
      { category: 'Pakaian', label: 'Jaket Sejuk (dalam kabin) & Pakaian Utama', qty: 4 },
      { category: 'Elektronik & Gajet', label: 'Universal Travel Adapter & Kabel Pengecas', qty: 1 },
      { category: 'Elektronik & Gajet', label: 'Powerbank (bawa dalam beg kabin sahaja)', qty: 1 },
      { category: 'Kesihatan & Toiletries', label: 'Cecair Toiletries bawah 100ml (beg lutsinar)', qty: 1 },
    ],
    FAMILY: [
      { category: 'Dokumen & Kewangan', label: 'MyKad / MyKid Semua Ahli Keluarga', qty: 1 },
      { category: 'Keperluan Keluarga', label: 'Susu, Botol & Makanan Ringan Anak', qty: 1 },
      { category: 'Keperluan Keluarga', label: 'Lampin Pakai Buang & Tisu Basah (Wet Wipes)', qty: 2 },
      { category: 'Pakaian', label: 'Baju Persalinan Tambahan Anak', qty: 4 },
      { category: 'Kesihatan & Toiletries', label: 'Termometer, Ubat Demam Kanak-kanak & Minyak Angin', qty: 1 },
      { category: 'Elektronik & Gajet', label: 'Pengecas Telefon & Kabel Kereta', qty: 1 },
    ],
  };

  return presets[template].map((item, index) => ({
    ...item,
    id: 'pack-' + baseStamp + '-' + index,
    packed: false,
  }));
}
