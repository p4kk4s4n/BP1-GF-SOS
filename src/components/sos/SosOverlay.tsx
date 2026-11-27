import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Wind,
  X,
} from 'lucide-react';
import { ALL_SCENARIOS, SOS_TRIGGER_CHIPS } from '../../data/scenarios';
import { SEED_SOS_FLOWS } from '../../data/seedSos';
import { getUiLocale } from '../../engine/bilingualEngine';
import { useAppState } from '../../state/store';
import { BilingualScriptCard } from '../layout/BilingualScriptCard';
import { LiteralDetoxCard } from '../decode/LiteralDetoxCard';

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function addMinutesClock(mins: number): string {
  const target = new Date(Date.now() + mins * 60_000);
  return target.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const SosOverlay: React.FC = () => {
  const { state, isSosOpen, setIsSosOpen, dispatch } = useAppState();
  const viewsLocale = getUiLocale(state.languageMode).views;
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(null);
  const [selectedSpecificId, setSelectedSpecificId] = useState<string | null>(null);
  const [showSpecificList, setShowSpecificList] = useState(false);
  const [showBreath, setShowBreath] = useState(true);
  const [breathPhase, setBreathPhase] = useState<'Inhale (4s)' | 'Hold (4s)' | 'Exhale (6s)'>('Inhale (4s)');

  const [cooldownPresetMins, setCooldownPresetMins] = useState(20);
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Slow 4-4-6 Grounding Breath cycle
  useEffect(() => {
    if (!isSosOpen || !showBreath) return;
    let step = 0;
    const sequence: ('Inhale (4s)' | 'Hold (4s)' | 'Exhale (6s)')[] = [
      'Inhale (4s)',
      'Inhale (4s)',
      'Hold (4s)',
      'Hold (4s)',
      'Exhale (6s)',
      'Exhale (6s)',
      'Exhale (6s)',
    ];
    setBreathPhase(sequence[0]);
    const id = window.setInterval(() => {
      step = (step + 1) % sequence.length;
      setBreathPhase(sequence[step]);
    }, 2000);
    return () => window.clearInterval(id);
  }, [isSosOpen, showBreath]);

  // 20-minute Cooldown Timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  if (!isSosOpen) return null;

  const activeFlow = SEED_SOS_FLOWS.find((f) => f.id === selectedFlowId) ?? null;
  const matchingScenarios = activeFlow
    ? ALL_SCENARIOS.filter((sc) => sc.sosTag === activeFlow.sosTag)
    : [];
  const activeSpecific =
    matchingScenarios.find((sc) => sc.id === selectedSpecificId) ?? null;

  const checkInLabel = addMinutesClock(Math.max(1, Math.ceil(secondsLeft / 60)));

  const replaceTimePlaceholder = (txt: string) =>
    txt.replace(/\[TIME\]/g, checkInLabel).replace(/\[HORA\]/g, checkInLabel);

  const handleSelectFlow = (flowId: string) => {
    setSelectedFlowId(flowId);
    setSelectedSpecificId(null);
    setShowSpecificList(false);
    dispatch({ type: 'AWARD_XP', skill: 'shielding', amount: 10, loopSlot: null });
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-sand-bg/95 p-4 backdrop-blur-sm dark:bg-dusk-bg/95 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="SOS De-escalation Shield"
    >
      <div className="mx-auto w-full max-w-2xl space-y-5">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-sand-border pb-3 dark:border-dusk-border">
          <div className="flex items-center gap-2.5">
            {activeFlow ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedFlowId(null);
                  setSelectedSpecificId(null);
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-sand-border bg-sand-card px-2.5 py-1.5 text-xs font-medium dark:border-dusk-border dark:bg-dusk-card"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Triggers</span>
              </button>
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-clay text-white dark:bg-clay-dark dark:text-dusk-bg">
                <ShieldAlert className="h-4 w-4" />
              </div>
            )}
            <div>
              <h2 className="text-base font-semibold">{viewsLocale.sosTitle}</h2>
              <p className="text-xs text-sand-muted dark:text-dusk-muted">
                {viewsLocale.sosSub}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsSosOpen(false)}
            className="rounded-xl border border-sand-border bg-sand-card p-2 text-sand-muted hover:text-sand-text dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted dark:hover:text-dusk-text"
            aria-label="Close SOS Shield"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Grounding Breath Pacer */}
        <div className="rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Wind className="h-4 w-4 text-sage dark:text-sage-dark" />
              <span>4-4-6 Grounding Breath</span>
            </div>
            <button
              type="button"
              onClick={() => setShowBreath((b) => !b)}
              className="text-xs font-medium text-sand-muted hover:text-sand-text dark:text-dusk-muted"
            >
              {showBreath ? 'Hide' : 'Show'}
            </button>
          </div>
          {showBreath && (
            <div className="mt-3 flex items-center gap-4">
              <div
                className={`calm-breath-circle flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sage-soft text-xs font-semibold text-sage dark:bg-sage-darkSoft dark:text-sage-dark ${
                  breathPhase === 'Exhale (6s)' ? 'scale-90' : 'scale-110'
                }`}
              >
                {breathPhase.split(' ')[0]}
              </div>
              <div className="text-sm">
                <p className="font-semibold text-sage dark:text-sage-dark">{breathPhase}</p>
                <p className="text-xs text-sand-muted dark:text-dusk-muted">
                  Unclench jaw. Drop shoulders. Do not reply to accusations while adrenaline is peaking.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Step 1: 6 Instant SOS Trigger Chips */}
        {!activeFlow && (
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-sand-muted dark:text-dusk-muted">
              Instant Triage — What triggered right now? (&lt;3 sec)
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {SOS_TRIGGER_CHIPS.map((chip) => {
                const flow = SEED_SOS_FLOWS.find((f) => f.sosTag === chip.tag);
                if (!flow) return null;
                return (
                  <button
                    key={flow.id}
                    type="button"
                    onClick={() => handleSelectFlow(flow.id)}
                    className="rounded-2xl border border-sand-border bg-sand-card p-4 text-left transition-colors hover:border-clay dark:border-dusk-border dark:bg-dusk-card dark:hover:border-clay-dark"
                  >
                    <p className="text-sm font-semibold">{chip.label}</p>
                    <p className="mt-1 text-xs text-sand-muted dark:text-dusk-muted">{flow.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Step 2: Active Triage Guidance & Cooldown Timer & Literal Detox */}
        {activeFlow && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold">{activeFlow.title}</h3>
                <span className="rounded-md bg-slatecalm-soft px-2 py-0.5 text-[11px] font-semibold text-slatecalm dark:bg-slatecalm-darkSoft dark:text-slatecalm-dark">
                  {activeFlow.likelyState}
                </span>
              </div>
              <div className="mt-3 space-y-2.5 text-sm">
                <div className="rounded-xl bg-sand-subtle/70 p-3 dark:bg-dusk-subtle">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                    Literal vs. Nervous System
                  </p>
                  <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                    {activeFlow.literalVsNervousSystem}
                  </p>
                </div>
                <div className="rounded-xl bg-sage-soft/60 p-3 dark:bg-sage-darkSoft/70">
                  <p className="text-xs font-medium leading-relaxed text-sage dark:text-sage-dark sm:text-sm">
                    {activeFlow.anchorFact}
                  </p>
                </div>
              </div>
            </div>

            <BilingualScriptCard
              label="1. Low-Friction LEAP Validation Script"
              script={activeFlow.leapScript}
            />

            <BilingualScriptCard
              label={`2. Non-Abandonment Timeout Script (Check-in: ${checkInLabel})`}
              script={{
                en: replaceTimePlaceholder(activeFlow.timeoutScript.en),
                ptBr: replaceTimePlaceholder(activeFlow.timeoutScript.ptBr),
              }}
            />

            {/* Specific Scenarios Drawer */}
            <div className="rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card">
              <button
                type="button"
                onClick={() => setShowSpecificList((v) => !v)}
                className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-wide text-slatecalm dark:text-slatecalm-dark"
              >
                <span>Specific Situations Under This Trigger ({matchingScenarios.length})</span>
                {showSpecificList ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {showSpecificList && (
                <div className="mt-3 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {matchingScenarios.map((sc) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setSelectedSpecificId(sc.id === selectedSpecificId ? null : sc.id)}
                        className={`rounded-xl border px-2.5 py-1.5 text-left text-xs font-medium ${
                          selectedSpecificId === sc.id
                            ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                            : 'border-sand-border bg-sand-bg/60 dark:border-dusk-border dark:bg-dusk-bg/50'
                        }`}
                      >
                        {sc.title}
                      </button>
                    ))}
                  </div>

                  {activeSpecific && (
                    <div className="space-y-2.5 border-t border-sand-border pt-3 dark:border-dusk-border">
                      <p className="text-xs italic text-sand-muted dark:text-dusk-muted">
                        {activeSpecific.literalQuote}
                      </p>
                      <BilingualScriptCard label="Specific Script" script={activeSpecific.script} />
                      <BilingualScriptCard
                        label="Escalation Exit Fallback"
                        script={{
                          en: replaceTimePlaceholder(activeSpecific.boundaryFallback.en),
                          ptBr: replaceTimePlaceholder(activeSpecific.boundaryFallback.ptBr),
                        }}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Cooldown Timer */}
            <div className="rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">Predictable Cooldown Timer</p>
                  <p className="text-xs text-sand-muted dark:text-dusk-muted">
                    Protects your brain from shutdown while keeping your promised return time.
                  </p>
                </div>
                <span className="font-mono text-2xl font-bold text-sage dark:text-sage-dark">
                  {formatClock(secondsLeft)}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {[10, 15, 20, 30].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setCooldownPresetMins(mins);
                      setSecondsLeft(mins * 60);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                      cooldownPresetMins === mins
                        ? 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
                        : 'border border-sand-border bg-sand-subtle/60 dark:border-dusk-border dark:bg-dusk-subtle'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
                  >
                    {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{timerRunning ? 'Pause' : 'Start Cooldown'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(cooldownPresetMins * 60);
                    }}
                    className="rounded-xl border border-sand-border p-1.5 text-sand-muted hover:text-sand-text dark:border-dusk-border dark:text-dusk-muted"
                    aria-label="Reset cooldown timer"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <BilingualScriptCard
              label="3. Calm Return Check-In Script"
              script={{
                en: replaceTimePlaceholder(activeFlow.returnScript.en),
                ptBr: replaceTimePlaceholder(activeFlow.returnScript.ptBr),
              }}
            />

            <LiteralDetoxCard
              sourceKey={activeSpecific ? activeSpecific.id : activeFlow.id}
              quote={activeSpecific ? activeSpecific.literalQuote : activeFlow.subtitle}
              items={activeSpecific ? activeSpecific.detoxChecklist : activeFlow.detoxChecklist}
              anchorSummary={
                activeSpecific ? activeSpecific.factualRealityCheck : activeFlow.anchorFact
              }
            />
          </section>
        )}
      </div>
    </div>
  );
};
