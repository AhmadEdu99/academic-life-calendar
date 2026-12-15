import {
  ALC_IDB_NAME,
  ALC_IDB_VERSION,
  ALC_STORE_USER_STATE_SETTINGS,
  ALC_USER_STATE_KEY,
  runSafeSchemaMigration,
} from './dbConfig';
import type { StateStorageResult, UserStateSettings } from './types';

export const UNCONFIRMED_STATE_SETTINGS: UserStateSettings = {
  id: ALC_USER_STATE_KEY,
  stateCode: null,
  academicYear: 2027,
  institutionType: 'KPM_SCHOOL',
  isConfirmed: false,
  confirmedAt: null,
  updatedAt: new Date().toISOString(),
};

export async function checkPhase1DatabaseExists(): Promise<boolean | 'UNKNOWN'> {
  if (typeof window === 'undefined' || !window.indexedDB) return false;

  if (typeof window.indexedDB.databases === 'function') {
    try {
      const dbs = await window.indexedDB.databases();
      return dbs.some((d) => d.name === ALC_IDB_NAME);
    } catch {
      return 'UNKNOWN';
    }
  }
  return 'UNKNOWN';
}

async function openExistingPhase1DB(): Promise<StateStorageResult<IDBDatabase>> {
  if (typeof window === 'undefined' || !window.indexedDB) {
    return {
      ok: false,
      data: null,
      errorCode: 'INDEXEDDB_UNAVAILABLE',
      message: 'Pelayar tidak menyokong IndexedDB.',
    };
  }

  const exists = await checkPhase1DatabaseExists();
  if (exists === false) {
    return {
      ok: false,
      data: null,
      errorCode: 'PHASE1_DB_NOT_FOUND',
      message: `Pangkalan data Phase 1 (${ALC_IDB_NAME}) tidak ditemui. Tiada pangkalan data baharu dicipta secara automatik.`,
    };
  }

  return new Promise((resolve) => {
    let abortedMissingDb = false;
    const req = window.indexedDB.open(ALC_IDB_NAME, ALC_IDB_VERSION);

    req.onupgradeneeded = (event) => {
      const openReq = event.target as IDBOpenDBRequest;
      const db = openReq.result;

      if (event.oldVersion === 0) {
        abortedMissingDb = true;
        openReq.transaction?.abort();
        return;
      }

      runSafeSchemaMigration(db);
    };

    req.onsuccess = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(ALC_STORE_USER_STATE_SETTINGS)) {
        db.close();
        resolve({
          ok: false,
          data: null,
          errorCode: 'MIGRATION_FAILED',
          message: `Object store '${ALC_STORE_USER_STATE_SETTINGS}' gagal disediakan dalam ${ALC_IDB_NAME}.`,
        });
        return;
      }
      resolve({ ok: true, data: db });
    };

    req.onerror = () => {
      if (abortedMissingDb) {
        resolve({
          ok: false,
          data: null,
          errorCode: 'PHASE1_DB_NOT_FOUND',
          message: `Pangkalan data Phase 1 (${ALC_IDB_NAME}) tidak ditemui. Tiada pangkalan data baharu dicipta secara automatik.`,
        });
        return;
      }
      resolve({
        ok: false,
        data: null,
        errorCode: 'MIGRATION_FAILED',
        message: req.error?.message || `Gagal membuka ${ALC_IDB_NAME}.`,
      });
    };
  });
}

export async function loadUserStateSettings(): Promise<StateStorageResult<UserStateSettings>> {
  const openRes = await openExistingPhase1DB();
  if (!openRes.ok || !openRes.data) {
    return {
      ok: false,
      data: null,
      errorCode: openRes.errorCode,
      message: openRes.message,
    };
  }

  const db = openRes.data;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(ALC_STORE_USER_STATE_SETTINGS, 'readonly');
      const store = tx.objectStore(ALC_STORE_USER_STATE_SETTINGS);
      const getReq = store.get(ALC_USER_STATE_KEY);

      getReq.onsuccess = () => {
        db.close();
        resolve({
          ok: true,
          data: (getReq.result as UserStateSettings | undefined) ?? null,
        });
      };

      getReq.onerror = () => {
        db.close();
        resolve({
          ok: false,
          data: null,
          errorCode: 'READ_FAILED',
          message: getReq.error?.message || 'Gagal membaca tetapan negeri.',
        });
      };
    } catch (err) {
      db.close();
      resolve({
        ok: false,
        data: null,
        errorCode: 'READ_FAILED',
        message: err instanceof Error ? err.message : 'Ralat transaksi bacaan.',
      });
    }
  });
}

export async function saveUserStateSettings(
  settings: UserStateSettings
): Promise<StateStorageResult<UserStateSettings>> {
  const openRes = await openExistingPhase1DB();
  if (!openRes.ok || !openRes.data) {
    return {
      ok: false,
      data: null,
      errorCode: openRes.errorCode,
      message: openRes.message,
    };
  }

  const db = openRes.data;
  const payload: UserStateSettings = {
    ...settings,
    id: ALC_USER_STATE_KEY,
    updatedAt: new Date().toISOString(),
  };

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(ALC_STORE_USER_STATE_SETTINGS, 'readwrite');
      const store = tx.objectStore(ALC_STORE_USER_STATE_SETTINGS);
      store.put(payload);

      tx.oncomplete = () => {
        db.close();
        resolve({ ok: true, data: payload });
      };

      tx.onerror = () => {
        db.close();
        resolve({
          ok: false,
          data: null,
          errorCode: 'WRITE_FAILED',
          message: tx.error?.message || 'Gagal menyimpan tetapan negeri.',
        });
      };
    } catch (err) {
      db.close();
      resolve({
        ok: false,
        data: null,
        errorCode: 'WRITE_FAILED',
        message: err instanceof Error ? err.message : 'Ralat transaksi simpanan.',
      });
    }
  });
}