import { GamificationState, SkillKey } from '../types/domain';

export const MAX_GRACE_SHIELDS = 5;

const LEVEL_THRESHOLDS = [0, 50, 120, 220, 350, 520, 730, 980, 1280, 1650];

const LEVEL_TITLES = [
  'Grounded Observer',
  'Steady Listener',
  'Clear Decoder',
  'Calm Anchor',
  'Boundary Architect',
  'Low-Friction Guide',
  'Nervous-System Ally',
  'Resilient Partner',
  'Unmasked Navigator',
  'SteadyGround Master',
];

export interface LevelInfo {
  level: number;
  title: string;
  currentXp: number;
  levelFloorXp: number;
  nextLevelXp: number;
  progressPct: number;
}

export function getLevelInfo(xp: number): LevelInfo {
  const safeXp = Math.max(0, Math.floor(xp));
  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i += 1) {
    if (safeXp >= LEVEL_THRESHOLDS[i]) {
      level = i + 1;
    }
  }
  const floor = LEVEL_THRESHOLDS[level - 1];
  const next = LEVEL_THRESHOLDS[level] ?? floor + 400;
  const span = Math.max(1, next - floor);
  const pct = level >= LEVEL_THRESHOLDS.length ? 100 : Math.min(100, Math.round(((safeXp - floor) / span) * 100));

  return {
    level,
    title: LEVEL_TITLES[level - 1] ?? 'SteadyGround Master',
    currentXp: safeXp,
    levelFloorXp: floor,
    nextLevelXp: next,
    progressPct: pct,
  };
}

export function daysBetweenIso(earlierIso: string, laterIso: string): number {
  const a = Date.parse(`${earlierIso}T00:00:00Z`);
  const b = Date.parse(`${laterIso}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.floor((b - a) / 86_400_000);
}

/**
 * Resolves calendar day rollover gently using Grace Shields instead of punishing streak resets.
 */
export function resolveDayRollover(state: GamificationState, todayIso: string): GamificationState {
  if (state.dailyLoop.date === todayIso) {
    return state;
  }

  let graceShields = state.graceShields;
  let lastShieldMessage: string | null = null;

  if (state.lastActiveDate) {
    const gap = daysBetweenIso(state.lastActiveDate, todayIso);
    if (gap > 1) {
      const missedDays = gap - 1;
      if (graceShields > 0) {
        const used = Math.min(missedDays, graceShields);
        graceShields -= used;
        lastShieldMessage = `Life with 3 kids was full — ${used} Grace Shield${used > 1 ? 's' : ''} protected your rhythm. No streak lost.`;
      } else {
        lastShieldMessage = 'Welcome back. SteadyGround never punishes missed days — pick up calmly right where you are.';
      }
    }
  }

  return {
    ...state,
    graceShields,
    lastShieldMessage,
    dailyLoop: {
      date: todayIso,
      radarDone: false,
      drillDone: false,
      questDone: false,
    },
    completedQuestIdsToday: [],
    completedRitualIdsToday: [],
  };
}

export type LoopSlot = 'radarDone' | 'drillDone' | 'questDone';

export function awardActionXp(
  state: GamificationState,
  skill: SkillKey,
  amount: number,
  loopSlot: LoopSlot | null,
  todayIso: string
): GamificationState {
  const rolled = resolveDayRollover(state, todayIso);
  const wasActiveToday = rolled.lastActiveDate === todayIso;
  const activeDaysCount = wasActiveToday ? rolled.activeDaysCount : rolled.activeDaysCount + 1;

  let graceShields = rolled.graceShields;
  let lastShieldMessage = rolled.lastShieldMessage;

  if (!wasActiveToday && activeDaysCount > 0 && activeDaysCount % 5 === 0 && graceShields < MAX_GRACE_SHIELDS) {
    graceShields += 1;
    lastShieldMessage = 'Earned +1 Grace Shield for 5 steady check-in days.';
  }

  const nextDailyLoop = loopSlot
    ? { ...rolled.dailyLoop, [loopSlot]: true }
    : rolled.dailyLoop;

  return {
    ...rolled,
    xp: {
      ...rolled.xp,
      [skill]: Math.max(0, (rolled.xp[skill] ?? 0) + Math.max(0, amount)),
    },
    activeDaysCount,
    graceShields,
    lastActiveDate: todayIso,
    lastShieldMessage,
    dailyLoop: nextDailyLoop,
  };
}

export const SKILL_META: Record<
  SkillKey,
  { name: string; subtitle: string }
> = {
  decoding: {
    name: 'Non-Literal Decoding',
    subtitle: 'Separating literal words from emotional overwhelm',
  },
  shielding: {
    name: 'Boundary Shielding',
    subtitle: 'LEAP & FAST timeouts without counter-attacking',
  },
  care: {
    name: 'Zero-Cost Care & Novelty',
    subtitle: 'Touch-free affection & $0 pre-teen outings',
  },
  sensory: {
    name: 'Sensory & Unmasking Mastery',
    subtitle: 'Burnout prevention & rumination resets',
  },
};
