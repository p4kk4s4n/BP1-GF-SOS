import { describe, expect, it } from 'vitest';
import { EN_LOCALE } from '../../locales/en';
import { PT_BR_LOCALE } from '../../locales/pt-BR';
import { applyVocative } from '../bilingualEngine';
import { ALL_SCENARIOS } from '../../data/scenarios';
import { SEED_SOS_FLOWS } from '../../data/seedSos';
import { SEED_QUESTS } from '../../data/seedQuests';
import { SEED_ENERGY_RITUALS } from '../../data/seedEnergy';
import { GREEN_ZONE_BLUEPRINTS } from '../../greenZone/greenZoneTemplates';

const BANNED_CLINICAL_PT_BR = [
  'eu valido seus sentimentos',
  'eu ouço sua frustração',
  'limite saudável',
  'posteriormente',
  'sistema sensorial',
  'sobrecarga sensorial',
  'me regular',
  'regular a cabeça',
];

function collectNestedKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectNestedKeys(v as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

describe('Split-Brain Bilingual Engine & PT-BR Naturalness', () => {
  it('maintains 100% key parity between EN and PT-BR locale dictionaries', () => {
    const enKeys = collectNestedKeys(EN_LOCALE as unknown as Record<string, unknown>);
    const ptKeys = collectNestedKeys(PT_BR_LOCALE as unknown as Record<string, unknown>);
    expect(ptKeys).toEqual(enKeys);
  });

  it('injects custom vocatives and cleanly strips pet names in neutral mode', () => {
    const template = '{VOC_START}eu te amo e preciso de 20 minutinhos.';
    expect(applyVocative(template, 'amor', '', 'ptBr')).toBe('Amor, eu te amo e preciso de 20 minutinhos.');
    expect(applyVocative(template, 'vida', '', 'ptBr')).toBe('Vida, eu te amo e preciso de 20 minutinhos.');
    expect(applyVocative(template, 'custom', 'Bia', 'ptBr')).toBe('Bia, eu te amo e preciso de 20 minutinhos.');
    expect(applyVocative(template, 'none', '', 'ptBr')).toBe('Eu te amo e preciso de 20 minutinhos.');
  });

  it('contains zero clinical therapy-speak across all PT-BR spoken scripts app-wide', () => {
    const allPtScripts: string[] = [
      ...ALL_SCENARIOS.flatMap((s) => [s.script.ptBr, s.boundaryFallback.ptBr]),
      ...SEED_SOS_FLOWS.flatMap((f) => [
        f.leapScript.ptBr,
        f.timeoutScript.ptBr,
        f.returnScript.ptBr,
      ]),
      ...SEED_QUESTS.filter((q) => q.verbalScript).map((q) => q.verbalScript!.ptBr),
      ...SEED_ENERGY_RITUALS.filter((r) => r.script).map((r) => r.script!.ptBr),
      ...GREEN_ZONE_BLUEPRINTS.flatMap((bp) => [
        bp.steps.warmAnchor.ptBr,
        bp.steps.observation.ptBr,
        bp.steps.proposal.ptBr,
        bp.steps.checkIn.ptBr,
        ...bp.pivots.map((p) => p.response.ptBr),
      ]),
    ];

    for (const pt of allPtScripts) {
      const low = pt.toLowerCase();
      for (const banned of BANNED_CLINICAL_PT_BR) {
        expect(low).not.toContain(banned);
      }
    }
  });
});
