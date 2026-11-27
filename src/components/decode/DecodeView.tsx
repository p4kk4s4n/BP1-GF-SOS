import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Search, ShieldAlert, Sparkles, Zap } from 'lucide-react';
import { ALL_SCENARIOS, SCENARIO_PACK_META, SOS_TRIGGER_CHIPS } from '../../data/scenarios';
import { getUiLocale } from '../../engine/bilingualEngine';
import { useAppState } from '../../state/store';
import { ScenarioPackId, SosTriggerTag } from '../../types/domain';
import { BilingualScriptCard } from '../layout/BilingualScriptCard';
import { LiteralDetoxCard } from './LiteralDetoxCard';
import { ReflectionVault } from './ReflectionVault';
import { ScriptVault } from './ScriptVault';

export const DecodeView: React.FC = () => {
  const { state, dispatch, pendingRecordingsCount } = useAppState();
  const viewsLocale = getUiLocale(state.languageMode).views;
  const [subTab, setSubTab] = useState<'drills' | 'vault' | 'reflection'>('drills');
  const [packFilter, setPackFilter] = useState<ScenarioPackId | 'all'>('all');
  const [triggerChip, setTriggerChip] = useState<SosTriggerTag | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(ALL_SCENARIOS[0].id);
  const [pickedOptionId, setPickedOptionId] = useState<string | null>(null);

  const visibleScenarios = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SCENARIOS.filter((sc) => {
      if (triggerChip !== 'all' && sc.sosTag !== triggerChip) return false;
      if (packFilter !== 'all' && sc.pack !== packFilter) return false;
      if (!q) return true;
      return (
        sc.title.toLowerCase().includes(q) ||
        sc.literalQuote.toLowerCase().includes(q) ||
        sc.likelyState.toLowerCase().includes(q) ||
        sc.triggerContext.toLowerCase().includes(q)
      );
    });
  }, [packFilter, triggerChip, searchQuery]);

  const activeScenario =
    visibleScenarios.find((sc) => sc.id === selectedId) ?? visibleScenarios[0] ?? ALL_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setPickedOptionId(null);
  };

  const handleTriggerChipClick = (tag: SosTriggerTag) => {
    const next = triggerChip === tag ? 'all' : tag;
    setTriggerChip(next);
    setPackFilter('all');
    setPickedOptionId(null);
    if (next !== 'all') {
      const firstMatch = ALL_SCENARIOS.find((s) => s.sosTag === next);
      if (firstMatch) setSelectedId(firstMatch.id);
    }
  };

  const handlePackClick = (pack: ScenarioPackId | 'all') => {
    setPackFilter(pack);
    setTriggerChip('all');
    setPickedOptionId(null);
    if (pack !== 'all') {
      const firstMatch = ALL_SCENARIOS.find((s) => s.pack === pack);
      if (firstMatch) setSelectedId(firstMatch.id);
    }
  };

  const handlePickOption = (optionId: string) => {
    if (pickedOptionId) return;
    setPickedOptionId(optionId);
    dispatch({
      type: 'COMPLETE_SCENARIO',
      scenarioId: activeScenario.id,
      xp: activeScenario.xpReward,
    });
  };

  const handleNextUncompleted = () => {
    const pool = visibleScenarios.length > 0 ? visibleScenarios : ALL_SCENARIOS;
    const next =
      pool.find(
        (s) => s.id !== activeScenario.id && !state.gamification.completedScenarioIds.includes(s.id)
      ) ??
      ALL_SCENARIOS.find(
        (s) => s.id !== activeScenario.id && !state.gamification.completedScenarioIds.includes(s.id)
      ) ??
      pool[(pool.findIndex((s) => s.id === activeScenario.id) + 1) % pool.length];

    if (!visibleScenarios.some((s) => s.id === next.id)) {
      setPackFilter('all');
      setTriggerChip('all');
      setSearchQuery('');
    }
    handleSelectScenario(next.id);
  };

  const completedCount = state.gamification.completedScenarioIds.length;

  return (
    <div className="space-y-4">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold">{viewsLocale.decodeTitle}</h1>
          <p className="text-xs text-sand-muted dark:text-dusk-muted">
            Separate emotional velocity from literal truth using LEAP & DBT GIVE/FAST ({completedCount}/{ALL_SCENARIOS.length} trained).
          </p>
        </div>
        <div className="inline-flex rounded-xl border border-sand-border bg-sand-card p-1 text-xs dark:border-dusk-border dark:bg-dusk-card">
          <button
            type="button"
            onClick={() => setSubTab('drills')}
            className={`rounded-lg px-3 py-1.5 font-medium ${
              subTab === 'drills'
                ? 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
                : 'text-sand-muted dark:text-dusk-muted'
            }`}
          >
            Scenario Drills ({ALL_SCENARIOS.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('vault')}
            className={`rounded-lg px-3 py-1.5 font-medium ${
              subTab === 'vault'
                ? 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
                : 'text-sand-muted dark:text-dusk-muted'
            }`}
          >
            Script Vault
          </button>
          <button
            type="button"
            onClick={() => setSubTab('reflection')}
            className={`rounded-lg px-3 py-1.5 font-medium ${
              subTab === 'reflection'
                ? 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
                : 'text-sand-muted dark:text-dusk-muted'
            }`}
          >
            AI Reflection{pendingRecordingsCount > 0 ? ` (${pendingRecordingsCount})` : ''}
          </button>
        </div>
      </div>

      {subTab === 'vault' ? (
        <ScriptVault />
      ) : subTab === 'reflection' ? (
        <ReflectionVault />
      ) : (
        <>
          {/* Instant SOS Trigger Chips (<3 sec triage) */}
          <section className="rounded-2xl border border-sand-border bg-sand-card p-3.5 dark:border-dusk-border dark:bg-dusk-card">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-clay dark:text-clay-dark">
              <Zap className="h-3.5 w-3.5" />
              <span>Instant Situation Finder (&lt;3 sec)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SOS_TRIGGER_CHIPS.map((chip) => {
                const active = triggerChip === chip.tag;
                return (
                  <button
                    key={chip.tag}
                    type="button"
                    onClick={() => handleTriggerChipClick(chip.tag)}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-clay bg-clay text-white dark:border-clay-dark dark:bg-clay-dark dark:text-dusk-bg'
                        : 'border-sand-border bg-sand-bg/60 text-sand-text hover:border-clay/60 dark:border-dusk-border dark:bg-dusk-bg/50 dark:text-dusk-text'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Pack Filter + Search */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[200px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-sand-muted dark:text-dusk-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Uber, Fulano, Brazil, 11:30 PM, robot..."
                  className="w-full rounded-xl border border-sand-border bg-sand-card py-2 pl-9 pr-3 text-xs dark:border-dusk-border dark:bg-dusk-card"
                />
              </div>
              <button
                type="button"
                onClick={handleNextUncompleted}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border bg-sand-card px-3 py-2 text-xs font-semibold hover:border-sage dark:border-dusk-border dark:bg-dusk-card"
              >
                <span>Next Untrained</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handlePackClick('all')}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  packFilter === 'all' && triggerChip === 'all'
                    ? 'border-sage bg-sage-soft text-sage dark:border-sage-dark dark:bg-sage-darkSoft dark:text-sage-dark'
                    : 'border-sand-border bg-sand-card text-sand-muted dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted'
                }`}
              >
                All ({ALL_SCENARIOS.length})
              </button>
              {SCENARIO_PACK_META.map((pack) => (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => handlePackClick(pack.id)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    packFilter === pack.id
                      ? 'border-sage bg-sage-soft text-sage dark:border-sage-dark dark:bg-sage-darkSoft dark:text-sage-dark'
                      : 'border-sand-border bg-sand-card text-sand-muted dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted'
                  }`}
                >
                  {pack.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scenario Selector Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {visibleScenarios.map((sc, idx) => {
              const isDone = state.gamification.completedScenarioIds.includes(sc.id);
              const isActive = sc.id === activeScenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(sc.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium ${
                    isActive
                      ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                      : 'border-sand-border bg-sand-card text-sand-text hover:bg-sand-subtle/50 dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-text'
                  }`}
                >
                  {isDone && <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>
                    #{idx + 1} {sc.title.slice(0, 26)}
                    {sc.title.length > 26 ? '…' : ''}
                  </span>
                </button>
              );
            })}
            {visibleScenarios.length === 0 && (
              <p className="text-xs text-sand-muted dark:text-dusk-muted">
                No scenarios match that filter. Clear search or tap All.
              </p>
            )}
          </div>

          {/* Active Scenario Card */}
          {visibleScenarios.length > 0 && (
            <section className="space-y-4 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-slatecalm-soft px-2 py-0.5 text-[11px] font-semibold text-slatecalm dark:bg-slatecalm-darkSoft dark:text-slatecalm-dark">
                    {activeScenario.likelyState}
                  </span>
                  {activeScenario.frameworks.map((fw) => (
                    <span
                      key={fw}
                      className="rounded-md bg-sand-subtle px-2 py-0.5 text-[11px] font-medium text-sand-muted dark:bg-dusk-subtle dark:text-dusk-muted"
                    >
                      {fw}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage dark:text-sage-dark">
                  <Sparkles className="h-3.5 w-3.5" />+{activeScenario.xpReward} XP
                </span>
              </div>

              <div>
                <h2 className="text-base font-semibold">{activeScenario.title}</h2>
                <p className="mt-1 text-xs text-sand-muted dark:text-dusk-muted">
                  <strong>Context:</strong> {activeScenario.triggerContext}
                </p>
              </div>

              {/* Trigger Quote */}
              <div className="rounded-xl border border-clay/30 bg-clay-soft/45 p-4 dark:border-clay-dark/30 dark:bg-clay-darkSoft/45">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-clay dark:text-clay-dark">
                  What Was Said Literally
                </p>
                <p className="mt-1 text-sm font-medium leading-relaxed">{activeScenario.literalQuote}</p>
              </div>

              {/* Choices */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                  Choose Your Response
                </p>
                {activeScenario.options.map((opt) => {
                  const isPicked = pickedOptionId === opt.id;
                  const revealed = Boolean(pickedOptionId);
                  let borderStyle =
                    'border-sand-border bg-sand-bg/50 hover:border-sage dark:border-dusk-border dark:bg-dusk-bg/40 dark:hover:border-sage-dark';

                  if (revealed) {
                    if (opt.quality === 'best') {
                      borderStyle =
                        'border-sage bg-sage-soft/55 dark:border-sage-dark dark:bg-sage-darkSoft/55';
                    } else if (isPicked) {
                      borderStyle =
                        'border-clay bg-clay-soft/55 dark:border-clay-dark dark:bg-clay-darkSoft/55';
                    } else {
                      borderStyle = 'border-sand-border/60 opacity-75 dark:border-dusk-border/60';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => handlePickOption(opt.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors ${borderStyle}`}
                    >
                      <p className="text-sm font-medium">{opt.label}</p>
                      {revealed && (
                        <p className="mt-2 border-t border-sand-border/60 pt-2 text-xs leading-relaxed text-sand-muted dark:border-dusk-border/60 dark:text-dusk-muted">
                          <strong className="uppercase">
                            {opt.quality === 'best'
                              ? 'Optimal Bridge'
                              : opt.quality === 'partial'
                                ? 'Partial / Costly'
                                : 'Literal / Burnout Trap'}
                            :
                          </strong>{' '}
                          {opt.explanation}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Full Decoder Breakdown + Boundary Fallback + Literal Detox */}
              {pickedOptionId && (
                <div className="space-y-3.5 border-t border-sand-border pt-4 dark:border-dusk-border">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
                    Literal-to-Emotional Breakdown
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-sand-subtle/70 p-3.5 dark:bg-dusk-subtle">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                        What Her Nervous System Is Experiencing
                      </p>
                      <p className="mt-1 text-xs leading-relaxed">{activeScenario.nervousSystemReality}</p>
                    </div>
                    <div className="rounded-xl bg-sage-soft/55 p-3.5 dark:bg-sage-darkSoft/55">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
                        Factual Reality Anchor for You
                      </p>
                      <p className="mt-1 text-xs leading-relaxed">{activeScenario.factualRealityCheck}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-clay/30 bg-clay-soft/35 p-3.5 dark:border-clay-dark/30 dark:bg-clay-darkSoft/35">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-clay dark:text-clay-dark">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      Autistic Literal Trap (Avoid JADE)
                    </p>
                    <p className="mt-1 text-xs leading-relaxed">{activeScenario.literalTrapWarning}</p>
                  </div>

                  <BilingualScriptCard
                    label="Optimal Response Script (LEAP + DBT GIVE/FAST)"
                    script={activeScenario.script}
                  />

                  <BilingualScriptCard
                    label="Escalation Exit Fallback (If She Keeps Pushing)"
                    script={activeScenario.boundaryFallback}
                  />

                  <LiteralDetoxCard
                    sourceKey={activeScenario.id}
                    quote={activeScenario.literalQuote}
                    items={activeScenario.detoxChecklist}
                    anchorSummary={activeScenario.factualRealityCheck}
                  />

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextUncompleted}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-4 py-2 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
                    >
                      <span>Next Scenario</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
};
