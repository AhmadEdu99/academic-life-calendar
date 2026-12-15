import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type {
  InstitutionType,
  MalaysiaStateCode,
  MalaysiaStateRecord,
  SchoolGroup,
  StateStorageErrorCode,
  UserStateSettings,
  YearlyStateRule,
} from './types';
import {
  MALAYSIA_STATES_DATA,
  STATE_RECORD_MAP,
  getVerifiedYearlyRule,
  resolveSchoolGroup,
  resolveWeekendDays,
} from './statesData';
import {
  UNCONFIRMED_STATE_SETTINGS,
  loadUserStateSettings,
  saveUserStateSettings,
} from './stateStorage';

interface MalaysiaStateContextValue {
  isReady: boolean;
  isStateConfirmed: boolean;
  dbError: { code: StateStorageErrorCode; message: string } | null;
  settings: UserStateSettings;
  activeState: MalaysiaStateRecord | null;
  yearlyRule: YearlyStateRule | null;
  schoolGroup: SchoolGroup | 'UNVERIFIED';
  weekendDays: [number, number] | 'UNVERIFIED';
  allStates: MalaysiaStateRecord[];
  confirmInitialSelection: (
    stateCode: MalaysiaStateCode,
    institutionType: InstitutionType
  ) => Promise<boolean>;
  setStateCode: (code: MalaysiaStateCode) => Promise<boolean>;
  setAcademicYear: (year: number) => Promise<boolean>;
  setInstitutionType: (type: InstitutionType) => Promise<boolean>;
  reloadFromPhase1DB: () => Promise<void>;
}

const MalaysiaStateContext = createContext<MalaysiaStateContextValue | null>(null);

interface ProviderProps {
  children: React.ReactNode;
  phase1DbReady: boolean;
  onStateChanged?: (next: UserStateSettings) => void;
}

export const MalaysiaStateProvider: React.FC<ProviderProps> = ({
  children,
  phase1DbReady,
  onStateChanged,
}) => {
  const [settings, setSettings] = useState<UserStateSettings>(UNCONFIRMED_STATE_SETTINGS);
  const [isReady, setIsReady] = useState(false);
  const [dbError, setDbError] = useState<{
    code: StateStorageErrorCode;
    message: string;
  } | null>(null);

  const reloadFromPhase1DB = useCallback(async () => {
    const result = await loadUserStateSettings();
    if (!result.ok) {
      setDbError({
        code: result.errorCode ?? 'READ_FAILED',
        message: result.message ?? 'Gagal membaca pangkalan data Phase 1.',
      });
      setIsReady(true);
      return;
    }

    setDbError(null);
    if (result.data) {
      setSettings(result.data);
    } else {
      setSettings(UNCONFIRMED_STATE_SETTINGS);
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!phase1DbReady) return;
    reloadFromPhase1DB();
  }, [phase1DbReady, reloadFromPhase1DB]);

  const persistUpdate = useCallback(
    async (partial: Partial<UserStateSettings>): Promise<boolean> => {
      const next: UserStateSettings = {
        ...settings,
        ...partial,
        updatedAt: new Date().toISOString(),
      };

      const res = await saveUserStateSettings(next);
      if (!res.ok || !res.data) {
        setDbError({
          code: res.errorCode ?? 'WRITE_FAILED',
          message: res.message ?? 'Gagal menyimpan tetapan negeri ke AcademicLifeCalendarMY_DB.',
        });
        return false;
      }

      setDbError(null);
      setSettings(res.data);
      onStateChanged?.(res.data);
      return true;
    },
    [settings, onStateChanged]
  );

  const confirmInitialSelection = useCallback(
    (stateCode: MalaysiaStateCode, institutionType: InstitutionType) =>
      persistUpdate({
        stateCode,
        institutionType,
        isConfirmed: true,
        confirmedAt: new Date().toISOString(),
      }),
    [persistUpdate]
  );

  const setStateCode = useCallback(
    (stateCode: MalaysiaStateCode) =>
      persistUpdate({
        stateCode,
        isConfirmed: true,
        confirmedAt: settings.confirmedAt ?? new Date().toISOString(),
      }),
    [persistUpdate, settings.confirmedAt]
  );

  const setAcademicYear = useCallback(
    (academicYear: number) => persistUpdate({ academicYear }),
    [persistUpdate]
  );

  const setInstitutionType = useCallback(
    (institutionType: InstitutionType) => persistUpdate({ institutionType }),
    [persistUpdate]
  );

  const value = useMemo<MalaysiaStateContextValue>(() => {
    const activeState = settings.stateCode ? STATE_RECORD_MAP[settings.stateCode] : null;
    const yearlyRule = getVerifiedYearlyRule(settings.stateCode, settings.academicYear);

    return {
      isReady,
      isStateConfirmed: Boolean(settings.isConfirmed && settings.stateCode),
      dbError,
      settings,
      activeState,
      yearlyRule,
      schoolGroup: resolveSchoolGroup(settings.stateCode, settings.academicYear),
      weekendDays: resolveWeekendDays(settings.stateCode, settings.academicYear),
      allStates: MALAYSIA_STATES_DATA,
      confirmInitialSelection,
      setStateCode,
      setAcademicYear,
      setInstitutionType,
      reloadFromPhase1DB,
    };
  }, [
    isReady,
    dbError,
    settings,
    confirmInitialSelection,
    setStateCode,
    setAcademicYear,
    setInstitutionType,
    reloadFromPhase1DB,
  ]);

  return (
    <MalaysiaStateContext.Provider value={value}>
      {children}
    </MalaysiaStateContext.Provider>
  );
};

export function useMalaysiaState(): MalaysiaStateContextValue {
  const ctx = useContext(MalaysiaStateContext);
  if (!ctx) {
    throw new Error('useMalaysiaState mesti digunakan di dalam <MalaysiaStateProvider>.');
  }
  return ctx;
}