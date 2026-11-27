import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, PhoneCall, ShieldAlert } from 'lucide-react';
import { useAppState } from '../../state/store';

interface SafetyPlanCardProps {
  highlight?: boolean;
}

export const SafetyPlanCard: React.FC<SafetyPlanCardProps> = ({ highlight = false }) => {
  const { state, dispatch } = useAppState();
  const [expanded, setExpanded] = useState(highlight);
  const [draft, setDraft] = useState(state.safetyPlan);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'UPDATE_SAFETY_PLAN', plan: draft });
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1800);
  };

  return (
    <section
      className={`rounded-2xl border p-5 ${
        highlight
          ? 'border-clay/60 bg-clay-soft/40 dark:border-clay-dark/50 dark:bg-clay-darkSoft/40'
          : 'border-sand-border bg-sand-card dark:border-dusk-border dark:bg-dusk-card'
      }`}
    >
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-5 w-5 shrink-0 text-clay dark:text-clay-dark" />
          <div>
            <h2 className="text-sm font-semibold">Safety & Medical Support Card</h2>
            <p className="text-xs text-sand-muted dark:text-dusk-muted">
              Private local contacts, Green-Zone agreements, and US / Brazil crisis lines.
            </p>
          </div>
        </div>
        {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {expanded && (
        <div className="mt-4 space-y-4 border-t border-sand-border/80 pt-4 dark:border-dusk-border/80">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-sand-border bg-sand-card p-3 text-xs dark:border-dusk-border dark:bg-dusk-card">
              <p className="flex items-center gap-1.5 font-semibold">
                <PhoneCall className="h-3.5 w-3.5 text-sage dark:text-sage-dark" />
                United States Support
              </p>
              <p className="mt-1 text-sand-muted dark:text-dusk-muted">
                <strong>988</strong> Suicide & Crisis Lifeline (24/7 call/text) · <strong>911</strong> immediate medical emergency.
              </p>
            </div>
            <div className="rounded-xl border border-sand-border bg-sand-card p-3 text-xs dark:border-dusk-border dark:bg-dusk-card">
              <p className="flex items-center gap-1.5 font-semibold">
                <PhoneCall className="h-3.5 w-3.5 text-sage dark:text-sage-dark" />
                Brazil Support (3-Month Visits)
              </p>
              <p className="mt-1 text-sand-muted dark:text-dusk-muted">
                <strong>CVV 188</strong> (24/7 emotional support) · <strong>SAMU 192</strong> (medical emergency) · Local <strong>CAPS</strong>.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-3 text-xs">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="font-medium">Prescriber / Psychiatrist Name</span>
                <input
                  type="text"
                  value={draft.psychiatristName}
                  onChange={(e) => setDraft({ ...draft, psychiatristName: e.target.value })}
                  placeholder="Dr. Silva / Clinic name"
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-card px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-card"
                />
              </label>
              <label className="block">
                <span className="font-medium">Prescriber Phone / Portal</span>
                <input
                  type="text"
                  value={draft.psychiatristPhone}
                  onChange={(e) => setDraft({ ...draft, psychiatristPhone: e.target.value })}
                  placeholder="(555) 010-2030"
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-card px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-card"
                />
              </label>
              <label className="block">
                <span className="font-medium">Trusted Family / Ally Name</span>
                <input
                  type="text"
                  value={draft.trustedAllyName}
                  onChange={(e) => setDraft({ ...draft, trustedAllyName: e.target.value })}
                  placeholder="Sister / Trusted friend"
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-card px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-card"
                />
              </label>
              <label className="block">
                <span className="font-medium">Trusted Ally Contact</span>
                <input
                  type="text"
                  value={draft.trustedAllyPhone}
                  onChange={(e) => setDraft({ ...draft, trustedAllyPhone: e.target.value })}
                  placeholder="WhatsApp / Phone"
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-card px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-card"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-medium">Early Prodromal Triggers (Agreed in Green Zone)</span>
              <textarea
                rows={2}
                value={draft.greenZoneTriggers}
                onChange={(e) => setDraft({ ...draft, greenZoneTriggers: e.target.value })}
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-card px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-card"
              />
            </label>

            <label className="block">
              <span className="font-medium">Pre-Agreed Calm Actions</span>
              <textarea
                rows={2}
                value={draft.preAgreedActions}
                onChange={(e) => setDraft({ ...draft, preAgreedActions: e.target.value })}
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-card px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-card"
              />
            </label>

            <div className="flex items-center justify-between gap-3 pt-1">
              <p className="text-[11px] text-sand-muted dark:text-dusk-muted">
                Saved locally only. SteadyGround supports communication and is not a substitute for clinical care.
              </p>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-sage px-3.5 py-2 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
              >
                {savedToast ? <Check className="h-3.5 w-3.5" /> : null}
                <span>{savedToast ? 'Saved Locally' : 'Save Safety Card'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
