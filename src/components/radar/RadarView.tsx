import React, { useMemo, useState } from 'react';
import { Check, Compass, ShieldAlert } from 'lucide-react';
import { CYCLE_PHASE_LABELS, estimateCyclePhase } from '../../engine/cycleEstimator';
import { getUiLocale } from '../../engine/bilingualEngine';
import { computeDailyForecast } from '../../engine/forecastEngine';
import { getTodayIso } from '../../engine/storage';
import { useAppState } from '../../state/store';
import { CyclePhase, RadarSignal, WeatherState } from '../../types/domain';
import { RhythmStrip } from './RhythmStrip';
import { SafetyPlanCard } from './SafetyPlanCard';

const CYCLE_OPTIONS: { id: CyclePhase; label: string; hint: string }[] = [
  { id: 'menstrual', label: 'Menstrual', hint: 'Days 1–5 · physical fatigue' },
  { id: 'follicular', label: 'Follicular', hint: 'Rising clarity & stamina' },
  { id: 'ovulatory', label: 'Ovulatory', hint: 'Peak energy & social drive' },
  { id: 'early_luteal', label: 'Early Luteal', hint: 'Executive drop begins' },
  { id: 'late_luteal', label: 'Late Luteal', hint: 'Highest ADHD/mood sensitivity' },
  { id: 'unknown', label: 'Unknown / Irregular', hint: 'Never blocks tracking' },
];

const WEATHER_OPTIONS: { id: WeatherState; label: string; desc: string }[] = [
  {
    id: 'euthymic',
    label: 'Baseline / Euthymic',
    desc: 'Steady mood, good window for planning & Green-Zone talks',
  },
  {
    id: 'adhd_overwhelm',
    label: 'ADHD Overwhelm',
    desc: 'Executive paralysis, decision fatigue, kid/sensory overload',
  },
  {
    id: 'elevated_mixed',
    label: 'Elevated / Prodromal / Mixed',
    desc: 'High speed, sleep drop, sharp irritability, comparison/accusation risk',
  },
  {
    id: 'depressive',
    label: 'Depressive / Depleted',
    desc: 'Low energy, heavy guilt, quiet withdrawal',
  },
];

const SIGNAL_OPTIONS: { id: RadarSignal; label: string }[] = [
  { id: 'sleep_reduced', label: 'Reduced sleep (<5–6h)' },
  { id: 'racing_speed', label: 'Racing speech / projects' },
  { id: 'accusation_spike', label: 'Comparisons / accusations' },
  { id: 'preteen_screen_clash', label: '9–13yo screen clash' },
  { id: 'brazil_us_transition', label: 'Brazil / US transition' },
];

export const RadarView: React.FC = () => {
  const { state, dispatch, setIsSettingsOpen } = useAppState();
  const viewsLocale = getUiLocale(state.languageMode).views;
  const todayIso = getTodayIso();
  const existingToday = state.radarHistory[todayIso];

  const estimated = useMemo(() => {
    if (!state.cycleConfig.useEstimator) return null;
    return estimateCyclePhase(
      state.cycleConfig.lastPeriodStart,
      state.cycleConfig.avgCycleLength,
      todayIso
    );
  }, [state.cycleConfig, todayIso]);

  const [cyclePhase, setCyclePhase] = useState<CyclePhase>(
    existingToday?.cyclePhase ?? estimated?.phase ?? 'unknown'
  );
  const [weatherState, setWeatherState] = useState<WeatherState>(
    existingToday?.weatherState ?? 'euthymic'
  );
  const [signals, setSignals] = useState<RadarSignal[]>(existingToday?.signals ?? []);
  const [note, setNote] = useState<string>(existingToday?.note ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleSignal = (sig: RadarSignal) => {
    setSignals((prev) => (prev.includes(sig) ? prev.filter((s) => s !== sig) : [...prev, sig]));
  };

  const liveDraftEntry = {
    date: todayIso,
    cyclePhase,
    weatherState,
    signals,
    note: note.trim() || undefined,
  };

  const forecast = computeDailyForecast(liveDraftEntry, state.radarHistory, state.locationContext);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'SAVE_RADAR_ENTRY', entry: liveDraftEntry });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="space-y-5">
      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h1 className="text-lg font-semibold">{viewsLocale.radarTitle}</h1>
            <p className="text-xs text-sand-muted dark:text-dusk-muted">
              {viewsLocale.radarSub} ({todayIso}).
            </p>
          </div>
          {estimated && estimated.phase !== 'unknown' ? (
            <span className="rounded-lg bg-sage-soft px-2.5 py-1 text-xs font-medium text-sage dark:bg-sage-darkSoft dark:text-sage-dark">
              Estimator: Day {estimated.cycleDay} ({CYCLE_PHASE_LABELS[estimated.phase].split(' ')[0]})
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="text-xs font-medium text-sage hover:underline dark:text-sage-dark"
            >
              Configure cycle estimator
            </button>
          )}
        </div>

        {/* 1. Hormonal Cycle Phase */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
            1. Hormonal Cycle Phase
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {CYCLE_OPTIONS.map((opt) => {
              const active = cyclePhase === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCyclePhase(opt.id)}
                  className={`rounded-xl border p-2.5 text-left transition-colors ${
                    active
                      ? 'border-sage bg-sage-soft/60 dark:border-sage-dark dark:bg-sage-darkSoft/60'
                      : 'border-sand-border bg-sand-bg/50 hover:bg-sand-subtle/60 dark:border-dusk-border dark:bg-dusk-bg/40 dark:hover:bg-dusk-subtle'
                  }`}
                >
                  <p className="text-xs font-semibold">{opt.label}</p>
                  <p className="mt-0.5 text-[11px] text-sand-muted dark:text-dusk-muted">{opt.hint}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Bipolar I + ADHD Weather State */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
            2. Bipolar I + ADHD Weather State
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {WEATHER_OPTIONS.map((opt) => {
              const active = weatherState === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWeatherState(opt.id)}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    active
                      ? 'border-sage bg-sage-soft/60 dark:border-sage-dark dark:bg-sage-darkSoft/60'
                      : 'border-sand-border bg-sand-bg/50 hover:bg-sand-subtle/60 dark:border-dusk-border dark:bg-dusk-bg/40 dark:hover:bg-dusk-subtle'
                  }`}
                >
                  <p className="text-sm font-semibold">{opt.label}</p>
                  <p className="mt-0.5 text-xs text-sand-muted dark:text-dusk-muted">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Quick Signals */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
            3. Context & Sleep Signals (Optional)
          </p>
          <div className="flex flex-wrap gap-2">
            {SIGNAL_OPTIONS.map((sig) => {
              const active = signals.includes(sig.id);
              return (
                <button
                  key={sig.id}
                  type="button"
                  onClick={() => toggleSignal(sig.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-clay bg-clay-soft text-clay dark:border-clay-dark dark:bg-clay-darkSoft dark:text-clay-dark'
                      : 'border-sand-border bg-sand-bg/60 text-sand-muted hover:text-sand-text dark:border-dusk-border dark:bg-dusk-bg/40 dark:text-dusk-muted'
                  }`}
                >
                  {sig.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Private Note + Submit */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex-1">
            <span className="text-xs font-medium text-sand-muted dark:text-dusk-muted">
              Optional private note (stored locally only)
            </span>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Slept 4h, kids had late soccer + screens"
              className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sage px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95 dark:bg-sage-dark dark:text-dusk-bg"
          >
            {savedNotice ? <Check className="h-4 w-4" /> : <Compass className="h-4 w-4" />}
            <span>{savedNotice ? 'Check-In Saved (+15 XP)' : 'Save Today’s Check-In'}</span>
          </button>
        </div>
      </form>

      {/* Computed Care & Shield Forecast */}
      <section
        className={`rounded-2xl border p-5 ${
          forecast.boundaryAlertLevel === 'safety_protocol'
            ? 'border-clay/60 bg-clay-soft/45 dark:border-clay-dark/50 dark:bg-clay-darkSoft/45'
            : 'border-sage/35 bg-sage-soft/40 dark:border-sage-dark/35 dark:bg-sage-darkSoft/35'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
            Today’s Care & Shield Forecast
          </h2>
          <span className="rounded-full bg-sand-card px-2.5 py-0.5 text-xs font-semibold dark:bg-dusk-card">
            {forecast.modeBadge}
          </span>
        </div>

        <h3 className="mt-2 text-lg font-semibold">{forecast.communicationMode}</h3>
        <p className="mt-1 text-sm leading-relaxed text-sand-text/90 dark:text-dusk-text/90">
          {forecast.modeDetail}
        </p>

        {forecast.prodromalWarning && (
          <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-clay/40 bg-sand-card p-3.5 text-xs font-medium text-clay dark:border-clay-dark/40 dark:bg-dusk-card dark:text-clay-dark">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{forecast.prodromalWarning}</p>
          </div>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-sand-border bg-sand-card p-3.5 dark:border-dusk-border dark:bg-dusk-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
              1 Contextual Touch-Free Action
            </p>
            <p className="mt-1 text-sm font-semibold">{forecast.careActionTitle}</p>
            <p className="mt-1 text-xs leading-relaxed text-sand-muted dark:text-dusk-muted">
              {forecast.careActionDetail}
            </p>
          </div>
          <div className="rounded-xl border border-sand-border bg-sand-card p-3.5 dark:border-dusk-border dark:bg-dusk-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-slatecalm dark:text-slatecalm-dark">
              Literal-Mind Protection
            </p>
            <p className="mt-1 text-xs leading-relaxed text-sand-muted dark:text-dusk-muted">
              {forecast.literalMindReminder}
            </p>
          </div>
        </div>
      </section>

      <RhythmStrip history={state.radarHistory} />

      <SafetyPlanCard highlight={forecast.boundaryAlertLevel === 'safety_protocol'} />
    </div>
  );
};
