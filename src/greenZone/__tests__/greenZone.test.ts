import { describe, expect, it } from 'vitest';
import { GREEN_ZONE_BLUEPRINTS } from '../greenZoneTemplates';
import { estimateSpokenTiming, lintConversationDraft } from '../phraseLinter';
import { assessGreenZoneReadiness } from '../readinessGate';
import { BatteryState, RadarEntry } from '../../types/domain';

describe('Green Zone Conversation Planner', () => {
  it('seeds all 12 blueprints with 4 pivot branches, 3 glance bullets, and bilingual scripts', () => {
    expect(GREEN_ZONE_BLUEPRINTS).toHaveLength(12);
    const ids = GREEN_ZONE_BLUEPRINTS.map((b) => b.id);
    expect(new Set(ids).size).toBe(12);

    for (const bp of GREEN_ZONE_BLUEPRINTS) {
      expect(bp.steps.warmAnchor.en.length).toBeGreaterThan(10);
      expect(bp.steps.warmAnchor.ptBr.length).toBeGreaterThan(10);
      expect(bp.steps.observation.ptBr.length).toBeGreaterThan(10);
      expect(bp.steps.proposal.ptBr.length).toBeGreaterThan(10);
      expect(bp.steps.checkIn.ptBr.length).toBeGreaterThan(8);
      expect(bp.toneCue.length).toBeGreaterThan(10);
      expect(bp.literalBridgeNote.length).toBeGreaterThan(10);
      expect(bp.glanceBullets).toHaveLength(3);
      expect(bp.glanceBulletsPtBr).toHaveLength(3);
      expect(bp.pivots).toHaveLength(4);
      expect(bp.pivots.map((p) => p.key)).toEqual([
        'rsd_shame',
        'adhd_jump',
        'irritability_spike',
        'collaborative_yes',
      ]);
    }
  });

  it('computes Readiness Gate accurately for Green Light vs Amber/Red Hold', () => {
    const healthyBattery: BatteryState = {
      sensoryLoad: 20,
      maskingFatigue: 25,
      ruminationLoop: 15,
    };
    const lowBattery: BatteryState = {
      sensoryLoad: 80,
      maskingFatigue: 85,
      ruminationLoop: 75,
    };

    const euthymicFollicular: RadarEntry = {
      date: '2026-11-26',
      cyclePhase: 'follicular',
      weatherState: 'euthymic',
      signals: [],
    };
    const mixedLateLuteal: RadarEntry = {
      date: '2026-11-26',
      cyclePhase: 'late_luteal',
      weatherState: 'elevated_mixed',
      signals: ['sleep_reduced'],
    };

    const greenReady = assessGreenZoneReadiness(euthymicFollicular, healthyBattery);
    expect(greenReady.herStatus).toBe('green');
    expect(greenReady.canDeliverNow).toBe(true);
    expect(greenReady.isBatteryReady).toBe(true);

    const greenLowBattery = assessGreenZoneReadiness(euthymicFollicular, lowBattery);
    expect(greenLowBattery.herStatus).toBe('green');
    expect(greenLowBattery.isBatteryReady).toBe(false);
    expect(greenLowBattery.canDeliverNow).toBe(false);

    const redHold = assessGreenZoneReadiness(mixedLateLuteal, healthyBattery);
    expect(redHold.herStatus).toBe('red_hold');
    expect(redHold.canDeliverNow).toBe(false);
    expect(redHold.headlineEn).toContain('Hold Delivery');

    const unlogged = assessGreenZoneReadiness(null, healthyBattery);
    expect(unlogged.herStatus).toBe('amber_hold');
    expect(unlogged.canDeliverNow).toBe(false);
  });

  it('detects EN and PT-BR landmines and enforces the 45-second rule', () => {
    const enRisk = lintConversationDraft(
      'Your family takes all our money and you always look at the spreadsheet.'
    );
    expect(enRisk.some((m) => m.category === 'extended_family')).toBe(true);
    expect(enRisk.some((m) => m.category === 'absolute_diagnostic')).toBe(true);
    expect(enRisk.some((m) => m.category === 'spreadsheet_lecture')).toBe(true);

    const ptRisk = lintConversationDraft(
      'Sua família leva todo nosso dinheiro, você sempre exagera e eu valido seus sentimentos.'
    );
    expect(ptRisk.some((m) => m.category === 'extended_family')).toBe(true);
    expect(ptRisk.some((m) => m.category === 'absolute_diagnostic')).toBe(true);
    expect(ptRisk.some((m) => m.category === 'therapy_speak')).toBe(true);

    const longText = Array.from({ length: 120 }, () => 'palavra').join(' ');
    const est = estimateSpokenTiming(longText);
    expect(est.overLimit).toBe(true);
    expect(est.seconds).toBeGreaterThan(45);
  });
});
