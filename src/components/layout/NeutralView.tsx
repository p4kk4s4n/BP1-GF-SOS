import React from 'react';
import { CheckCircle2, Circle, Unlock } from 'lucide-react';
import { getUiLocale } from '../../engine/bilingualEngine';
import { useAppState } from '../../state/store';

export const NeutralView: React.FC = () => {
  const { state, dispatch, exitNeutralView } = useAppState();
  const nv = getUiLocale(state.languageMode).neutralView;

  const completedCount = nv.habits.filter((h) => state.decoyCompletedIds.includes(h.id)).length;
  const pct = Math.round((completedCount / nv.habits.length) * 100);

  return (
    <div className="min-h-screen bg-sand-bg text-sand-text dark:bg-dusk-bg dark:text-dusk-text">
      <header className="border-b border-sand-border bg-sand-card px-4 py-3 dark:border-dusk-border dark:bg-dusk-card">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slatecalm text-white">
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-base font-semibold leading-tight">{nv.brand}</h1>
              <p className="text-xs text-sand-muted dark:text-dusk-muted">{nv.subtitle}</p>
            </div>
          </div>
          <span className="rounded-full bg-sand-subtle px-2.5 py-1 text-xs font-medium text-sand-muted dark:bg-dusk-subtle dark:text-dusk-muted">
            {completedCount}/{nv.habits.length} {nv.doneSuffix}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-4 px-4 py-6">
        <section className="rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
          <div className="mb-2 flex items-center justify-between text-sm font-medium">
            <span>{nv.progressTitle}</span>
            <span className="text-slatecalm dark:text-slatecalm-dark">{pct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-sand-subtle dark:bg-dusk-subtle">
            <div
              className="h-full rounded-full bg-slatecalm transition-all dark:bg-slatecalm-dark"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-2 text-xs text-sand-muted dark:text-dusk-muted">{nv.progressDesc}</p>
        </section>

        <section className="space-y-2.5">
          {nv.habits.map((habit) => {
            const done = state.decoyCompletedIds.includes(habit.id);
            return (
              <button
                key={habit.id}
                type="button"
                onClick={() => dispatch({ type: 'TOGGLE_DECOY_ITEM', id: habit.id })}
                className="flex w-full items-center justify-between rounded-xl border border-sand-border bg-sand-card p-4 text-left transition-colors hover:bg-sand-subtle/40 dark:border-dusk-border dark:bg-dusk-card dark:hover:bg-dusk-subtle/40"
              >
                <div className="flex items-center gap-3">
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-slatecalm dark:text-slatecalm-dark" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-sand-muted dark:text-dusk-muted" />
                  )}
                  <div>
                    <p className={`text-sm font-medium ${done ? 'line-through opacity-60' : ''}`}>
                      {habit.title}
                    </p>
                    <p className="text-xs text-sand-muted dark:text-dusk-muted">
                      {habit.category} · {habit.estimate}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        <footer className="flex items-center justify-between pt-6 text-xs text-sand-muted dark:text-dusk-muted">
          <span>{nv.footerNote}</span>
          <button
            type="button"
            onClick={exitNeutralView}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sand-border bg-sand-card px-3 py-1.5 font-medium hover:border-sage hover:text-sand-text dark:border-dusk-border dark:bg-dusk-card dark:hover:text-dusk-text"
          >
            <Unlock className="h-3.5 w-3.5" />
            <span>{nv.switchWorkspace}</span>
          </button>
        </footer>
      </main>
    </div>
  );
};
