import React from 'react';
import { ChevronDown } from 'lucide-react';
import { AIRLINE_BRANDS, getAirlineUiTokens } from '../config/airlineBrands';

interface AirlineTicketIdentityProps {
  airline?: string | null;
}

export const AirlineTicketIdentity: React.FC<AirlineTicketIdentityProps> = ({ airline }) => {
  const ui = getAirlineUiTokens(airline);

  return (
    <span data-airline-identity="true" className="inline-flex items-center gap-2 min-w-0">
      {/* Bekas Logo Jenama */}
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

      {/* Lencana Nama Syarikat Penerbangan */}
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
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
  required?: boolean;
}

export const AirlineBrandSelect: React.FC<AirlineBrandSelectProps> = ({
  value,
  onChange,
  className = '',
  required,
}) => {
  const ui = getAirlineUiTokens(value);
  const isKnown = AIRLINE_BRANDS.some(
    (b) => b.name.toLowerCase() === (value || '').trim().toLowerCase()
  );

  return (
    <div className="space-y-1.5">
      <div className="relative flex items-center">
        {/* Pratonton Bekas Logo Warna Jenama */}
        <span
          aria-hidden="true"
          style={{
            backgroundColor: ui.logoBg,
            color: ui.logoText,
            boxShadow: `inset 0 0 0 1.5px ${ui.logoRing}`,
          }}
          className="pointer-events-none absolute left-2.5 z-10 inline-flex items-center justify-center w-6 h-6 rounded-lg text-[9.5px] font-extrabold tracking-[0.02em]"
        >
          {ui.brand.code}
        </span>

        <select
          value={value}
          onChange={onChange}
          required={required}
          style={{ borderColor: value ? ui.cardBorder : undefined }}
          className={`w-full appearance-none pl-11 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#232731] border border-black/[0.1] dark:border-white/[0.12] text-[13px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] focus:outline-none cursor-pointer transition-colors ${className}`}
        >
          <option value="" disabled>
            Pilih Syarikat Penerbangan (40 pilihan)
          </option>
          {!isKnown && value?.trim() && (
            <option value={value}>{value}</option>
          )}
          {AIRLINE_BRANDS.map((airline) => (
            <option key={airline.id} value={airline.name} className="bg-white dark:bg-[#1E2026]">
              {airline.name} ({airline.code})
            </option>
          ))}
        </select>

        <ChevronDown className="w-4 h-4 text-[#86868B] absolute right-3 pointer-events-none" />
      </div>

      {/* Bar Mikro Identiti Warna Jenama */}
      {value?.trim() && (
        <div className="flex items-center justify-between px-1">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-[#6E6E73] dark:text-[#9CA3AF]">
            <span
              className="w-2.5 h-2.5 rounded-full border border-black/10 dark:border-white/15"
              style={{ backgroundColor: ui.primary }}
            />
            <span
              className="w-2.5 h-2.5 rounded-full border border-black/10 dark:border-white/15"
              style={{ backgroundColor: ui.accent }}
            />
            <span>Tema {ui.brand.name}</span>
          </span>
          <span className="h-1 w-14 rounded-full overflow-hidden" style={{ background: ui.accentBar }} />
        </div>
      )}
    </div>
  );
};
