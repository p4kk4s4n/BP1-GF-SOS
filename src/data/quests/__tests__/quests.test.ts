import { describe, expect, it } from 'vitest';
import {
  ALL_QUESTS,
  AUTISTIC_RECHARGE_QUESTS,
  COUPLE_MICRO_DATE_QUESTS,
  KIDS_OUTING_QUESTS,
  TOUCH_FREE_CARE_QUESTS,
} from '../index';
import {
  getEffectiveSensoryCost,
  isRecommendedForToday,
  mergeCatalogById,
} from '../../../engine/questFilter';
import { CareQuest, RadarEntry } from '../../../types/domain';

const LEGACY_QUEST_IDS = [
  'q-us-01-library-pass',
  'q-us-02-pipoca-trail',
  'q-us-03-photo-hunt',
  'q-us-04-sunset-drive',
  'q-us-05-community-event',
  'q-us-06-disc-golf-skate',
  'q-br-01-sesc',
  'q-br-02-praca-sunset',
  'q-br-03-mirante-cafe',
  'q-br-04-feira-browse',
  'q-br-05-park-picnic',
  'q-ld-01-voicenote',
  'q-ld-02-admin-sweep',
  'q-ld-03-synced-watch',
  'q-hc-01-morning-reset',
  'q-hc-02-cafezinho-drop',
  'q-hc-03-zero-decision-dinner',
  'q-hc-04-written-note',
];

const LEGACY_RITUAL_IDS = [
  'er-01-dark-reset',
  'er-02-stim-break',
  'er-03-special-interest',
  'er-04-post-storm-walk',
  'er-05-transition-buffer',
  'er-06-literal-dump',
  'er-07-gz-flat-affect',
  'er-08-gz-questions',
  'er-09-gz-timeout-pact',
];

describe('78-item Zero-Cost Activity, Outing & Care Catalog', () => {
  it('contains >= 65 distinct items (exact 78) meeting all 4 category minimums', () => {
    expect(ALL_QUESTS.length).toBe(78);
    expect(KIDS_OUTING_QUESTS.length).toBeGreaterThanOrEqual(26);
    expect(COUPLE_MICRO_DATE_QUESTS.length).toBeGreaterThanOrEqual(15);
    expect(TOUCH_FREE_CARE_QUESTS.length).toBeGreaterThanOrEqual(20);
    expect(AUTISTIC_RECHARGE_QUESTS.length).toBeGreaterThanOrEqual(12);

    const ids = ALL_QUESTS.map((q) => q.id);
    expect(new Set(ids).size).toBe(78);

    for (const oldId of [...LEGACY_QUEST_IDS, ...LEGACY_RITUAL_IDS]) {
      expect(ids).toContain(oldId);
    }
  });

  it('strictly obeys R$ 0.00 cost and 100% touch-free affection guardrails', () => {
    const bannedSpend = /\b(hire a babysitter|buy ice cream|restaurant bill|uber there)\b/i;
    const bannedTouch = /\b(hug her|backrub|back rub|hold hands|cuddle|massage)\b/i;

    for (const q of ALL_QUESTS) {
      const fullText = `${q.title} ${q.whyItWorks} ${q.executiveChecklist.join(' ')} ${
        q.verbalScript?.en ?? ''
      } ${q.verbalScript?.ptBr ?? ''}`;
      expect(bannedSpend.test(fullText)).toBe(false);
      expect(bannedTouch.test(fullText)).toBe(false);
      expect(q.executiveChecklist.length).toBeGreaterThanOrEqual(2);
      expect(q.timeBucket).toBeDefined();
      expect(q.sensoryCost).toBeDefined();
      expect(q.recommendedWeather && q.recommendedWeather.length).toBeGreaterThan(0);
    }
  });

  it('filters out high-sensory outings during Elevated/Mixed or depleted Autistic Battery (<50%)', () => {
    const mixedEntry: RadarEntry = {
      date: '2026-11-26',
      cyclePhase: 'late_luteal',
      weatherState: 'elevated_mixed',
      signals: ['sleep_reduced'],
    };

    const mixedMatches = ALL_QUESTS.filter((q) => isRecommendedForToday(q, mixedEntry, 80));
    expect(mixedMatches.length).toBeGreaterThan(5);
    expect(mixedMatches.every((q) => getEffectiveSensoryCost(q) !== 'high')).toBe(true);

    const euthymicEntry: RadarEntry = {
      date: '2026-11-26',
      cyclePhase: 'follicular',
      weatherState: 'euthymic',
      signals: [],
    };
    const lowBatteryMatches = ALL_QUESTS.filter((q) =>
      isRecommendedForToday(q, euthymicEntry, 35)
    );
    expect(lowBatteryMatches.every((q) => getEffectiveSensoryCost(q) !== 'high')).toBe(true);
  });

  it('merges custom quests with all 78 seeds without duplication', () => {
    const custom: CareQuest = {
      id: 'cq-custom-1',
      title: 'Custom Sunset Walk',
      location: 'brazil_visit',
      audience: 'outing_couple',
      energy: 'low',
      durationLabel: '30 min · R$0',
      whyItWorks: 'Calm breather',
      executiveChecklist: ['Pack water'],
      isCustom: true,
    };
    const merged = mergeCatalogById([custom], ALL_QUESTS);
    expect(merged).toHaveLength(79);
    expect(merged[0].id).toBe('cq-custom-1');
  });
});
