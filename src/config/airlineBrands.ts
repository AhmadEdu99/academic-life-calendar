import type { CSSProperties } from 'react';

export interface AirlineBrand {
  id: number;
  name: string;
  code: string;
  primary: string;
  accent: string;
  aliases?: string[];
}

export interface AirlineUiTokens {
  brand: AirlineBrand;
  primary: string;
  accent: string;
  onPrimary: string;
  onAccent: string;
  accentBar: string;
  cardBorder: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  logoBg: string;
  logoText: string;
  logoRing: string;
  softBg: string;
  softText: string;
  softBorder: string;
  inkLight: string;
  inkDark: string;
  cardStyle: CSSProperties;
  headerGradient: string;
  headerText: '#FFFFFF' | '#1D1D1B';
  headerPillBg: string;
  headerDivider: string;
  headerTextShadow?: string;
}

/**
 * Centralized Airline Brand Color Mapping (40 Airlines)
 * Semua warna jenama dan janaan token UI penerbangan diuruskan di sini sahaja.
 */
export const AIRLINE_BRANDS: readonly AirlineBrand[] = [
  { id: 1, name: 'AirAsia', code: 'AK', primary: '#FF0000', accent: '#FFFFFF', aliases: ['air asia'] },
  { id: 2, name: 'Malaysia Airlines', code: 'MH', primary: '#003A70', accent: '#E31837', aliases: ['mas', 'malaysia airlines berhad'] },
  { id: 3, name: 'Batik Air', code: 'OD', primary: '#C42454', accent: '#F5D104', aliases: ['batik air malaysia', 'malindo'] },
  { id: 4, name: 'Firefly', code: 'FY', primary: '#FDBB30', accent: '#76B82A', aliases: ['fireflyz'] },
  { id: 5, name: 'AirBorneo', code: 'AB', primary: '#9C2B1C', accent: '#DCAC5C', aliases: ['air borneo', 'maswings'] },
  { id: 6, name: 'Singapore Airlines', code: 'SQ', primary: '#00205B', accent: '#FDB913', aliases: ['sia'] },
  { id: 7, name: 'Scoot', code: 'TR', primary: '#FFE900', accent: '#1D1D1B', aliases: ['flyscoot'] },
  { id: 8, name: 'AirAsia X', code: 'D7', primary: '#FF0000', accent: '#FFFFFF', aliases: ['air asia x'] },
  { id: 9, name: 'Cathay Pacific', code: 'CX', primary: '#006564', accent: '#FFFFFF', aliases: ['cathay'] },
  { id: 10, name: 'Emirates', code: 'EK', primary: '#E7002A', accent: '#009848' },
  { id: 11, name: 'Qatar Airways', code: 'QR', primary: '#5C0632', accent: '#AA8A5B', aliases: ['qatar'] },
  { id: 12, name: 'Royal Brunei', code: 'BI', primary: '#EDE8E0', accent: '#FFE600', aliases: ['royal brunei airlines', 'rba'] },
  { id: 13, name: 'Thai Airways', code: 'TG', primary: '#4B286D', accent: '#B89B5E', aliases: ['thai'] },
  { id: 14, name: 'Thai AirAsia', code: 'FD', primary: '#FF0000', accent: '#FFFFFF' },
  { id: 15, name: 'VietJet Air', code: 'VJ', primary: '#DA251D', accent: '#FFC600', aliases: ['vietjet'] },
  { id: 16, name: 'Vietnam Airlines', code: 'VN', primary: '#0066A6', accent: '#D8B15A' },
  { id: 17, name: 'Garuda Indonesia', code: 'GA', primary: '#0085A1', accent: '#00A59B', aliases: ['garuda'] },
  { id: 18, name: 'TransNusa', code: '8B', primary: '#2A2F73', accent: '#FED59D', aliases: ['trans nusa'] },
  { id: 19, name: 'Lion Air', code: 'JT', primary: '#ED3237', accent: '#F0AD4E' },
  { id: 20, name: 'Citilink', code: 'QG', primary: '#0C843C', accent: '#CBD344' },
  { id: 21, name: 'Philippine Airlines', code: 'PR', primary: '#001F60', accent: '#EE2A29', aliases: ['pal'] },
  { id: 22, name: 'Cebu Pacific', code: '5J', primary: '#FDB913', accent: '#005AA7' },
  { id: 23, name: 'China Southern', code: 'CZ', primary: '#008BCB', accent: '#003B70', aliases: ['china southern airlines'] },
  { id: 24, name: 'China Eastern', code: 'MU', primary: '#E50000', accent: '#00227F', aliases: ['china eastern airlines'] },
  { id: 25, name: 'Air China', code: 'CA', primary: '#B5121B', accent: '#D5A443' },
  { id: 26, name: 'Xiamen Airlines', code: 'MF', primary: '#133D6A', accent: '#EB6622', aliases: ['xiamenair'] },
  { id: 27, name: 'Hainan Airlines', code: 'HU', primary: '#C8102E', accent: '#D6B46A' },
  { id: 28, name: 'Spring Airlines', code: '9C', primary: '#00A651', accent: '#FFCC00' },
  { id: 29, name: 'Shenzhen Airlines', code: 'ZH', primary: '#D71920', accent: '#004B87' },
  { id: 30, name: 'Shanghai Airlines', code: 'FM', primary: '#D71920', accent: '#1C4587' },
  { id: 31, name: 'China Airlines', code: 'CI', primary: '#B21E2B', accent: '#4B2B5B' },
  { id: 32, name: 'EVA Air', code: 'BR', primary: '#007A5E', accent: '#F28C28', aliases: ['eva'] },
  { id: 33, name: 'STARLUX Airlines', code: 'JX', primary: '#343434', accent: '#B08D57', aliases: ['starlux'] },
  { id: 34, name: 'ANA', code: 'NH', primary: '#003E7E', accent: '#FFFFFF', aliases: ['all nippon airways'] },
  { id: 35, name: 'Japan Airlines (JAL)', code: 'JL', primary: '#C8102E', accent: '#000000', aliases: ['japan airlines', 'jal'] },
  { id: 36, name: 'Korean Air', code: 'KE', primary: '#003478', accent: '#C8102E' },
  { id: 37, name: 'Jeju Air', code: '7C', primary: '#F36F21', accent: '#293F6F' },
  { id: 38, name: 'Air India', code: 'AI', primary: '#8B1E4D', accent: '#D61F26' },
  { id: 39, name: 'Etihad Airways', code: 'EY', primary: '#B4975A', accent: '#5A4A42', aliases: ['etihad'] },
  { id: 40, name: 'Turkish Airlines', code: 'TK', primary: '#C70A0C', accent: '#FFFFFF', aliases: ['turkish'] },
] as const;

export const DEFAULT_AIRLINE_BRAND: AirlineBrand = {
  id: 0,
  name: 'Penerbangan',
  code: 'FL',
  primary: '#334155',
  accent: '#94A3B8',
};

function parseHex(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0');
  const num = parseInt(full.slice(0, 6), 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${clamp(r).toString(16).padStart(2, '0')}${clamp(g).toString(16).padStart(2, '0')}${clamp(b).toString(16).padStart(2, '0')}`.toUpperCase();
}

function mixHex(hex1: string, hex2: string, ratioHex2: number): string {
  const [r1, g1, b1] = parseHex(hex1);
  const [r2, g2, b2] = parseHex(hex2);
  return rgbToHex(
    r1 + (r2 - r1) * ratioHex2,
    g1 + (g2 - g1) * ratioHex2,
    b1 + (b2 - b1) * ratioHex2
  );
}

export function getRelativeLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function getContrastTextColor(bgHex: string): '#1D1D1B' | '#FFFFFF' {
  return getRelativeLuminance(bgHex) > 0.31 ? '#1D1D1B' : '#FFFFFF';
}

export function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = parseHex(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function deriveReadableInks(primary: string, accent: string): { inkLight: string; inkDark: string } {
  const accentLum = getRelativeLuminance(accent);

  let inkLight = primary;
  if (getContrastRatio(primary, '#FFFFFF') >= 4.5) {
    inkLight = primary;
  } else if (getContrastRatio(accent, '#FFFFFF') >= 4.5 && accentLum < 0.45) {
    inkLight = accent;
  } else {
    for (let step = 1; step <= 15; step += 1) {
      const candidate = mixHex(primary, '#111827', step * 0.06);
      if (getContrastRatio(candidate, '#FFFFFF') >= 4.8) {
        inkLight = candidate;
        break;
      }
    }
  }

  const darkSurface = '#1A1D24';
  let inkDark = primary;
  if (getContrastRatio(primary, darkSurface) >= 4.8) {
    inkDark = primary;
  } else if (getContrastRatio(accent, darkSurface) >= 4.8 && accentLum < 0.9) {
    inkDark = accent;
  } else {
    for (let step = 1; step <= 16; step += 1) {
      const candidate = mixHex(primary, '#FFFFFF', step * 0.055);
      if (getContrastRatio(candidate, darkSurface) >= 5.0) {
        inkDark = candidate;
        break;
      }
    }
  }

  return { inkLight, inkDark };
}

function normalizeQuery(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function getAirlineBrand(airlineNameOrCode?: string | null): AirlineBrand {
  if (!airlineNameOrCode || !airlineNameOrCode.trim()) {
    return DEFAULT_AIRLINE_BRAND;
  }

  const q = normalizeQuery(airlineNameOrCode);

  const exact = AIRLINE_BRANDS.find((b) => {
    if (normalizeQuery(b.name) === q) return true;
    if (b.code.toLowerCase() === q) return true;
    return b.aliases?.some((a) => normalizeQuery(a) === q) ?? false;
  });
  if (exact) return exact;

  const sortedByLength = [...AIRLINE_BRANDS].sort((a, b) => b.name.length - a.name.length);
  const partial = sortedByLength.find((b) => {
    const n = normalizeQuery(b.name);
    if (q.includes(n) || n.includes(q)) return true;
    return b.aliases?.some((a) => q.includes(normalizeQuery(a))) ?? false;
  });
  if (partial) return partial;

  const words = airlineNameOrCode.trim().split(/\s+/).filter(Boolean);
  const code =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : airlineNameOrCode.trim().slice(0, 2).toUpperCase();

  return {
    ...DEFAULT_AIRLINE_BRAND,
    name: airlineNameOrCode.trim(),
    code: code || 'FL',
  };
}

export function getAirlineUiTokens(airlineNameOrCode?: string | null): AirlineUiTokens {
  const brand = getAirlineBrand(airlineNameOrCode);
  const primaryLum = getRelativeLuminance(brand.primary);
  const accentLum = getRelativeLuminance(brand.accent);

  const onPrimary = getContrastTextColor(brand.primary);
  const onAccent = getContrastTextColor(brand.accent);
  const { inkLight, inkDark } = deriveReadableInks(brand.primary, brand.accent);

  const visibleAccent = accentLum > 0.85 ? hexToRgba(brand.primary, 0.35) : brand.accent;
  const surfaceBase = primaryLum > 0.72 ? inkLight : brand.primary;
  const surfaceBaseDark = primaryLum < 0.08 ? inkDark : brand.primary;

  const cardBorder = hexToRgba(surfaceBase, 0.24);
  const cardBorderDark = hexToRgba(surfaceBaseDark, 0.34);
  const softBg = hexToRgba(surfaceBase, 0.085);
  const softBgDark = hexToRgba(surfaceBaseDark, 0.16);
  const washLight = hexToRgba(surfaceBase, 0.065);
  const washDark = hexToRgba(surfaceBaseDark, 0.14);

  const accentBar = `linear-gradient(90deg, ${brand.primary} 0%, ${brand.primary} 76%, ${brand.accent} 76%, ${brand.accent} 100%)`;

  const cardStyle = {
    borderColor: cardBorder,
    '--ab-primary': brand.primary,
    '--ab-accent': brand.accent,
    '--ab-on-primary': onPrimary,
    '--ab-bar': accentBar,
    '--ab-ink': inkLight,
    '--ab-ink-dark': inkDark,
    '--ab-surface': softBg,
    '--ab-surface-dark': softBgDark,
    '--ab-border': cardBorder,
    '--ab-border-dark': cardBorderDark,
    '--ab-wash': washLight,
    '--ab-wash-dark': washDark,
  } as CSSProperties;

  const bothLight = primaryLum > 0.45 && accentLum > 0.45;
  const headerText: '#FFFFFF' | '#1D1D1B' = bothLight ? '#1D1D1B' : '#FFFFFF';
  // Kanan = Warna 1 (Primary, dominan ~64%), Kiri = Warna 2 (Accent, ~36%)
  const baseGradient = `linear-gradient(90deg, ${brand.accent} 0%, ${brand.primary} 36%, ${brand.primary} 100%)`;

  let headerGradient = baseGradient;
  let headerTextShadow: string | undefined;

  if (!bothLight && (primaryLum > 0.45 || accentLum > 0.45)) {
    const leftAlpha = accentLum > 0.85 ? 0.42 : accentLum > 0.45 ? 0.28 : 0.05;
    const rightAlpha = primaryLum > 0.45 ? 0.34 : 0.04;
    headerGradient = `linear-gradient(90deg, rgba(0, 0, 0, ${leftAlpha}) 0%, rgba(0, 0, 0, ${rightAlpha}) 36%, rgba(0, 0, 0, ${rightAlpha}) 100%), ${baseGradient}`;
    headerTextShadow = '0 1px 2px rgba(0, 0, 0, 0.28)';
  }

  const headerPillBg = bothLight ? 'rgba(29, 29, 27, 0.12)' : 'rgba(255, 255, 255, 0.20)';
  const headerDivider = bothLight ? 'rgba(29, 29, 27, 0.16)' : 'rgba(255, 255, 255, 0.20)';

  return {
    brand,
    primary: brand.primary,
    accent: brand.accent,
    onPrimary,
    onAccent,
    accentBar,
    cardBorder,
    badgeBg: brand.primary,
    badgeText: onPrimary,
    badgeBorder: accentLum > 0.85 ? hexToRgba(brand.primary, 0.25) : hexToRgba(brand.accent, 0.7),
    logoBg: brand.primary,
    logoText: onPrimary,
    logoRing: visibleAccent,
    softBg,
    softText: inkLight,
    softBorder: cardBorder,
    inkLight,
    inkDark,
    cardStyle,
    headerGradient,
    headerText,
    headerPillBg,
    headerDivider,
    headerTextShadow,
  };
}
