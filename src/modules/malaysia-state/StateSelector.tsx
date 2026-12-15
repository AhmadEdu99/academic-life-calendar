import React, { useState } from 'react';
import { MapPin, ShieldCheck, AlertTriangle, CheckCircle2, Building2 } from 'lucide-react';
import { useMalaysiaState } from './StateContext';
import { formatWeekendLabel, resolveSchoolGroup } from './statesData';
import type { InstitutionType, MalaysiaStateCode } from './types';

interface StateSelectorProps {
  compact?: boolean;
  onChangedToast?: (message: string) => void;
}

export const StateSelector: React.FC<StateSelectorProps> = ({
  compact = true,
  onChangedToast,
}) => {
  const {
    isReady,
    settings,
    activeState,
    schoolGroup,
    weekendDays,
    allStates,
    setStateCode,
    setInstitutionType,
  } = useMalaysiaState();

  if (!isReady) {
    return (
      <div className="h-8 w-44 animate-pulse rounded-full bg-[#E8DFCD] dark:bg-[#3A312A]" />
    );
  }

  const handleStateChange = async (nextCode: MalaysiaStateCode) => {
    const ok = await setStateCode(nextCode);
    if (ok && onChangedToast) {
      const target = allStates.find((s) => s.id === nextCode);
      const grp = resolveSchoolGroup(nextCode, settings.academicYear);
      const grpText = grp === 'UNVERIFIED' ? 'Status UNVERIFIED' : `Kumpulan ${grp}`;
      onChangedToast(
        `Kalendar dilaraskan ke ${target?.name ?? nextCode} (${grpText}). Acara peribadi dikekalkan.`
      );
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1.5 bg-[#E8DFCD]/70 dark:bg-[#3A312A]/90 px-3 py-1.5 rounded-full border border-[#E8DFCD]/80 dark:border-[#493D32]">
        <MapPin className="w-3.5 h-3.5 text-[#B65148] shrink-0" />
        <select
          aria-label="Pilih Negeri Malaysia"
          value={settings.stateCode ?? ''}
          onChange={(e) => {
            if (e.target.value) {
              handleStateChange(e.target.value as MalaysiaStateCode);
            }
          }}
          className="bg-transparent text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer pr-1"
        >
          {!settings.stateCode && (
            <option value="" disabled className="dark:bg-[#302B25]">
              Pilih Negeri...
            </option>
          )}
          {allStates.map((s) => (
            <option key={s.id} value={s.id} className="dark:bg-[#302B25]">
              {s.name}
            </option>
          ))}
        </select>

        {activeState && (
          <span
            title={formatWeekendLabel(weekendDays)}
            className={`hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
              schoolGroup === 'UNVERIFIED'
                ? 'bg-[#F3E4D5] text-[#8A522B] dark:bg-amber-900/50 dark:text-[#DF9B80]'
                : schoolGroup === 'A'
                ? 'bg-[#F0E1D4] text-[#9F5D34] dark:bg-purple-900/50 dark:text-[#DF9B80]'
                : 'bg-[#E8DFCD] text-[#B65148] dark:bg-blue-900/50 dark:text-[#DF9B80]'
            }`}
          >
            {schoolGroup === 'UNVERIFIED' ? 'UNVERIFIED' : `Kump. ${schoolGroup}`}
          </span>
        )}
      </div>

      {!compact && (
        <div className="flex items-center gap-1.5 bg-[#E8DFCD]/70 dark:bg-[#3A312A]/90 px-3 py-1.5 rounded-full border border-[#E8DFCD]/80 dark:border-[#493D32]">
          <Building2 className="w-3.5 h-3.5 text-[#81776B] shrink-0" />
          <select
            aria-label="Jenis Institusi"
            value={settings.institutionType}
            onChange={(e) => setInstitutionType(e.target.value as InstitutionType)}
            className="bg-transparent text-xs font-semibold focus:outline-none cursor-pointer"
          >
            <option value="KPM_SCHOOL" className="dark:bg-[#302B25]">
              Sekolah KPM (Takwim KPM)
            </option>
            <option value="NON_KPM_INSTITUTION" className="dark:bg-[#302B25]">
              Institusi Bukan-KPM (IPTA/Swasta)
            </option>
            <option value="GENERAL_PUBLIC" className="dark:bg-[#302B25]">
              Umum / Pekerja Sahaja
            </option>
          </select>
        </div>
      )}
    </div>
  );
};

export const FirstTimeStateModal: React.FC = () => {
  const {
    isReady,
    isStateConfirmed,
    dbError,
    settings,
    allStates,
    confirmInitialSelection,
    reloadFromPhase1DB,
  } = useMalaysiaState();

  const [pickedState, setPickedState] = useState<MalaysiaStateCode | ''>('');
  const [pickedInstitution, setPickedInstitution] = useState<InstitutionType>('KPM_SCHOOL');
  const [saving, setSaving] = useState(false);

  if (!isReady || isStateConfirmed) return null;

  const previewGroup = pickedState
    ? resolveSchoolGroup(pickedState, settings.academicYear)
    : null;

  const handleConfirm = async () => {
    if (!pickedState) return;
    setSaving(true);
    await confirmInitialSelection(pickedState, pickedInstitution);
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-[#FFFCF6] dark:bg-[#302B25] rounded-3xl w-full max-w-lg p-6 space-y-5 shadow-2xl border border-[#E8DFCD] dark:border-[#493D32]">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#B65148] to-[#7C3AED] text-white flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Pilih Negeri Utama Anda</h2>
            <p className="text-xs text-[#81776B] dark:text-[#B8AA98] mt-0.5">
              Academic &amp; Life Calendar menyesuaikan cuti umum, cuti negeri, dan takwim KPM mengikut negeri pilihan anda. Anda boleh menukarnya pada bila-bila masa tanpa menjejaskan data peribadi.
            </p>
          </div>
        </div>

        {dbError && (
          <div className="p-3.5 rounded-2xl bg-[#F7ECE0] dark:bg-[#3D3025] border border-amber-200 dark:border-amber-800 text-xs text-[#8A522B] dark:text-amber-200 space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Status Pangkalan Data: {dbError.code}</span>
            </div>
            <p>{dbError.message}</p>
            <button
              type="button"
              onClick={() => reloadFromPhase1DB()}
              className="px-3 py-1.5 rounded-xl bg-[#CB8654] text-white font-semibold"
            >
              Semak Semula Pangkalan Data
            </button>
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-[#6B6156] dark:text-[#D5C9B8] mb-1.5">
              13 Negeri &amp; 3 Wilayah Persekutuan Malaysia
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
              {allStates.map((st) => {
                const selected = pickedState === st.id;
                const grp = resolveSchoolGroup(st.id, settings.academicYear);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setPickedState(st.id)}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      selected
                        ? 'bg-[#B65148] text-white border-[#B65148] shadow-sm'
                        : 'bg-[#F5F1E8] dark:bg-[#3A312A]/80 border-[#E8DFCD] dark:border-[#493D32] hover:border-[#B65148]'
                    }`}
                  >
                    <p className="text-xs font-bold truncate">{st.shortName}</p>
                    <p
                      className={`text-[10px] mt-0.5 ${
                        selected ? 'text-blue-100' : 'text-[#81776B] dark:text-[#B8AA98]'
                      }`}
                    >
                      {grp === 'UNVERIFIED' ? 'UNVERIFIED' : `Kumpulan ${grp}`}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#6B6156] dark:text-[#D5C9B8] mb-1.5">
              Jenis Institusi / Kegunaan
            </label>
            <select
              value={pickedInstitution}
              onChange={(e) => setPickedInstitution(e.target.value as InstitutionType)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#E8DFCD]/70 dark:bg-[#3A312A] text-xs font-semibold border border-[#E8DFCD] dark:border-[#493D32]"
            >
              <option value="KPM_SCHOOL">Sekolah KPM (Aktifkan Takwim KPM Kumpulan A/B)</option>
              <option value="NON_KPM_INSTITUTION">Institusi Bukan-KPM (IPTA/Swasta — Tiada paksaan Takwim KPM)</option>
              <option value="GENERAL_PUBLIC">Umum / Pekerja Sahaja</option>
            </select>
          </div>
        </div>

        {pickedState && (
          <div className="p-3 rounded-2xl bg-[#E8DFCD]/65 dark:bg-[#3A312A]/85 border border-blue-100 dark:border-[#493D32]/50 flex items-center gap-2 text-xs text-blue-800 dark:text-blue-200">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              Pengelasan {settings.academicYear}:{' '}
              <strong>
                {previewGroup === 'UNVERIFIED'
                  ? 'Belum Disahkan (UNVERIFIED)'
                  : `Kumpulan ${previewGroup}`}
              </strong>
            </span>
          </div>
        )}

        <button
          type="button"
          disabled={!pickedState || saving || Boolean(dbError)}
          onClick={handleConfirm}
          className="w-full py-3 rounded-2xl bg-[#B65148] disabled:opacity-40 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-[#A1453D] transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          {saving ? 'Menyimpan...' : 'Sahkan Negeri & Teruskan'}
        </button>
      </div>
    </div>
  );
};