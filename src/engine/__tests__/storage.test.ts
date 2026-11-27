import { describe, expect, it } from 'vitest';
import {
  createDefaultState,
  exportStateJson,
  hashPin,
  importStateJson,
} from '../storage';

describe('storage & privacy helpers', () => {
  it('round-trips exported JSON backup cleanly', () => {
    const state = createDefaultState('2026-11-26');
    state.locationContext = 'brazil_visit';
    state.gamification.xp.decoding = 75;
    state.customQuests.push({
      id: 'cq-test',
      title: 'Test Mirante Walk',
      location: 'brazil_visit',
      audience: 'outing_couple',
      energy: 'low',
      durationLabel: '30m',
      whyItWorks: 'Calm outdoor reset',
      executiveChecklist: ['Pack water'],
      isCustom: true,
    });

    const json = exportStateJson(state);
    const imported = importStateJson(json);

    expect(imported.error).toBeUndefined();
    expect(imported.state?.locationContext).toBe('brazil_visit');
    expect(imported.state?.gamification.xp.decoding).toBe(75);
    expect(imported.state?.customQuests).toHaveLength(1);
  });

  it('rejects malformed or wrong-schema JSON imports', () => {
    expect(importStateJson('{not valid json').error).toBeTruthy();
    expect(importStateJson('{"version": 99}').error).toBeTruthy();
  });

  it('hashes 4-digit PINs deterministically', async () => {
    const h1 = await hashPin('4829');
    const h2 = await hashPin('4829');
    const h3 = await hashPin('1234');
    expect(h1).toBe(h2);
    expect(h1).not.toBe(h3);
    expect(h1.length).toBeGreaterThan(8);
  });

  it('preserves and deduplicates legacy completedScenarioIds, XP, and Radar history on upgrade', () => {
    const legacySnapshot = {
      version: 1,
      theme: 'dusk',
      locationContext: 'us_home',
      radarHistory: {
        '2026-11-25': {
          date: '2026-11-25',
          cyclePhase: 'late_luteal',
          weatherState: 'adhd_overwhelm',
          signals: ['preteen_screen_clash'],
        },
      },
      gamification: {
        xp: { decoding: 55, shielding: 30, care: 25, sensory: 15 },
        activeDaysCount: 4,
        graceShields: 3,
        lastActiveDate: '2026-11-25',
        lastShieldMessage: null,
        dailyLoop: { date: '2026-11-25', radarDone: true, drillDone: true, questDone: false },
        completedScenarioIds: ['sc-01-comparisons', 'sc-06-remittance-squeeze', 'sc-01-comparisons'],
        completedQuestIdsToday: [],
        completedRitualIdsToday: [],
      },
    };

    const imported = importStateJson(JSON.stringify(legacySnapshot));
    expect(imported.error).toBeUndefined();
    expect(imported.state?.gamification.xp.decoding).toBe(55);
    expect(imported.state?.gamification.completedScenarioIds).toEqual([
      'sc-01-comparisons',
      'sc-06-remittance-squeeze',
    ]);
    expect(imported.state?.radarHistory['2026-11-25']?.cyclePhase).toBe('late_luteal');
  });

  it('migrates legacy single-distortion RuminationLog entries to multi-select arrays cleanly', () => {
    const legacyState = {
      version: 1,
      ruminationLogs: [
        {
          id: 'rum-1',
          timestamp: '21:10',
          literalQuote: 'You never care',
          distortionType: 'rsd_projection',
          factualAnchor: 'I showed care all week.',
        },
      ],
    };
    const res = importStateJson(JSON.stringify(legacyState));
    expect(res.error).toBeUndefined();
    expect(res.state?.ruminationLogs[0]?.distortionTypes).toEqual(['rsd_projection']);
  });
});
