import React from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Circle,
  HeartHandshake,
  MessageSquareHeart,
  Shield,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { computeDailyForecast } from '../../engine/forecastEngine';
import { getUiLocale } from '../../engine/bilingualEngine';
import { getLevelInfo, MAX_GRACE_SHIELDS, SKILL_META } from '../../engine/gamificationEngine';
import { getTodayIso } from '../../engine/storage';
import { useAppState } from '../../state/store';
import { SkillKey } from '../../types/domain';

export const TodayView: React.FC = () => {
  const { state, setActiveTab } = useAppState();
  const viewsLocale = getUiLocale(state.languageMode).views;
  const todayIso = getTodayIso();
  const todayEntry = state.radarHistory[todayIso] ?? null;
  const forecast = computeDailyForecast(todayEntry, state.radarHistory, state.locationContext);

  const { dailyLoop, graceShields, activeDaysCount, lastShieldMessage, xp } = state.gamification;
  const loopStepsDone = [dailyLoop.radarDone, dailyLoop.drillDone, dailyLoop.questDone].filter(Boolean).length;

  const skillOrder: SkillKey[] = ['decoding', 'shielding', 'care', 'sensory'];

  const alertStyles =
    forecast.boundaryAlertLevel === 'safety_protocol'
      ? 'border-clay/50 bg-clay-soft/60 dark:border-clay-dark/40 dark:bg-clay-darkSoft/60'
      : forecast.boundaryAlertLevel === 'elevated_watch'
        ? 'border-clay/30 bg-sand-subtle dark:border-clay-dark/30 dark:bg-dusk-subtle'
        : 'border-sage/30 bg-sage-soft/50 dark:border-sage-dark/30 dark:bg-sage-darkSoft/40';

  return (
    <div className="space-y-5">
      {/* Header Summary */}
      <section className="rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
              {viewsLocale.todayKicker}
            </p>
            <h1 className="mt-1 text-xl font-semibold">{viewsLocale.todayTitle}</h1>
            <p className="mt-1 max-w-xl text-sm text-sand-muted dark:text-dusk-muted">
              {viewsLocale.todaySub}
            </p>
          </div>
          <div className="rounded-xl border border-sand-border bg-sand-subtle/70 px-3 py-2 text-right dark:border-dusk-border dark:bg-dusk-subtle">
            <span className="block text-xs text-sand-muted dark:text-dusk-muted">Today’s Loop</span>
            <span className="text-lg font-bold text-sage dark:text-sage-dark">{loopStepsDone}/3</span>
          </div>
        </div>

        {/* 3 Daily Loop Steps */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setActiveTab('radar')}
            className="flex items-start gap-2.5 rounded-xl border border-sand-border bg-sand-bg/70 p-3 text-left transition-colors hover:border-sage dark:border-dusk-border dark:bg-dusk-bg/60 dark:hover:border-sage-dark"
          >
            {dailyLoop.radarDone ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage dark:text-sage-dark" />
            ) : (
              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-sand-muted dark:text-dusk-muted" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold">1. Check Radar</p>
              <p className="mt-0.5 text-[11px] text-sand-muted dark:text-dusk-muted">
                15-sec cycle & weather log
              </p>
            </div>
            <Activity className="h-3.5 w-3.5 shrink-0 text-sand-muted dark:text-dusk-muted" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('decode')}
            className="flex items-start gap-2.5 rounded-xl border border-sand-border bg-sand-bg/70 p-3 text-left transition-colors hover:border-sage dark:border-dusk-border dark:bg-dusk-bg/60 dark:hover:border-sage-dark"
          >
            {dailyLoop.drillDone ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage dark:text-sage-dark" />
            ) : (
              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-sand-muted dark:text-dusk-muted" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold">2. 1 Scenario Drill</p>
              <p className="mt-0.5 text-[11px] text-sand-muted dark:text-dusk-muted">
                Literal → emotional decoder
              </p>
            </div>
            <MessageSquareHeart className="h-3.5 w-3.5 shrink-0 text-sand-muted dark:text-dusk-muted" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('care')}
            className="flex items-start gap-2.5 rounded-xl border border-sand-border bg-sand-bg/70 p-3 text-left transition-colors hover:border-sage dark:border-dusk-border dark:bg-dusk-bg/60 dark:hover:border-sage-dark"
          >
            {dailyLoop.questDone ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage dark:text-sage-dark" />
            ) : (
              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-sand-muted dark:text-dusk-muted" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold">3. Care or Recovery</p>
              <p className="mt-0.5 text-[11px] text-sand-muted dark:text-dusk-muted">
                $0 touch-free care or unmasking
              </p>
            </div>
            <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-sand-muted dark:text-dusk-muted" />
          </button>
        </div>
      </section>

      {/* Today's Care & Shield Forecast Banner */}
      <section className={`rounded-2xl border p-5 ${alertStyles}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {forecast.boundaryAlertLevel === 'safety_protocol' && (
              <ShieldAlert className="h-4 w-4 text-clay dark:text-clay-dark" />
            )}
            <span className="text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
              Today’s Care & Shield Forecast
            </span>
          </div>
          <span className="rounded-full bg-sand-card px-2.5 py-0.5 text-xs font-semibold dark:bg-dusk-card">
            {forecast.modeBadge}
          </span>
        </div>
        <h2 className="mt-2 text-base font-semibold">{forecast.communicationMode}</h2>
        <p className="mt-1 text-sm text-sand-muted dark:text-dusk-muted">{forecast.careActionTitle}</p>
        {forecast.prodromalWarning && (
          <p className="mt-2 rounded-xl bg-sand-card/85 p-3 text-xs font-medium text-clay dark:bg-dusk-card/85 dark:text-clay-dark">
            {forecast.prodromalWarning}
          </p>
        )}
        <button
          type="button"
          onClick={() => setActiveTab('radar')}
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-sage hover:underline dark:text-sage-dark"
        >
          <span>{todayEntry ? 'Update Radar or view full forecast' : 'Complete 15-second Radar check-in'}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>

      {/* Grace Shields & Forgiving Rhythm */}
      <section className="rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold">Grace Shields & Steady Rhythm</h2>
            <p className="mt-0.5 text-xs text-sand-muted dark:text-dusk-muted">
              Life with 3 pre-teens and Bipolar I is unpredictable. Grace Shields absorb missed days gently (+1 every 5 active days).
            </p>
          </div>
          <div className="flex items-center gap-1">
            {Array.from({ length: MAX_GRACE_SHIELDS }).map((_, idx) => (
              <Shield
                key={idx}
                className={`h-5 w-5 ${
                  idx < graceShields
                    ? 'fill-sage/20 text-sage dark:fill-sage-dark/25 dark:text-sage-dark'
                    : 'text-sand-border dark:text-dusk-border'
                }`}
              />
            ))}
            <span className="ml-1.5 text-xs font-semibold">
              {graceShields}/{MAX_GRACE_SHIELDS}
            </span>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-sand-muted dark:text-dusk-muted">
          <span className="inline-flex items-center gap-1 rounded-lg bg-sand-subtle px-2.5 py-1 font-medium text-sand-text dark:bg-dusk-subtle dark:text-dusk-text">
            <Sparkles className="h-3.5 w-3.5 text-sage dark:text-sage-dark" />
            {activeDaysCount} steady active {activeDaysCount === 1 ? 'day' : 'days'}
          </span>
          {lastShieldMessage && <span>{lastShieldMessage}</span>}
        </div>
      </section>

      {/* 4 Skill Trees */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-sand-muted dark:text-dusk-muted">Skill Trees</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {skillOrder.map((key) => {
            const info = getLevelInfo(xp[key]);
            const meta = SKILL_META[key];
            return (
              <div
                key={key}
                className="rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold">{meta.name}</p>
                    <p className="text-xs text-sand-muted dark:text-dusk-muted">{meta.subtitle}</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-sage-soft px-2 py-0.5 text-xs font-semibold text-sage dark:bg-sage-darkSoft dark:text-sage-dark">
                    Lv {info.level}
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-sand-subtle dark:bg-dusk-subtle">
                  <div
                    className="h-full rounded-full bg-sage transition-all dark:bg-sage-dark"
                    style={{ width: `${info.progressPct}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-sand-muted dark:text-dusk-muted">
                  <span>{info.title}</span>
                  <span>
                    {info.currentXp} / {info.nextLevelXp} XP
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
