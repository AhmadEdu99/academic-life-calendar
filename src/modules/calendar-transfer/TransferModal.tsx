import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Download,
  Upload,
  Calendar,
  FileJson,
  X,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Copy,
  ExternalLink,
  Share2,
} from 'lucide-react';
import { useMalaysiaState } from '../malaysia-state/StateContext';
import {
  readFullBackupPayload,
  restoreFullBackupPayload,
  createDownloadBlobUrl,
  triggerBlobDownload,
} from './backupRestore';
import {
  buildIcsCalendarContent,
  extractPersonalItemsFromAppState,
} from './icsGenerator';
import type { IcsExportOptions } from './types';

const OPEN_TRANSFER_EVENT = 'alc:open-transfer-modal';

export function openTransferModal(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_TRANSFER_EVENT));
  }
}

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast?: (message: string) => void;
}

interface GeneratedFileInfo {
  url: string;
  fileName: string;
  rawText: string;
  mimeType: string;
}

export const TransferModal: React.FC<TransferModalProps> = ({
  isOpen,
  onClose,
  onToast,
}) => {
  const { settings, activeState, reloadFromPhase1DB } = useMalaysiaState();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeStateCode = settings.stateCode ?? 'PRK';
  const [icsOpts, setIcsOpts] = useState<IcsExportOptions>({
    year: 2027,
    stateCode: activeStateCode,
    includePublicAndStateHolidays: true,
    includeKpmAdditionalHolidays: settings.institutionType === 'KPM_SCHOOL',
    includeKpmSchoolBreaks: settings.institutionType === 'KPM_SCHOOL',
    includePaydays: false,
    includePersonalEvents: true,
  });

  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [readyFile, setReadyFile] = useState<GeneratedFileInfo | null>(null);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const supportsWebShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    const isKpm = settings.institutionType === 'KPM_SCHOOL';
    setIcsOpts((prev) => ({
      ...prev,
      stateCode: activeStateCode,
      includeKpmAdditionalHolidays: isKpm,
      includeKpmSchoolBreaks: isKpm,
    }));
  }, [isOpen, activeStateCode, settings.institutionType]);

  useEffect(() => {
    return () => {
      if (readyFile?.url) {
        URL.revokeObjectURL(readyFile.url);
      }
    };
  }, [readyFile]);

  if (!isOpen || typeof document === 'undefined') return null;

  const replaceGeneratedFile = (content: string, fileName: string, mimeType: string) => {
    if (readyFile?.url) {
      URL.revokeObjectURL(readyFile.url);
    }
    const url = createDownloadBlobUrl(content, mimeType);
    setReadyFile({ url, fileName, rawText: content, mimeType });
    setCopied(false);
    triggerBlobDownload(url, fileName);
  };

  const handleCopyContent = async () => {
    if (!readyFile) return;
    try {
      await navigator.clipboard.writeText(readyFile.rawText);
      setCopied(true);
      onToast?.('Kandungan fail disalin ke papan keratan.');
    } catch {
      setStatusBanner({
        type: 'err',
        text: 'Pelayar menyekat salinan automatik. Gunakan butang Simpan Fail atau Kongsi.',
      });
    }
  };

  const handleShareFile = async () => {
    if (!readyFile || !supportsWebShare) return;
    try {
      const file = new File([readyFile.rawText], readyFile.fileName, {
        type: readyFile.mimeType,
      });
      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: readyFile.fileName,
        });
      } else {
        await navigator.share({
          title: readyFile.fileName,
          text: readyFile.rawText,
        });
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setStatusBanner({
        type: 'err',
        text: 'Gagal membuka menu kongsi. Sila klik butang Simpan Fail di sebelah.',
      });
    }
  };

  const handleDownloadBackupJson = async () => {
    setBusy(true);
    setStatusBanner(null);
    try {
      const payload = await readFullBackupPayload();
      const dateTag = new Date().toISOString().slice(0, 10);
      const fileName = 'alc-malaysia-backup-' + activeStateCode.toLowerCase() + '-' + dateTag + '.json';
      const jsonText = JSON.stringify(payload, null, 2);

      replaceGeneratedFile(jsonText, fileName, 'application/json;charset=utf-8');
      setStatusBanner({
        type: 'ok',
        text: 'Fail sandaran ' + fileName + ' sedia! Di Mac/iPhone, klik butang Simpan Fail atau Kongsi di bawah jika tidak turun secara automatik.',
      });
      onToast?.('Fail sandaran JSON sedia dimuat turun.');
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menjana fail sandaran.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleRestoreFileSelected = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setBusy(true);
    setStatusBanner(null);
    setReadyFile(null);
    try {
      const text = await file.text();
      const res = await restoreFullBackupPayload(text);
      if (!res.ok) {
        setStatusBanner({ type: 'err', text: res.message });
        setBusy(false);
        return;
      }

      await reloadFromPhase1DB();
      setStatusBanner({ type: 'ok', text: res.message });
      onToast?.('Data dipulihkan! Memuat semula aplikasi...');
      setTimeout(() => {
        window.location.reload();
      }, 1100);
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal membaca fail yang dipilih.',
      });
      setBusy(false);
    }
  };

  const handleDownloadIcs = async () => {
    setBusy(true);
    setStatusBanner(null);
    try {
      const payload = await readFullBackupPayload();
      const personalItems = extractPersonalItemsFromAppState(payload.appState);
      const { content, eventCount } = buildIcsCalendarContent(
        { ...icsOpts, stateCode: activeStateCode },
        personalItems
      );

      if (eventCount === 0) {
        setStatusBanner({
          type: 'err',
          text: 'Tiada acara dipilih untuk dieksport. Tandakan sekurang-kurangnya satu kategori.',
        });
        setBusy(false);
        return;
      }

      const fileName = 'takwim-' + activeStateCode.toLowerCase() + '-' + icsOpts.year + '.ics';
      replaceGeneratedFile(content, fileName, 'text/calendar;charset=utf-8');
      setStatusBanner({
        type: 'ok',
        text: eventCount + ' acara dijana ke ' + fileName + '. Klik Simpan Fail atau Kongsi di bawah untuk import ke Apple / Google Calendar.',
      });
      onToast?.(eventCount + ' acara berjaya dieksport (.ics).');
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menjana fail kalendar .ics.',
      });
    } finally {
      setBusy(false);
    }
  };

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
    >
      <div className="bg-white dark:bg-[#1E2026] text-[#1D1D1F] dark:text-[#F4F5F7] rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl border border-[#E5E7EB] dark:border-[#2E323C]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Sandaran Data &amp; Eksport Kalendar</h2>
            <p className="text-xs text-[#6E727A] dark:text-[#9BA1AE] mt-0.5">
              Pindahkan data antara Mac dan iPhone atau eksport ke Apple / Google Calendar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-2 rounded-full hover:bg-[#F2F3F6] dark:hover:bg-[#2E323C] transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {statusBanner && (
          <div
            className={
              'p-3.5 rounded-2xl border text-xs space-y-2.5 ' +
              (statusBanner.type === 'ok'
                ? 'bg-[#EEF2E7] dark:bg-[#2E3426] border-[#C7D1B7] dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-[#F9EAE8] dark:bg-[#3F2623] border-[#DF9B80] dark:border-[#6B3832] text-rose-800 dark:text-[#DF9B80]')
            }
          >
            <div className="flex items-start gap-2">
              {statusBanner.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{statusBanner.text}</span>
            </div>

            {statusBanner.type === 'ok' && readyFile && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={readyFile.url}
                  download={readyFile.fileName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#7E8E64] hover:bg-emerald-700 text-white font-bold transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Simpan Fail ({readyFile.fileName})
                </a>
                {supportsWebShare && (
                  <button
                    type="button"
                    onClick={handleShareFile}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#B65148] hover:bg-[#A1453D] text-white font-bold transition cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Kongsi / Simpan (iPhone)
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopyContent}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#1E2026] border border-emerald-300 dark:border-emerald-700 font-semibold hover:opacity-90 transition cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? 'Disalin!' : 'Salin Teks'}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#272A32]/85 border border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
          <div className="flex items-center gap-2">
            <FileJson className="w-4 h-4 text-[#B65148]" />
            <h3 className="text-sm font-bold">1. Sandaran &amp; Pindah Peranti (.JSON)</h3>
          </div>
          <p className="text-xs text-[#6E727A] dark:text-[#9BA1AE]">
            Simpan salinan penuh acara peribadi, percutian, bajet dan tetapan negeri anda ke satu fail JSON untuk dipulihkan pada peranti lain.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={handleDownloadBackupJson}
              className="py-2.5 px-3 rounded-xl bg-[#B65148] hover:bg-[#A1453D] disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Muat Turun Sandaran
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => fileInputRef.current?.click()}
              className="py-2.5 px-3 rounded-xl bg-white dark:bg-[#1E2026] border border-[#D1D5DB] dark:border-slate-600 hover:border-[#B65148] disabled:opacity-50 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Pulihkan dari Fail JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleRestoreFileSelected}
              className="hidden"
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F4F5F7] dark:bg-[#272A32]/85 border border-[#E5E7EB] dark:border-[#2E323C] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#CB8654]" />
              <h3 className="text-sm font-bold">2. Eksport ke Google / Apple Calendar (.ICS)</h3>
            </div>
            <select
              aria-label="Tahun Eksport"
              value={icsOpts.year}
              onChange={(e) =>
                setIcsOpts((prev) => ({ ...prev, year: Number(e.target.value) }))
              }
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#1E2026] border border-[#D1D5DB] dark:border-slate-600 text-xs font-bold"
            >
              <option value={2027}>Tahun 2027</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-[#4B5563] dark:text-[#D1D5DB]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7E8E64] shrink-0" />
            <span>
              Negeri aktif: <strong>{activeState?.name ?? 'Perak'}</strong>
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includePublicAndStateHolidays}
                onChange={(e) =>
                  setIcsOpts((p) => ({
                    ...p,
                    includePublicAndStateHolidays: e.target.checked,
                  }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Cuti Umum Persekutuan &amp; Cuti Negeri</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includeKpmAdditionalHolidays}
                onChange={(e) =>
                  setIcsOpts((p) => ({
                    ...p,
                    includeKpmAdditionalHolidays: e.target.checked,
                  }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Cuti Tambahan Perayaan KPM (2027)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includeKpmSchoolBreaks}
                onChange={(e) =>
                  setIcsOpts((p) => ({
                    ...p,
                    includeKpmSchoolBreaks: e.target.checked,
                  }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Cuti Penggal Persekolahan KPM (2027)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includePaydays}
                onChange={(e) =>
                  setIcsOpts((p) => ({ ...p, includePaydays: e.target.checked }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Tarikh Gaji Penjawat Awam SPANM (2027)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={icsOpts.includePersonalEvents}
                onChange={(e) =>
                  setIcsOpts((p) => ({
                    ...p,
                    includePersonalEvents: e.target.checked,
                  }))
                }
                className="rounded accent-[#B65148]"
              />
              <span>Acara &amp; Percutian Peribadi Saya</span>
            </label>
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={handleDownloadIcs}
            className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#B65148] to-[#7C3AED] hover:opacity-95 disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Muat Turun Fail Kalendar (.ICS)
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export const TransferModalHost: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener(OPEN_TRANSFER_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_TRANSFER_EVENT, handleOpen);
  }, []);

  return <TransferModal isOpen={isOpen} onClose={() => setIsOpen(false)} />;
};
