import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Dices,
  Plus,
  Search,
  Star,
} from 'lucide-react';
import { SEED_QUESTS } from '../../data/seedQuests';
import { getUiLocale } from '../../engine/bilingualEngine';
import {
  getEffectiveSensoryCost,
  getEffectiveTimeBucket,
  isRecommendedForToday,
  mergeCatalogById,
} from '../../engine/questFilter';
import { getTodayIso } from '../../engine/storage';
import { computeBatteryPct } from '../../greenZone/readinessGate';
import { useAppState } from '../../state/store';
import {
  LocationContext,
  QuestAudience,
  SensoryCost,
  TimeBucket,
} from '../../types/domain';
import { BilingualScriptCard } from '../layout/BilingualScriptCard';
import { CustomQuestModal } from './CustomQuestModal';

const LOC_LABELS: Record<LocationContext | 'all', { en: string; ptBr: string }> = {
  all: { en: 'All Places', ptBr: 'Todos Lugares' },
  us_home: { en: 'US Home', ptBr: 'EUA Casa' },
  brazil_visit: { en: 'Brazil Visit', ptBr: 'Brasil' },
  long_distance: { en: 'Long-Distance', ptBr: 'Distância' },
};

const AUDIENCE_LABELS: Record<QuestAudience | 'all', { en: string; ptBr: string }> = {
  all: { en: 'All', ptBr: 'Todos' },
  touch_free_affection: { en: 'Solo Care for Her', ptBr: 'Cuidado Sem Toque' },
  outing_couple: { en: 'Couple Micro-Escape', ptBr: 'Casal (Sem Sair de Casa / R$0)' },
  outing_kids: { en: 'Outing with 3 Kids', ptBr: 'Passeio c/ 3 Filhos' },
  autistic_recharge: { en: 'My Autistic Recharge', ptBr: 'Minha Recarga Autista' },
};

const TIME_LABELS: Record<TimeBucket | 'all', { en: string; ptBr: string }> = {
  all: { en: 'Any Time', ptBr: 'Qualquer Tempo' },
  '5m': { en: '5 Min', ptBr: '5 Min' },
  '15_30m': { en: '15–30 Min', ptBr: '15–30 Min' },
  '1_2h': { en: '1–2 Hours', ptBr: '1–2 Horas' },
};

export const CareView: React.FC = () => {
  const { state, dispatch } = useAppState();
  const isPtUi = state.languageMode === 'pt_all';
  const viewsLocale = getUiLocale(state.languageMode).views;

  const [locFilter, setLocFilter] = useState<LocationContext | 'all'>(state.locationContext);
  const [audFilter, setAudFilter] = useState<QuestAudience | 'all'>('all');
  const [timeFilter, setTimeFilter] = useState<TimeBucket | 'all'>('all');
  const [sensoryFilter, setSensoryFilter] = useState<'all' | 'low_safe' | 'standard'>('all');
  const [radarOnly, setRadarOnly] = useState(false);
  const [favOnly, setFavOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showCustomModal, setShowCustomModal] = useState(false);

  // Sync location filter when user switches global context in top bar
  useEffect(() => {
    setLocFilter(state.locationContext);
  }, [state.locationContext]);

  const todayIso = getTodayIso();
  const todayEntry = state.radarHistory[todayIso] ?? null;
  const batteryPct = computeBatteryPct(state.battery);

  const allQuests = useMemo(
    () => mergeCatalogById(state.customQuests, SEED_QUESTS),
    [state.customQuests]
  );

  const radarRecommendedCount = useMemo(
    () => allQuests.filter((q) => isRecommendedForToday(q, todayEntry, batteryPct)).length,
    [allQuests, todayEntry, batteryPct]
  );

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allQuests.filter((q) => {
      if (locFilter !== 'all' && q.location !== locFilter && q.location !== 'any') return false;
      if (audFilter !== 'all' && q.audience !== audFilter) return false;
      if (timeFilter !== 'all' && getEffectiveTimeBucket(q) !== timeFilter) return false;

      const sCost: SensoryCost = getEffectiveSensoryCost(q);
      if (sensoryFilter === 'low_safe' && sCost !== 'low') return false;
      if (sensoryFilter === 'standard' && sCost === 'high' && batteryPct < 50) return false;

      if (radarOnly && !isRecommendedForToday(q, todayEntry, batteryPct)) return false;
      if (favOnly && !state.favoriteQuestIds.includes(q.id)) return false;

      if (query) {
        const hay = `${q.title} ${q.whyItWorks} ${q.executiveChecklist.join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [
    allQuests,
    locFilter,
    audFilter,
    timeFilter,
    sensoryFilter,
    radarOnly,
    favOnly,
    searchQuery,
    todayEntry,
    batteryPct,
    state.favoriteQuestIds,
  ]);

  const handlePickRandom = () => {
    if (filtered.length === 0) return;
    const pick = filtered[Math.floor(Math.random() * filtered.length)];
    setExpandedId(pick.id);
  };

  const sensoryLabel = (cost: SensoryCost) =>
    cost === 'low'
      ? isPtUi
        ? 'Sensorial: Baixo'
        : 'Sensory: Low'
      : cost === 'medium'
        ? isPtUi
          ? 'Sensorial: Médio'
          : 'Sensory: Med'
        : isPtUi
          ? 'Sensorial: Alto'
          : 'Sensory: High';

  return (
    <div className="space-y-4">
      {/* Core Design Principle Banner */}
      <section className="rounded-2xl border border-sage/35 bg-sage-soft/45 p-4 dark:border-sage-dark/35 dark:bg-sage-darkSoft/45">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold">
              {viewsLocale.careTitle} ({allQuests.length})
            </h1>
            <p className="mt-0.5 text-xs text-sand-muted dark:text-dusk-muted">
              {viewsLocale.careSub}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePickRandom}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border bg-sand-card px-3 py-1.5 text-xs font-semibold hover:border-sage dark:border-dusk-border dark:bg-dusk-card"
            >
              <Dices className="h-3.5 w-3.5 text-sage dark:text-sage-dark" />
              <span>{isPtUi ? 'Sortear 1' : 'Pick 1 For Me'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCustomModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3 py-1.5 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{isPtUi ? 'Adicionar' : 'Add Custom'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Low-Clutter Filter Chips */}
      <section className="space-y-3 rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card">
        {/* Row 1: Radar Highlight + Search + Location */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRadarOnly((r) => !r)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              radarOnly
                ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                : 'border-sage/40 bg-sage-soft/50 text-sage hover:border-sage dark:border-sage-dark/40 dark:bg-sage-darkSoft/50 dark:text-sage-dark'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>
              {isPtUi
                ? `Recomendado pro Radar de Hoje (${radarRecommendedCount})`
                : `Recommended for Today's Radar (${radarRecommendedCount})`}
            </span>
          </button>

          <div className="relative min-w-[180px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-2 h-3.5 w-3.5 text-sand-muted dark:text-dusk-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isPtUi ? 'Buscar pipoca, SESC, varanda...' : 'Search pipoca, SESC, boteco...'}
              className="w-full rounded-xl border border-sand-border bg-sand-bg/60 py-1.5 pl-8 pr-3 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
            />
          </div>

          <button
            type="button"
            onClick={() => setFavOnly((f) => !f)}
            className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-medium ${
              favOnly
                ? 'border-clay bg-clay-soft text-clay dark:border-clay-dark dark:bg-clay-darkSoft dark:text-clay-dark'
                : 'border-sand-border bg-sand-bg/50 text-sand-muted dark:border-dusk-border dark:bg-dusk-bg/40 dark:text-dusk-muted'
            }`}
          >
            <Star className="h-3.5 w-3.5" />
            <span>{isPtUi ? 'Favoritos' : 'Favorites'}</span>
          </button>
        </div>

        {/* Row 2: Audience */}
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              'all',
              'touch_free_affection',
              'outing_couple',
              'outing_kids',
              'autistic_recharge',
            ] as const
          ).map((aud) => (
            <button
              key={aud}
              type="button"
              onClick={() => setAudFilter(aud)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
                audFilter === aud
                  ? 'border-sage bg-sage-soft text-sage dark:border-sage-dark dark:bg-sage-darkSoft dark:text-sage-dark'
                  : 'border-sand-border bg-sand-bg/50 text-sand-muted dark:border-dusk-border dark:bg-dusk-bg/40 dark:text-dusk-muted'
              }`}
            >
              {isPtUi ? AUDIENCE_LABELS[aud].ptBr : AUDIENCE_LABELS[aud].en}
            </button>
          ))}
        </div>

        {/* Row 3: Time Required + Sensory Battery + Location */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', '5m', '15_30m', '1_2h'] as const).map((tb) => (
            <button
              key={tb}
              type="button"
              onClick={() => setTimeFilter(tb)}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                timeFilter === tb
                  ? 'border-slatecalm bg-slatecalm-soft text-slatecalm dark:border-slatecalm-dark dark:bg-slatecalm-darkSoft dark:text-slatecalm-dark'
                  : 'border-sand-border bg-sand-bg/50 text-sand-muted dark:border-dusk-border dark:bg-dusk-bg/40 dark:text-dusk-muted'
              }`}
            >
              {isPtUi ? TIME_LABELS[tb].ptBr : TIME_LABELS[tb].en}
            </button>
          ))}

          <span className="mx-0.5 text-sand-border dark:text-dusk-border">|</span>

          {(
            [
              { id: 'all', en: 'Any Battery', ptBr: 'Qualquer Bateria' },
              { id: 'low_safe', en: 'Low Energy Safe', ptBr: 'Leve (Baixo Sensorial)' },
              { id: 'standard', en: 'Standard', ptBr: 'Padrão' },
            ] as const
          ).map((sb) => (
            <button
              key={sb.id}
              type="button"
              onClick={() => setSensoryFilter(sb.id)}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                sensoryFilter === sb.id
                  ? 'border-sage bg-sage-soft text-sage dark:border-sage-dark dark:bg-sage-darkSoft dark:text-sage-dark'
                  : 'border-sand-border bg-sand-bg/50 text-sand-muted dark:border-dusk-border dark:bg-dusk-bg/40 dark:text-dusk-muted'
              }`}
            >
              {isPtUi ? sb.ptBr : sb.en}
            </button>
          ))}

          <span className="mx-0.5 text-sand-border dark:text-dusk-border">|</span>

          {(['us_home', 'brazil_visit', 'long_distance', 'all'] as const).map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => setLocFilter(loc)}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                locFilter === loc
                  ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                  : 'border-sand-border bg-sand-bg/50 text-sand-muted dark:border-dusk-border dark:bg-dusk-bg/40 dark:text-dusk-muted'
              }`}
            >
              {isPtUi ? LOC_LABELS[loc].ptBr : LOC_LABELS[loc].en}
            </button>
          ))}
        </div>

        <p className="text-[11px] text-sand-muted dark:text-dusk-muted">
          Showing <strong>{filtered.length}</strong> of {allQuests.length} R$0 / $0 activities
          {batteryPct < 50 ? ' · Your Autistic Battery is below 50% (high-sensory outings filtered out in Radar mode).' : ''}
        </p>
      </section>

      {/* Quests List */}
      <section className="space-y-3">
        {filtered.map((q) => {
          const isExpanded = expandedId === q.id;
          const isFav = state.favoriteQuestIds.includes(q.id);
          const isDoneToday = state.gamification.completedQuestIdsToday.includes(q.id);
          const checks = state.checklistProgress[q.id] ?? {};
          const checkedCount = q.executiveChecklist.filter((_, idx) => checks[idx]).length;
          const sCost = getEffectiveSensoryCost(q);
          const isRadarMatch = isRecommendedForToday(q, todayEntry, batteryPct);

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card"
            >
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : q.id)}
                  className="flex-1 text-left"
                >
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-sand-muted dark:text-dusk-muted">
                    <span className="rounded-md bg-sand-subtle px-2 py-0.5 dark:bg-dusk-subtle">
                      {q.location === 'any'
                        ? isPtUi
                          ? 'Qualquer Lugar'
                          : 'Any Place'
                        : isPtUi
                          ? LOC_LABELS[q.location].ptBr
                          : LOC_LABELS[q.location].en}
                    </span>
                    <span className="rounded-md bg-sand-subtle px-2 py-0.5 dark:bg-dusk-subtle">
                      {isPtUi ? AUDIENCE_LABELS[q.audience].ptBr : AUDIENCE_LABELS[q.audience].en}
                    </span>
                    <span className="rounded-md bg-sage-soft/70 px-2 py-0.5 text-sage dark:bg-sage-darkSoft/70 dark:text-sage-dark">
                      {q.durationLabel}
                    </span>
                    <span
                      className={`rounded-md px-2 py-0.5 ${
                        sCost === 'high'
                          ? 'bg-clay-soft text-clay dark:bg-clay-darkSoft dark:text-clay-dark'
                          : 'bg-slatecalm-soft/70 text-slatecalm dark:bg-slatecalm-darkSoft/70 dark:text-slatecalm-dark'
                      }`}
                    >
                      {sensoryLabel(sCost)}
                    </span>
                    {isRadarMatch && todayEntry && (
                      <span className="rounded-md bg-sage-soft px-2 py-0.5 font-semibold text-sage dark:bg-sage-darkSoft dark:text-sage-dark">
                        {isPtUi ? 'Combina com Hoje' : 'Radar Match'}
                      </span>
                    )}
                    {q.isCustom && (
                      <span className="rounded-md bg-slatecalm-soft px-2 py-0.5 text-slatecalm dark:bg-slatecalm-darkSoft dark:text-slatecalm-dark">
                        Custom
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1.5 text-sm font-semibold sm:text-base">{q.title}</h2>
                  <p className="mt-1 text-xs text-sand-muted dark:text-dusk-muted">{q.whyItWorks}</p>
                </button>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'TOGGLE_FAVORITE_QUEST', questId: q.id })}
                    className="rounded-lg p-1.5 text-sand-muted hover:text-sand-text dark:text-dusk-muted"
                    aria-label="Favorite quest"
                  >
                    <Star
                      className={`h-4 w-4 ${isFav ? 'fill-clay text-clay dark:fill-clay-dark dark:text-clay-dark' : ''}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : q.id)}
                    className="rounded-lg p-1.5 text-sand-muted hover:text-sand-text dark:text-dusk-muted"
                    aria-label={isExpanded ? 'Collapse quest' : 'Expand quest'}
                  >
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-4 space-y-3 border-t border-sand-border pt-3.5 dark:border-dusk-border">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
                      <span>
                        {isPtUi
                          ? 'Seu Checklist Silencioso de Preparo (100% Você)'
                          : 'Your 100% Husband-Led Silent Prep Checklist'}
                      </span>
                      <span>
                        {checkedCount}/{q.executiveChecklist.length}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {q.executiveChecklist.map((step, idx) => {
                        const checked = Boolean(checks[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              dispatch({ type: 'TOGGLE_CHECKLIST_ITEM', questId: q.id, index: idx })
                            }
                            className="flex w-full items-start gap-2.5 rounded-xl border border-sand-border/80 bg-sand-bg/60 p-2.5 text-left text-xs dark:border-dusk-border/80 dark:bg-dusk-bg/50"
                          >
                            {checked ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage dark:text-sage-dark" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-sand-muted dark:text-dusk-muted" />
                            )}
                            <span className={checked ? 'line-through opacity-60' : ''}>{step}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {q.verbalScript && (
                    <BilingualScriptCard label="Touch-Free Invite / Care Script" script={q.verbalScript} />
                  )}

                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={isDoneToday}
                      onClick={() =>
                        dispatch({
                          type: 'COMPLETE_QUEST',
                          questId: q.id,
                          skill: q.audience === 'autistic_recharge' ? 'sensory' : 'care',
                        })
                      }
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold ${
                        isDoneToday
                          ? 'bg-sage-soft text-sage dark:bg-sage-darkSoft dark:text-sage-dark'
                          : 'bg-sage text-white hover:opacity-95 dark:bg-sage-dark dark:text-dusk-bg'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>
                        {isDoneToday
                          ? isPtUi
                            ? 'Concluído Hoje'
                            : 'Completed Today'
                          : isPtUi
                            ? 'Marcar Concluído (+25 XP)'
                            : 'Mark Quest Complete (+25 XP)'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <p className="rounded-2xl border border-sand-border bg-sand-card p-6 text-center text-sm text-sand-muted dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted">
            No quests match those filters. Try switching to “All Places” or clearing filters.
          </p>
        )}
      </section>

      {showCustomModal && <CustomQuestModal onClose={() => setShowCustomModal(false)} />}
    </div>
  );
};
