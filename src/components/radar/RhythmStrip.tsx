import React, { useState } from 'react';
import { Moon } from 'lucide-react';
import { CYCLE_SHORT_LABELS } from '../../engine/cycleEstimator';
import { getTodayIso } from '../../engine/storage';
import { RadarEntry, WeatherState } from '../../types/domain';

interface RhythmStripProps {
  history: Record<string, RadarEntry>;
}

const WEATHER_TILE_CLASS: Record<WeatherState, string> = {
  euthymic: 'bg-sage-soft text-sage dark:bg-sage-darkSoft dark:text-sage-dark',
  adhd_overwhelm: 'bg-slatecalm-soft text-slatecalm dark:bg-slatecalm-darkSoft dark:text-slatecalm-dark',
  elevated_mixed: 'bg-clay-soft text-clay dark:bg-clay-darkSoft dark:text-clay-dark',
  depressive: 'bg-sand-subtle text-sand-muted dark:bg-dusk-subtle dark:text-dusk-muted',
};

const WEATHER_LABEL: Record<WeatherState, string> = {
  euthymic: 'Baseline / Green Zone',
  adhd_overwhelm: 'ADHD Overwhelm',
  elevated_mixed: 'Elevated / Mixed',
  depressive: 'Depressive / Depleted',
};

function getLast14Dates(todayIso: string): string[] {
  const baseMs = Date.parse(`${todayIso}T00:00:00Z`);
  const list: string[] = [];
  for (let i = 13; i >= 0; i -= 1) {
    list.push(new Date(baseMs - i * 86_400_000).toISOString().slice(0, 10));
  }
  return list;
}

export const RhythmStrip: React.FC<RhythmStripProps> = ({ history }) => {
  const todayIso = getTodayIso();
  const dates = getLast14Dates(todayIso);
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);

  const selectedEntry = history[selectedDate] ?? null;

  return (
    <section className="rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold">14-Day Rhythm History</h2>
          <p className="text-xs text-sand-muted dark:text-dusk-muted">
            Tap any day to inspect weather, hormonal phase, and sleep alerts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-sand-muted dark:text-dusk-muted">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-sage-soft dark:bg-sage-darkSoft" /> Steady
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-slatecalm-soft dark:bg-slatecalm-darkSoft" /> ADHD
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-clay-soft dark:bg-clay-darkSoft" /> Mixed/Elev.
          </span>
          <span className="inline-flex items-center gap-1">
            <Moon className="h-3 w-3" /> Low sleep
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(14,minmax(0,1fr))]">
        {dates.map((dateStr) => {
          const entry = history[dateStr];
          const dayNum = dateStr.slice(8);
          const isSelected = selectedDate === dateStr;
          const hasSleepFlag = entry?.signals.includes('sleep_reduced');

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => setSelectedDate(dateStr)}
              className={`flex flex-col items-center justify-between rounded-xl border p-1.5 text-center transition-colors ${
                entry ? WEATHER_TILE_CLASS[entry.weatherState] : 'bg-sand-bg/50 text-sand-muted dark:bg-dusk-bg/40 dark:text-dusk-muted'
              } ${
                isSelected
                  ? 'border-sand-text ring-1 ring-sand-text dark:border-dusk-text dark:ring-dusk-text'
                  : 'border-sand-border/60 dark:border-dusk-border/60'
              }`}
            >
              <span className="text-[10px] font-medium">{dayNum}</span>
              <span className="my-0.5 text-[11px] font-bold">
                {entry ? CYCLE_SHORT_LABELS[entry.cyclePhase] : '·'}
              </span>
              <span className="h-3">
                {hasSleepFlag ? <Moon className="h-3 w-3" /> : null}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-xl bg-sand-subtle/60 p-3 text-xs dark:bg-dusk-subtle/60">
        {selectedEntry ? (
          <div className="space-y-1">
            <p className="font-semibold">
              {selectedEntry.date} · {WEATHER_LABEL[selectedEntry.weatherState]} · Cycle: {CYCLE_SHORT_LABELS[selectedEntry.cyclePhase]}
            </p>
            {selectedEntry.signals.length > 0 && (
              <p className="text-sand-muted dark:text-dusk-muted">
                Signals: {selectedEntry.signals.map((s) => s.replace(/_/g, ' ')).join(', ')}
              </p>
            )}
            {selectedEntry.note && <p className="italic">“{selectedEntry.note}”</p>}
          </div>
        ) : (
          <p className="text-sand-muted dark:text-dusk-muted">
            {selectedDate}: No check-in logged. SteadyGround never penalizes unlogged days.
          </p>
        )}
      </div>
    </section>
  );
};
