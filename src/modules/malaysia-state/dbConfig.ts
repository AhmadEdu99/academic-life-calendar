export const ALC_IDB_NAME = 'AcademicLifeCalendarMY_DB';
export const ALC_IDB_VERSION = 2;

// Store sedia ada daripada Phase 1 (dikekalkan sepenuhnya)
export const ALC_STORE_APP_STATE = 'appState';
export const ALC_APP_STATE_KEY = 'alc_state_v1';

// Store baharu untuk tetapan negeri Modul 2.1
export const ALC_STORE_USER_STATE_SETTINGS = 'user_state_settings';
export const ALC_USER_STATE_KEY = 'primary_state_config';

export function runSafeSchemaMigration(db: IDBDatabase): void {
  if (!db.objectStoreNames.contains(ALC_STORE_APP_STATE)) {
    db.createObjectStore(ALC_STORE_APP_STATE);
  }
  if (!db.objectStoreNames.contains(ALC_STORE_USER_STATE_SETTINGS)) {
    db.createObjectStore(ALC_STORE_USER_STATE_SETTINGS, { keyPath: 'id' });
  }
}

export function openPhase1Database(): Promise<IDBDatabase> {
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
    req.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };
    req.onerror = () => {
      reject(req.error ?? new Error('Gagal membuka AcademicLifeCalendarMY_DB.'));
    };
  });
}