import React, { useMemo, useState } from 'react';
import { BatteryCharging, CheckCircle2, Plus, Star } from 'lucide-react';
import { MASKING_VS_BRIDGING_CARDS, SEED_ENERGY_RITUALS } from '../../data/seedEnergy';
import { getUiLocale } from '../../engine/bilingualEngine';
import { useAppState } from '../../state/store';
import { RitualCategory } from '../../types/domain';
import { BilingualScriptCard } from '../layout/BilingualScriptCard';
import { CustomRitualModal } from './CustomRitualModal';
import { RuminationReset } from './RuminationReset';

const CATEGORY_TABS: { id: RitualCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All (9+)' },
  { id: 'sensory_reset', label: 'Sensory Reset' },
  { id: 'unmasking', label: 'Safe Unmasking' },
  { id: 'special_interest', label: 'Special Interest' },
  { id: 'green_zone_script', label: 'Green-Zone Needs Scripts' },
];

export const EnergyView: React.FC = () => {
  const { state, dispatch } = useAppState();
  const viewsLocale = getUiLocale(state.languageMode).views;
  const [catFilter, setCatFilter] = useState<RitualCategory | 'all'>('all');
  const [showCustomModal, setShowCustomModal] = useState(false);

  const avgDrain = Math.round(
    (state.battery.sensoryLoad + state.battery.maskingFatigue + state.battery.ruminationLoop) / 3
  );
  const batteryPct = Math.max(0, Math.min(100, 100 - avgDrain));

  const batteryAdvice =
    batteryPct >= 65
      ? {
          label: 'Steady Reserve',
          detail: 'Good capacity for household logistics, pre-teen transitions, or a Green-Zone script.',
        }
      : batteryPct >= 35
        ? {
            label: 'Moderate Load — Protect Margins',
            detail: 'Use concise LEAP scripts instead of improvising long replies. Schedule a 10-min sensory reset.',
          }
        : {
            label: 'Burnout Risk — Immediate Unmasking Needed',
            detail: 'Stop non-essential masking, put in ear filters, and take a predictable 15–20 min decompression break.',
          };

  const allRituals = useMemo(
    () => [...state.customRituals, ...SEED_ENERGY_RITUALS],
    [state.customRituals]
  );

  const visibleRituals = allRituals.filter((r) => catFilter === 'all' || r.category === catFilter);

  return (
    <div className="space-y-5">
      {/* Cognitive Battery & Sensory Meter */}
      <section className="rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BatteryCharging className="h-5 w-5 text-sage dark:text-sage-dark" />
            <div>
              <h1 className="text-lg font-semibold">{viewsLocale.energyTitle}</h1>
              <p className="text-xs text-sand-muted dark:text-dusk-muted">
                {viewsLocale.energySub}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-sage dark:text-sage-dark">{batteryPct}%</span>
            <span className="block text-[11px] font-medium text-sand-muted dark:text-dusk-muted">
              {batteryAdvice.label}
            </span>
          </div>
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-sand-subtle dark:bg-dusk-subtle">
          <div
            className={`h-full rounded-full transition-all ${
              batteryPct < 35 ? 'bg-clay dark:bg-clay-dark' : 'bg-sage dark:bg-sage-dark'
            }`}
            style={{ width: `${batteryPct}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-sand-muted dark:text-dusk-muted">{batteryAdvice.detail}</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {(
            [
              { key: 'sensoryLoad', label: 'Sensory Load (noise, kids, lights)' },
              { key: 'maskingFatigue', label: 'Masking Fatigue (performing/filtering)' },
              { key: 'ruminationLoop', label: 'Literal-Rumination Loop' },
            ] as const
          ).map((slider) => (
            <label
              key={slider.key}
              className="rounded-xl border border-sand-border bg-sand-bg/50 p-3 text-xs dark:border-dusk-border dark:bg-dusk-bg/40"
            >
              <div className="mb-1.5 flex items-center justify-between font-medium">
                <span>{slider.label}</span>
                <span>{state.battery[slider.key]}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={state.battery[slider.key]}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_BATTERY',
                    battery: { [slider.key]: Number(e.target.value) },
                  })
                }
                className="w-full accent-sage dark:accent-sage-dark"
              />
            </label>
          ))}
        </div>
      </section>

      {/* Interactive Literal-Rumination Circuit Breaker */}
      <RuminationReset />

      {/* Harmful Masking vs Healthy Cognitive Bridging */}
      <section className="rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
        <h2 className="text-base font-semibold">Harmful Masking vs. Healthy Cognitive Bridging</h2>
        <p className="mt-0.5 text-xs text-sand-muted dark:text-dusk-muted">
          Using a 1-sentence LEAP script protects your nervous system; fawning or hiding sensory pain causes burnout.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {MASKING_VS_BRIDGING_CARDS.map((card) => (
            <div
              key={card.id}
              className="space-y-2 rounded-xl border border-sand-border bg-sand-bg/50 p-3.5 text-xs dark:border-dusk-border dark:bg-dusk-bg/40"
            >
              <p className="font-semibold">{card.situation}</p>
              <div className="rounded-lg bg-clay-soft/50 p-2 dark:bg-clay-darkSoft/50">
                <span className="font-semibold text-clay dark:text-clay-dark">Harmful Masking: </span>
                <span>{card.harmfulMasking}</span>
              </div>
              <div className="rounded-lg bg-sage-soft/50 p-2 dark:bg-sage-darkSoft/50">
                <span className="font-semibold text-sage dark:text-sage-dark">Healthy Bridging: </span>
                <span>{card.healthyBridging}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Unmasking & Recovery Quests + Green-Zone Scripts */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold">Recovery Rituals & Green-Zone Needs Scripts</h2>
            <p className="text-xs text-sand-muted dark:text-dusk-muted">
              Decompression habits for you + calm scripts to explain autistic processing during steady Green Zones.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCustomModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3 py-1.5 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Ritual</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCatFilter(tab.id)}
              className={`rounded-full border px-3 py-1 text-xs font-medium ${
                catFilter === tab.id
                  ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                  : 'border-sand-border bg-sand-card text-sand-muted dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {visibleRituals.map((ritual) => {
            const isFav = state.favoriteRitualIds.includes(ritual.id);
            const isDoneToday = state.gamification.completedRitualIdsToday.includes(ritual.id);
            return (
              <div
                key={ritual.id}
                className="space-y-3 rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-md bg-sand-subtle px-2 py-0.5 text-[11px] font-medium text-sand-muted dark:bg-dusk-subtle dark:text-dusk-muted">
                      {ritual.durationMinutes} min · {ritual.category.replace(/_/g, ' ')}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold">{ritual.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'TOGGLE_FAVORITE_RITUAL', ritualId: ritual.id })}
                    className="rounded-lg p-1.5 text-sand-muted hover:text-sand-text dark:text-dusk-muted"
                    aria-label="Favorite ritual"
                  >
                    <Star
                      className={`h-4 w-4 ${isFav ? 'fill-clay text-clay dark:fill-clay-dark dark:text-clay-dark' : ''}`}
                    />
                  </button>
                </div>

                <p className="text-xs leading-relaxed text-sand-muted dark:text-dusk-muted">
                  {ritual.instructions}
                </p>

                {ritual.script && (
                  <BilingualScriptCard label="Green-Zone Script (Share Only When Calm)" script={ritual.script} />
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={isDoneToday}
                    onClick={() => dispatch({ type: 'COMPLETE_RITUAL', ritualId: ritual.id })}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                      isDoneToday
                        ? 'bg-sage-soft text-sage dark:bg-sage-darkSoft dark:text-sage-dark'
                        : 'bg-sage text-white hover:opacity-95 dark:bg-sage-dark dark:text-dusk-bg'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isDoneToday ? 'Done Today' : 'Complete Ritual (+20 XP)'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {showCustomModal && <CustomRitualModal onClose={() => setShowCustomModal(false)} />}
    </div>
  );
};
