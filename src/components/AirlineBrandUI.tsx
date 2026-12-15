import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { AIRLINE_BRANDS, getAirlineUiTokens } from '../config/airlineBrands';

interface AirlineTicketIdentityProps {
  airline?: string | null;
}

export const AirlineTicketIdentity: React.FC<AirlineTicketIdentityProps> = ({ airline }) => {
  const ui = getAirlineUiTokens(airline);

  return (
    <span data-airline-identity="true" className="inline-flex items-center gap-2 min-w-0">
      <span
        aria-hidden="true"
        style={{
          backgroundColor: ui.logoBg,
          color: ui.logoText,
          boxShadow: `inset 0 0 0 1.5px ${ui.logoRing}`,
        }}
        className="relative inline-flex items-center justify-center w-7 h-7 rounded-xl text-[10px] font-extrabold tracking-[0.02em] shrink-0 select-none"
      >
        {ui.brand.code}
        <span
          style={{ backgroundColor: ui.accent }}
          className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border border-white dark:border-[#1A1D24]"
        />
      </span>

      <span
        style={{
          backgroundColor: ui.badgeBg,
          color: ui.badgeText,
          borderColor: ui.badgeBorder,
        }}
        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-bold tracking-[-0.01em] leading-snug truncate max-w-[180px]"
      >
        <span
          aria-hidden="true"
          style={{ backgroundColor: ui.accent }}
          className="w-1.5 h-1.5 rounded-full shrink-0"
        />
        <span className="truncate">{airline?.trim() || ui.brand.name}</span>
      </span>
    </span>
  );
};

interface AirlineBrandSelectProps {
  value: string;
  onChange: (e: { target: { value: string } }) => void;
  className?: string;
  required?: boolean;
  placeholder?: string;
}

/**
 * Carian & pilihan syarikat penerbangan yang bersih tanpa paparan tema warna airlines.
 */
export const AirlineBrandSelect: React.FC<AirlineBrandSelectProps> = ({
  value,
  onChange,
  className = '',
  required,
  placeholder = 'Cari atau pilih syarikat penerbangan...',
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value || '');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return AIRLINE_BRANDS;
    return AIRLINE_BRANDS.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        (a.aliases ?? []).some((al) => al.toLowerCase().includes(q))
    );
  }, [query]);

  const emitChange = (nextVal: string) => {
    onChange({ target: { value: nextVal } });
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative flex items-center">
        <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-3 pointer-events-none" />
        <input
          type="text"
          value={query}
          required={required}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            const v = e.target.value;
            setQuery(v);
            emitChange(v);
            setOpen(true);
          }}
          className={`w-full pl-8 pr-8 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] border border-black/[0.06] dark:border-white/[0.08] text-xs font-medium text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none focus:border-[#1D1D1F]/30 dark:focus:border-white/30 transition-colors ${className}`}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label="Buka senarai syarikat penerbangan"
          onClick={() => setOpen((prev) => !prev)}
          className="absolute right-2.5 text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
        >
          <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="absolute z-30 mt-1.5 w-full max-h-52 overflow-y-auto rounded-2xl bg-white dark:bg-[#1E2026] border border-[#E5E7EB] dark:border-[#2E323C] shadow-xl py-1">
          {filtered.length > 0 ? (
            filtered.map((airline) => {
              const selected = airline.name.toLowerCase() === (value || '').trim().toLowerCase();
              return (
                <button
                  key={airline.id}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setQuery(airline.name);
                    emitChange(airline.name);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#F2F3F6] dark:bg-[#2A2E38] font-bold text-[#1D1D1F] dark:text-white'
                      : 'text-[#374151] dark:text-[#D1D5DB] hover:bg-[#F5F6F8] dark:hover:bg-[#272A32]'
                  }`}
                >
                  <span className="truncate">{airline.name}</span>
                  <span className="text-[10px] font-mono text-[#86868B] ml-2 shrink-0">
                    {airline.code}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="px-3 py-2.5 text-[11px] text-[#86868B]">
              Guna nama &ldquo;{query.trim()}&rdquo;
            </div>
          )}
        </div>
      )}
    </div>
  );
};
