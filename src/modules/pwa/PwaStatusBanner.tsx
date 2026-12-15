import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { WifiOff, Wifi } from 'lucide-react';

export const PwaStatusBanner: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [showRestored, setShowRestored] = useState(false);

  useEffect(() => {
    let timer: number | undefined;

    const handleOffline = () => {
      setIsOnline(false);
      setShowRestored(false);
    };

    const handleOnline = () => {
      setIsOnline(true);
      setShowRestored(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setShowRestored(false), 3200);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      window.clearTimeout(timer);
    };
  }, []);

  if (typeof document === 'undefined' || (isOnline && !showRestored)) {
    return null;
  }

  return createPortal(
    <div className="fixed bottom-20 sm:bottom-5 left-1/2 -translate-x-1/2 z-[9990] pointer-events-none px-4 w-full max-w-sm">
      <div
        className={
          'px-3.5 py-2 rounded-full shadow-lg border text-xs font-semibold flex items-center justify-center gap-2 backdrop-blur-md ' +
          (!isOnline
            ? 'bg-slate-900/90 text-white border-slate-700'
            : 'bg-emerald-600/95 text-white border-emerald-500')
        }
      >
        {!isOnline ? (
          <>
            <WifiOff className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Mod Luar Talian Aktif • Data &amp; takwim tersedia</span>
          </>
        ) : (
          <>
            <Wifi className="w-3.5 h-3.5 shrink-0" />
            <span>Sambungan internet dipulihkan</span>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};
