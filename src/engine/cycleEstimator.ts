import { CyclePhase } from '../types/domain';

/**
 * Estimates hormonal cycle phase from last period start date and average cycle length.
 * Never blocks usage: returns 'unknown' if disabled, missing, future-dated, or overdue (>45 days).
 */
export function estimateCyclePhase(
  lastPeriodStart: string | null,
  avgCycleLength: number,
  todayIso: string
): { phase: CyclePhase; cycleDay: number | null } {
  if (!lastPeriodStart) {
    return { phase: 'unknown', cycleDay: null };
  }

  const startMs = Date.parse(`${lastPeriodStart}T00:00:00Z`);
  const todayMs = Date.parse(`${todayIso}T00:00:00Z`);

  if (Number.isNaN(startMs) || Number.isNaN(todayMs) || todayMs < startMs) {
    return { phase: 'unknown', cycleDay: null };
  }

  const daysElapsed = Math.floor((todayMs - startMs) / 86_400_000);
  const safeLength = Math.min(40, Math.max(21, Math.round(avgCycleLength || 28)));

  if (daysElapsed > Math.max(45, safeLength + 10)) {
    return { phase: 'unknown', cycleDay: null };
  }

  const cycleDay = (daysElapsed % safeLength) + 1;
  const lutealStart = Math.max(15, safeLength - 13);
  const lateLutealStart = Math.max(lutealStart + 4, safeLength - 6);

  if (cycleDay <= 5) {
    return { phase: 'menstrual', cycleDay };
  }
  if (cycleDay < lutealStart - 2) {
    return { phase: 'follicular', cycleDay };
  }
  if (cycleDay <= lutealStart) {
    return { phase: 'ovulatory', cycleDay };
  }
  if (cycleDay < lateLutealStart) {
    return { phase: 'early_luteal', cycleDay };
  }
  return { phase: 'late_luteal', cycleDay };
}

export const CYCLE_PHASE_LABELS: Record<CyclePhase, string> = {
  menstrual: 'Menstrual (Days 1–5)',
  follicular: 'Follicular (Rising Energy)',
  ovulatory: 'Ovulatory (Peak Social/Intensity)',
  early_luteal: 'Early Luteal (Executive Drop Begins)',
  late_luteal: 'Late Luteal (Pre-Menstrual / High Sensitivity)',
  unknown: 'Unknown / Irregular',
};

export const CYCLE_SHORT_LABELS: Record<CyclePhase, string> = {
  menstrual: 'M',
  follicular: 'F',
  ovulatory: 'O',
  early_luteal: 'EL',
  late_luteal: 'LL',
  unknown: '?',
};
