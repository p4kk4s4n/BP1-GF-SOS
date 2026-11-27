import { describe, expect, it } from 'vitest';
import {
  awardActionXp,
  getLevelInfo,
  MAX_GRACE_SHIELDS,
  resolveDayRollover,
} from '../gamificationEngine';
import { GamificationState } from '../../types/domain';

function makeGamState(overrides?: Partial<GamificationState>): GamificationState {
  return {
    xp: { decoding: 0, shielding: 0, care: 0, sensory: 0 },
    activeDaysCount: 0,
    graceShields: 3,
    lastActiveDate: null,
    lastShieldMessage: null,
    dailyLoop: {
      date: '2026-11-26',
      radarDone: false,
      drillDone: false,
      questDone: false,
    },
    completedScenarioIds: [],
    completedQuestIdsToday: [],
    completedRitualIdsToday: [],
    ...overrides,
  };
}

describe('gamificationEngine', () => {
  it('computes XP level thresholds cleanly', () => {
    expect(getLevelInfo(0).level).toBe(1);
    expect(getLevelInfo(50).level).toBe(2);
    expect(getLevelInfo(120).level).toBe(3);
  });

  it('absorbs missed days with Grace Shields without resetting activeDaysCount', () => {
    const prev = makeGamState({
      activeDaysCount: 8,
      graceShields: 3,
      lastActiveDate: '2026-11-22',
      dailyLoop: {
        date: '2026-11-22',
        radarDone: true,
        drillDone: true,
        questDone: true,
      },
    });
    const rolled = resolveDayRollover(prev, '2026-11-25'); // 2 missed days (23, 24)
    expect(rolled.graceShields).toBe(1);
    expect(rolled.activeDaysCount).toBe(8);
    expect(rolled.dailyLoop.radarDone).toBe(false);
    expect(rolled.lastShieldMessage).toContain('2 Grace Shields');
  });

  it('awards skill XP, marks daily loop slot, and regenerates +1 Grace Shield every 5 active days', () => {
    const base = makeGamState({
      activeDaysCount: 4,
      graceShields: 2,
      lastActiveDate: '2026-11-25',
      dailyLoop: {
        date: '2026-11-25',
        radarDone: true,
        drillDone: false,
        questDone: false,
      },
    });

    const next = awardActionXp(base, 'care', 25, 'questDone', '2026-11-26');
    expect(next.xp.care).toBe(25);
    expect(next.activeDaysCount).toBe(5);
    expect(next.graceShields).toBe(3);
    expect(next.dailyLoop.questDone).toBe(true);
    expect(next.graceShields).toBeLessThanOrEqual(MAX_GRACE_SHIELDS);
  });
});
