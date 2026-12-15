import {
  ALC_IDB_NAME,
  ALC_IDB_VERSION,
  ALC_STORE_USER_STATE_SETTINGS,
  ALC_USER_STATE_KEY,
  runSafeSchemaMigration,
} from '../malaysia-state/dbConfig';
import type { UserStateSettings } from '../malaysia-state/types';
import type { BackupPayloadV1 } from './types';

function openCalendarDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('Pelayar ini tidak menyokong IndexedDB.'));
      return;
    }

    const req = window.indexedDB.open(ALC_IDB_NAME, ALC_IDB_VERSION);

    req.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      runSafeSchemaMigration(db);
    };

    req.onblocked = () => {
      reject(new Error('Pangkalan data sedang digunakan tab lain. Sila tutup tab lain dan cuba lagi.'));
    };

    req.onsuccess = () => resolve(req.result);
    req.onerror = () =>
      reject(req.error ?? new Error(`Gagal membuka pangkalan data ${ALC_IDB_NAME}.`));
  });
}

export async function readFullBackupPayload(): Promise<BackupPayloadV1> {
  const db = await openCalendarDatabase();

  return new Promise((resolve, reject) => {
    try {
      const allStores = Array.from(db.objectStoreNames);
      const primaryStoreName =
        allStores.find((name) => name !== ALC_STORE_USER_STATE_SETTINGS) ?? null;

      const storesToOpen: string[] = [];
      if (primaryStoreName) storesToOpen.push(primaryStoreName);
      if (allStores.includes(ALC_STORE_USER_STATE_SETTINGS)) {
        storesToOpen.push(ALC_STORE_USER_STATE_SETTINGS);
      }

      if (storesToOpen.length === 0) {
        db.close();
        resolve({
          app: 'AcademicLifeCalendarMY',
          schemaVersion: 1,
          exportedAt: new Date().toISOString(),
          stateSettings: null,
          appState: {},
        });
        return;
      }

      const tx = db.transaction(storesToOpen, 'readonly');
      const keysReq = primaryStoreName ? tx.objectStore(primaryStoreName).getAllKeys() : null;
      const valsReq = primaryStoreName ? tx.objectStore(primaryStoreName).getAll() : null;
      const stateReq = storesToOpen.includes(ALC_STORE_USER_STATE_SETTINGS)
        ? tx.objectStore(ALC_STORE_USER_STATE_SETTINGS).get(ALC_USER_STATE_KEY)
        : null;

      tx.oncomplete = () => {
        db.close();
        const appStateMap: Record<string, unknown> = {};
        if (keysReq && valsReq) {
          const keys = keysReq.result ?? [];
          const vals = valsReq.result ?? [];
          keys.forEach((k, idx) => {
            appStateMap[String(k)] = vals[idx];
          });
        }

        resolve({
          app: 'AcademicLifeCalendarMY',
          schemaVersion: 1,
          exportedAt: new Date().toISOString(),
          stateSettings: (stateReq?.result as UserStateSettings | undefined) ?? null,
          appState: appStateMap,
        });
      };

      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error('Gagal membaca data sandaran dari IndexedDB.'));
      };
    } catch (err) {
      db.close();
      reject(err);
    }
  });
}

export async function restoreFullBackupPayload(
  rawText: string
): Promise<{ ok: boolean; message: string }> {
  let parsed: BackupPayloadV1;
  try {
    parsed = JSON.parse(rawText) as BackupPayloadV1;
  } catch {
    return {
      ok: false,
      message: 'Format fail tidak sah. Sila pilih fail sandaran .json yang dijana oleh aplikasi ini.',
    };
  }

  if (parsed?.app !== 'AcademicLifeCalendarMY' || !('appState' in parsed)) {
    return {
      ok: false,
      message: 'Fail ini bukan fail sandaran rasmi Academic & Life Calendar.',
    };
  }

  const db = await openCalendarDatabase();

  return new Promise((resolve) => {
    try {
      const allStores = Array.from(db.objectStoreNames);
      const primaryStoreName =
        allStores.find((name) => name !== ALC_STORE_USER_STATE_SETTINGS) ?? null;

      const storesToOpen: string[] = [];
      if (primaryStoreName) storesToOpen.push(primaryStoreName);
      if (parsed.stateSettings && allStores.includes(ALC_STORE_USER_STATE_SETTINGS)) {
        storesToOpen.push(ALC_STORE_USER_STATE_SETTINGS);
      }

      if (storesToOpen.length === 0) {
        db.close();
        resolve({
          ok: false,
          message: 'Ruang simpanan pangkalan data tidak ditemui pada peranti ini.',
        });
        return;
      }

      const tx = db.transaction(storesToOpen, 'readwrite');

      if (
        primaryStoreName &&
        parsed.appState &&
        typeof parsed.appState === 'object' &&
        !Array.isArray(parsed.appState)
      ) {
        const store = tx.objectStore(primaryStoreName);
        const usesInlineKey = store.keyPath !== null;
        Object.entries(parsed.appState as Record<string, unknown>).forEach(([key, value]) => {
          if (value === undefined) return;
          if (usesInlineKey) {
            store.put(value);
          } else {
            store.put(value, key);
          }
        });
      }

      if (parsed.stateSettings && storesToOpen.includes(ALC_STORE_USER_STATE_SETTINGS)) {
        const cleanSettings: UserStateSettings = {
          ...parsed.stateSettings,
          id: ALC_USER_STATE_KEY,
          updatedAt: new Date().toISOString(),
        };
        tx.objectStore(ALC_STORE_USER_STATE_SETTINGS).put(cleanSettings);
      }

      tx.oncomplete = () => {
        db.close();
        resolve({
          ok: true,
          message: 'Data berjaya dipulihkan! Halaman akan dimuat semula sebentar lagi...',
        });
      };

      tx.onerror = () => {
        db.close();
        resolve({
          ok: false,
          message: tx.error?.message || 'Gagal menulis data pemulihan ke pangkalan data.',
        });
      };
    } catch (err) {
      db.close();
      resolve({
        ok: false,
        message: err instanceof Error ? err.message : 'Ralat semasa memulihkan sandaran.',
      });
    }
  });
}

export function createDownloadBlobUrl(content: string, mimeType: string): string {
  const blob = new Blob([content], { type: mimeType });
  return URL.createObjectURL(blob);
}

export function triggerBlobDownload(blobUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
