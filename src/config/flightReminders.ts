export interface FlightReminderMilestone {
  id: '1w' | '2d' | '1d' | '3h';
  label: string;
  hoursBefore: number;
}

/**
 * Jadual Peringatan Automatik Penerbangan:
 * 1 minggu (168 jam), 2 hari (48 jam), 1 hari (24 jam), dan 3 jam sebelum berlepas.
 */
export const FLIGHT_REMINDER_MILESTONES: readonly FlightReminderMilestone[] = [
  { id: '1w', label: '1 minggu sebelum penerbangan', hoursBefore: 168 },
  { id: '2d', label: '2 hari sebelum penerbangan', hoursBefore: 48 },
  { id: '1d', label: '1 hari sebelum penerbangan', hoursBefore: 24 },
  { id: '3h', label: '3 jam sebelum penerbangan', hoursBefore: 3 },
] as const;

export const FLIGHT_REMINDER_HOURS: readonly number[] = [168, 48, 24, 3] as const;
