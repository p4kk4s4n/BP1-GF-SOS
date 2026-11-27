import React, { useState } from 'react';
import { Check, CheckSquare, Sparkles, Square, Trash2 } from 'lucide-react';
import { useAppState } from '../../state/store';
import { RuminationDistortion } from '../../types/domain';

const DISTORTIONS: { id: RuminationDistortion; label: string; hint: string }[] = [
  { id: 'hyperbole', label: 'Emotional Hyperbole', hint: '“Always / Never” used as distress signal' },
  { id: 'mixed_irritability', label: 'Bipolar Mixed / Luteal Flare', hint: 'Nervous system velocity or hormone drop' },
  { id: 'rsd_projection', label: 'ADHD RSD Projection', hint: 'Quietness or boundaries misread as rejection' },
  { id: 'cultural_intensity', label: 'Cultural Expressiveness', hint: 'High-volume passion vs. literal hostility' },
];

const DISTORTION_LABELS = Object.fromEntries(DISTORTIONS.map((d) => [d.id, d.label])) as Record<
  RuminationDistortion,
  string
>;

export const RuminationReset: React.FC = () => {
  const { state, dispatch } = useAppState();
  const [literalQuote, setLiteralQuote] = useState('');
  const [selectedSources, setSelectedSources] = useState<RuminationDistortion[]>(['hyperbole']);
  const [factualAnchor, setFactualAnchor] = useState('');
  const [clearedBanner, setClearedBanner] = useState(false);

  const toggleSource = (id: RuminationDistortion) => {
    setSelectedSources((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!literalQuote.trim() || !factualAnchor.trim()) return;
    const sources: RuminationDistortion[] =
      selectedSources.length > 0 ? selectedSources : ['hyperbole'];
    dispatch({
      type: 'ADD_RUMINATION_LOG',
      log: {
        id: `rum-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        literalQuote: literalQuote.trim(),
        distortionTypes: sources,
        distortionType: sources[0],
        factualAnchor: factualAnchor.trim(),
      },
    });
    setLiteralQuote('');
    setFactualAnchor('');
    setClearedBanner(true);
    window.setTimeout(() => setClearedBanner(false), 2200);
  };

  return (
    <section className="rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold">Literal-Rumination Circuit Breaker</h2>
          <p className="text-xs text-sand-muted dark:text-dusk-muted">
            When a harsh phrase loops literally in your autistic mind, externalize and re-anchor it so your brain can let go.
          </p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage dark:text-sage-dark">
          <Sparkles className="h-3.5 w-3.5" />+15 XP
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <label className="block text-xs">
          <span className="font-medium">1. Exact phrase looping in your head</span>
          <input
            type="text"
            required
            value={literalQuote}
            onChange={(e) => setLiteralQuote(e.target.value)}
            placeholder="e.g., “Other husbands take their wives out, you never do anything”"
            className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
          />
        </label>

        <div>
          <span className="block text-xs font-medium">
            2. Nervous-system sources (select all that apply · {selectedSources.length} active)
          </span>
          <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
            {DISTORTIONS.map((d) => {
              const selected = selectedSources.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleSource(d.id)}
                  className={`flex items-start gap-2 rounded-xl border p-2.5 text-left text-xs transition-colors ${
                    selected
                      ? 'border-sage bg-sage-soft/60 dark:border-sage-dark dark:bg-sage-darkSoft/60'
                      : 'border-sand-border bg-sand-bg/40 dark:border-dusk-border dark:bg-dusk-bg/40'
                  }`}
                >
                  {selected ? (
                    <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage dark:text-sage-dark" />
                  ) : (
                    <Square className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sand-muted dark:text-dusk-muted" />
                  )}
                  <div>
                    <p className="font-semibold">{d.label}</p>
                    <p className="text-[11px] text-sand-muted dark:text-dusk-muted">{d.hint}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <label className="block text-xs">
          <span className="font-medium">3. Concrete factual anchor (what is objectively true)</span>
          <input
            type="text"
            required
            value={factualAnchor}
            onChange={(e) => setFactualAnchor(e.target.value)}
            placeholder="e.g., I work full-time, support extended family, and took the kids to the park Sunday."
            className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
          />
        </label>

        <div className="flex items-center justify-between gap-2">
          {clearedBanner ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage dark:text-sage-dark">
              <Check className="h-3.5 w-3.5" /> Loop anchored & released (+15 XP)
            </span>
          ) : (
            <span className="text-[11px] text-sand-muted dark:text-dusk-muted">
              Saved locally only
            </span>
          )}
          <button
            type="submit"
            className="rounded-xl bg-sage px-4 py-2 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
          >
            Anchor & Clear Loop
          </button>
        </div>
      </form>

      {state.ruminationLogs.length > 0 && (
        <div className="mt-4 space-y-2 border-t border-sand-border pt-3.5 dark:border-dusk-border">
          <div className="flex items-center justify-between text-xs text-sand-muted dark:text-dusk-muted">
            <span className="font-semibold">Recent Anchored Loops ({state.ruminationLogs.length})</span>
            <button
              type="button"
              onClick={() => dispatch({ type: 'CLEAR_RUMINATION_LOGS' })}
              className="inline-flex items-center gap-1 hover:text-sand-text dark:hover:text-dusk-text"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear history</span>
            </button>
          </div>
          {state.ruminationLogs.slice(0, 5).map((item) => {
            const sources =
              Array.isArray(item.distortionTypes) && item.distortionTypes.length > 0
                ? item.distortionTypes
                : item.distortionType
                  ? [item.distortionType]
                  : [];
            return (
              <div
                key={item.id}
                className="rounded-xl bg-sand-subtle/60 p-3 text-xs dark:bg-dusk-subtle/60"
              >
                <div className="mb-1 flex flex-wrap items-center gap-1">
                  <span className="text-[10px] font-medium text-sand-muted dark:text-dusk-muted">
                    {item.timestamp}
                  </span>
                  {sources.map((src) => (
                    <span
                      key={src}
                      className="rounded-md bg-sage-soft/70 px-1.5 py-0.5 text-[10px] font-semibold text-sage dark:bg-sage-darkSoft/70 dark:text-sage-dark"
                    >
                      {DISTORTION_LABELS[src] ?? src}
                    </span>
                  ))}
                </div>
                <p className="text-sand-muted line-through dark:text-dusk-muted">{item.literalQuote}</p>
                <p className="mt-1 font-medium text-sage dark:text-sage-dark">Anchor: {item.factualAnchor}</p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
