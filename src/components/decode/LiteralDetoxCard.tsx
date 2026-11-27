import React, { useEffect, useState } from 'react';
import { BookmarkPlus, Check, CheckCircle2, Circle, ShieldCheck, Sparkles } from 'lucide-react';
import { useAppState } from '../../state/store';
import { RuminationDistortion } from '../../types/domain';

interface LiteralDetoxCardProps {
  sourceKey: string;
  quote: string;
  items: [string, string, string];
  anchorSummary: string;
  distortionType?: RuminationDistortion;
}

export const LiteralDetoxCard: React.FC<LiteralDetoxCardProps> = ({
  sourceKey,
  quote,
  items,
  anchorSummary,
  distortionType = 'mixed_irritability',
}) => {
  const { dispatch } = useAppState();
  const [checked, setChecked] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [xpAwarded, setXpAwarded] = useState(false);
  const [savedToLog, setSavedToLog] = useState(false);

  useEffect(() => {
    setChecked([false, false, false]);
    setXpAwarded(false);
    setSavedToLog(false);
  }, [sourceKey]);

  const completedCount = checked.filter(Boolean).length;
  const allChecked = completedCount === 3;

  const toggleItem = (idx: 0 | 1 | 2) => {
    const next: [boolean, boolean, boolean] = [...checked] as [boolean, boolean, boolean];
    next[idx] = !next[idx];
    setChecked(next);

    if (next.every(Boolean) && !xpAwarded) {
      setXpAwarded(true);
      dispatch({ type: 'AWARD_XP', skill: 'sensory', amount: 10, loopSlot: null });
    }
  };

  const handleSaveAnchor = () => {
    if (savedToLog) return;
    dispatch({
      type: 'ADD_RUMINATION_LOG',
      log: {
        id: `rum-detox-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        literalQuote: quote,
        distortionTypes: [distortionType],
        distortionType,
        factualAnchor: anchorSummary,
      },
    });
    setSavedToLog(true);
  };

  return (
    <div className="rounded-2xl border border-slatecalm/35 bg-slatecalm-soft/45 p-4 dark:border-slatecalm-dark/35 dark:bg-slatecalm-darkSoft/40">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-slatecalm dark:text-slatecalm-dark" />
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slatecalm dark:text-slatecalm-dark">
            30-Second Post-Argument “Literal Detox”
          </h4>
        </div>
        <span className="text-[11px] font-semibold text-sand-muted dark:text-dusk-muted">
          {completedCount}/3 released
        </span>
      </div>

      <p className="mt-1 text-xs text-sand-muted dark:text-dusk-muted">
        Tap each reality check to unhook false literal statements before your brain loops on them:
      </p>

      <div className="mt-2.5 space-y-2">
        {items.map((text, idx) => {
          const i = idx as 0 | 1 | 2;
          const isChecked = checked[i];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggleItem(i)}
              className="flex w-full items-start gap-2.5 rounded-xl border border-sand-border/80 bg-sand-card/90 p-2.5 text-left text-xs transition-colors hover:border-sage dark:border-dusk-border/80 dark:bg-dusk-card/90 dark:hover:border-sage-dark"
            >
              {isChecked ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage dark:text-sage-dark" />
              ) : (
                <Circle className="mt-0.5 h-4 w-4 shrink-0 text-sand-muted dark:text-dusk-muted" />
              )}
              <span className={isChecked ? 'font-medium text-sage dark:text-sage-dark' : ''}>{text}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        {allChecked ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage dark:text-sage-dark">
            <Sparkles className="h-3.5 w-3.5" />
            Literal hook released — nervous system grounded (+10 XP)
          </span>
        ) : (
          <span className="text-[11px] text-sand-muted dark:text-dusk-muted">
            Check all 3 to release the literal hook (+10 Sensory XP)
          </span>
        )}

        <button
          type="button"
          disabled={savedToLog}
          onClick={handleSaveAnchor}
          className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border bg-sand-card px-3 py-1.5 text-xs font-medium hover:border-sage disabled:opacity-70 dark:border-dusk-border dark:bg-dusk-card"
        >
          {savedToLog ? (
            <Check className="h-3.5 w-3.5 text-sage dark:text-sage-dark" />
          ) : (
            <BookmarkPlus className="h-3.5 w-3.5 text-slatecalm dark:text-slatecalm-dark" />
          )}
          <span>{savedToLog ? 'Saved to Rumination Log' : 'Save Anchor to Log'}</span>
        </button>
      </div>
    </div>
  );
};
