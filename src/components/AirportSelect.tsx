import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import {
  AIRPORTS,
  AirportEntry,
  extractAirportCode,
  findAirportByCode,
  formatAirportLabel,
} from '../config/airports';

interface AirportSelectProps {
  value: string;
  onChange: (code: string) => void;
  placeholder?: string;
  className?: string;
}

/**
 * Dropdown carian lapangan terbang (309 lapangan terbang Asia & ASEAN).
 * Memaparkan Singkatan (IATA) + Nama Penuh dalam borang, tetapi menyimpan & mengembalikan
 * kod singkatan 3-huruf (cth: KUL, BKI) sahaja supaya kad tiket luar kekal singkatan sahaja.
 */
export const AirportSelect: React.FC<AirportSelectProps> = ({
  value,
  onChange,
  placeholder = 'Cari kod atau nama lapangan terbang (cth: KUL, Kota Kinabalu)...',
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentCode = extractAirportCode(value);
  const selectedAirport = useMemo(() => findAirportByCode(currentCode), [currentCode]);
  const displayValue = open
    ? searchText
    : selectedAirport
      ? formatAirportLabel(selectedAirport.code)
      : currentCode;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearchText('');
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filtered = useMemo<readonly AirportEntry[]>(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return AIRPORTS;
    return AIRPORTS.filter((a) => {
      return (
        a.code.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      const aExact = a.code.toLowerCase() === q ? 0 : a.code.toLowerCase().startsWith(q) ? 1 : 2;
      const bExact = b.code.toLowerCase() === q ? 0 : b.code.toLowerCase().startsWith(q) ? 1 : 2;
      return aExact - bExact;
    });
  }, [searchText]);

  const handleSelect = (airport: AirportEntry) => {
    onChange(airport.code);
    setSearchText('');
    setOpen(false);
  };

  const customCodeCandidate = extractAirportCode(searchText);

  return (
    <div ref={containerRef} className="relative">
      <div className="relative flex items-center">
        <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-3 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={displayValue}
          placeholder={placeholder}
          onFocus={() => {
            setOpen(true);
            setSearchText('');
          }}
          onChange={(e) => {
            const v = e.target.value;
            setSearchText(v);
            setOpen(true);
            if (!v.trim()) {
              onChange('');
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
              setSearchText('');
              inputRef.current?.blur();
            } else if (e.key === 'Enter' && open) {
              e.preventDefault();
              if (filtered.length > 0) {
                handleSelect(filtered[0]);
              } else if (customCodeCandidate) {
                onChange(customCodeCandidate);
                setSearchText('');
                setOpen(false);
              }
            }
          }}
          className={`w-full pl-8 pr-12 py-2 rounded-xl bg-[#F2F3F6] dark:bg-[#272A32] border border-black/[0.06] dark:border-white/[0.08] text-xs font-medium text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:outline-none focus:border-[#1D1D1F]/30 dark:focus:border-white/30 transition-colors ${className}`}
        />

        <div className="absolute right-2 flex items-center gap-0.5">
          {(currentCode || searchText) && (
            <button
              type="button"
              tabIndex={-1}
              aria-label="Kosongkan lapangan terbang"
              onMouseDown={(e) => {
                e.preventDefault();
                onChange('');
                setSearchText('');
                setOpen(true);
                inputRef.current?.focus();
              }}
              className="p-0.5 text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            tabIndex={-1}
            aria-label="Buka senarai lapangan terbang"
            onMouseDown={(e) => {
              e.preventDefault();
              if (open) {
                setOpen(false);
                setSearchText('');
              } else {
                setOpen(true);
                setSearchText('');
                inputRef.current?.focus();
              }
            }}
            className="p-0.5 text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute z-40 mt-1.5 w-full max-h-60 overflow-y-auto rounded-2xl bg-white dark:bg-[#1E2026] border border-[#E5E7EB] dark:border-[#2E323C] shadow-xl py-1">
          {filtered.length > 0 ? (
            filtered.slice(0, 80).map((airport) => {
              const isSelected = airport.code === currentCode;
              return (
                <button
                  key={airport.code}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(airport);
                  }}
                  className={`w-full px-3 py-2 text-left transition-colors cursor-pointer flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-[#F2F3F6] dark:bg-[#2A2E38]'
                      : 'hover:bg-[#F5F6F8] dark:hover:bg-[#272A32]'
                  }`}
                >
                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 mt-0.5 rounded-md bg-black/[0.06] dark:bg-white/[0.1] font-mono text-[11px] font-bold text-[#1D1D1F] dark:text-white shrink-0">
                    {airport.code}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                      {airport.name}
                    </span>
                    <span className="block text-[10.5px] text-[#86868B] truncate">
                      {airport.city ? `${airport.city} · ` : ''}
                      {airport.country}
                    </span>
                  </span>
                </button>
              );
            })
          ) : (
            <div className="px-3 py-2.5 space-y-1.5">
              <p className="text-[11px] text-[#86868B]">
                Tiada dalam senarai 309 lapangan terbang Asia &amp; ASEAN.
              </p>
              {customCodeCandidate && (
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onChange(customCodeCandidate);
                    setSearchText('');
                    setOpen(false);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[#F2F3F6] dark:bg-[#272A32] text-left text-xs font-semibold text-[#1D1D1F] dark:text-white cursor-pointer"
                >
                  Guna kod manual: <span className="font-mono">{customCodeCandidate}</span>
                </button>
              )}
            </div>
          )}
          {filtered.length > 80 && (
            <div className="px-3 py-1.5 text-[10px] text-center text-[#86868B] border-t border-black/[0.05] dark:border-white/[0.06]">
              Memaparkan 80 daripada {filtered.length} hasil — taip kod, bandar atau negara untuk tapis
            </div>
          )}
        </div>
      )}
    </div>
  );
};
