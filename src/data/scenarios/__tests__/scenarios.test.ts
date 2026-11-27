import { describe, expect, it } from 'vitest';
import { ALL_SCENARIOS, SCENARIO_PACK_META, SOS_TRIGGER_CHIPS } from '../index';
import { SEED_SOS_FLOWS } from '../../seedSos';

const LEGACY_IDS = [
  'sc-01-comparisons',
  'sc-02-flat-affect',
  'sc-03-brazil-homesick',
  'sc-04-preteen-screens',
  'sc-05-literal-questions',
  'sc-06-remittance-squeeze',
  'sc-07-prodromal-sleep',
  'sc-08-sensory-withdrawal',
  'sc-09-long-distance-whatsapp',
  'sc-10-reentry-whiplash',
  'sc-11-fact-correcting',
  'sc-12-depressive-trough',
];

describe('41-scenario expansion integrity', () => {
  it('contains at least 38 scenarios (exact 41) with unique IDs and all 12 legacy IDs preserved', () => {
    expect(ALL_SCENARIOS.length).toBe(41);
    const ids = ALL_SCENARIOS.map((s) => s.id);
    expect(new Set(ids).size).toBe(41);
    for (const legacyId of LEGACY_IDS) {
      expect(ids).toContain(legacyId);
    }
  });

  it('meets expected counts across all 6 thematic packs', () => {
    const counts = Object.fromEntries(
      SCENARIO_PACK_META.map((p) => [
        p.id,
        ALL_SCENARIOS.filter((s) => s.pack === p.id).length,
      ])
    );
    expect(counts).toEqual({
      financial_work: 8,
      comparisons: 7,
      cabin_fever: 7,
      autistic_comms: 7,
      bipolar_escalations: 7,
      parenting_overwhelm: 5,
    });
  });

  it('has complete bilingual scripts, boundaryFallbacks, JADE warnings, options, and 3 detox items on every scenario', () => {
    for (const sc of ALL_SCENARIOS) {
      expect(sc.title.trim().length).toBeGreaterThan(5);
      expect(sc.likelyState.trim().length).toBeGreaterThan(3);
      expect(sc.literalQuote.trim().length).toBeGreaterThan(10);
      expect(sc.nervousSystemReality.trim().length).toBeGreaterThan(10);
      expect(sc.literalTrapWarning.trim().length).toBeGreaterThan(10);
      expect(sc.factualRealityCheck.trim().length).toBeGreaterThan(10);
      expect(sc.script.en.trim().length).toBeGreaterThan(10);
      expect(sc.script.ptBr.trim().length).toBeGreaterThan(10);
      expect(sc.boundaryFallback.en.trim().length).toBeGreaterThan(10);
      expect(sc.boundaryFallback.ptBr.trim().length).toBeGreaterThan(10);
      expect(sc.detoxChecklist).toHaveLength(3);
      sc.detoxChecklist.forEach((item) => expect(item.trim().length).toBeGreaterThan(10));
      expect(sc.options.length).toBeGreaterThanOrEqual(3);
      expect(sc.options.some((o) => o.quality === 'best')).toBe(true);
    }
  });

  it('aligns all 6 SOS Trigger Chips with both SEED_SOS_FLOWS and ALL_SCENARIOS', () => {
    expect(SOS_TRIGGER_CHIPS).toHaveLength(6);
    for (const chip of SOS_TRIGGER_CHIPS) {
      expect(SEED_SOS_FLOWS.some((f) => f.sosTag === chip.tag)).toBe(true);
      expect(ALL_SCENARIOS.some((s) => s.sosTag === chip.tag)).toBe(true);
    }
  });

  it('protects the Green-Zone boundary on finances: Pack 1 optimal scripts never blame her extended family or transfers', () => {
    const finScenarios = ALL_SCENARIOS.filter((s) => s.pack === 'financial_work');
    for (const sc of finScenarios) {
      const combined = `${sc.script.en} ${sc.script.ptBr}`.toLowerCase();
      expect(combined).not.toContain('remittance');
      expect(combined).not.toContain('sending money to your family');
      expect(combined).not.toContain('mandando dinheiro');
      expect(combined).not.toContain('extended family');
    }
  });
});
