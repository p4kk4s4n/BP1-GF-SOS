import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BatteryCharging,
  BookmarkCheck,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Edit3,
  ListChecks,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { applyVocative, getUiLocale } from '../engine/bilingualEngine';
import { getTodayIso } from '../engine/storage';
import { useAppState } from '../state/store';
import { BilingualScriptCard } from '../components/layout/BilingualScriptCard';
import { GREEN_ZONE_BLUEPRINTS } from './greenZoneTemplates';
import { GreenZoneBlueprint, GreenZoneDraft, PivotBranchKey, ReflectionOutcome } from './greenZoneTypes';
import { estimateSpokenTiming, lintConversationDraft } from './phraseLinter';
import { assessGreenZoneReadiness } from './readinessGate';

const PIVOT_LABELS: Record<PivotBranchKey, { en: string; ptBr: string }> = {
  rsd_shame: { en: 'Branch 1 · RSD Tears / Shame Spiral', ptBr: 'Desvio 1 · Choro / Espiral de Culpa (RSD)' },
  adhd_jump: { en: 'Branch 2 · ADHD Topic Jump / Past Grievance', ptBr: 'Desvio 2 · Pulo de Assunto / Queixa Antiga' },
  irritability_spike: { en: 'Branch 3 · Sudden Irritability Spike (Exit)', ptBr: 'Desvio 3 · Irritação Súbita (Saída Calma)' },
  collaborative_yes: { en: 'Branch 4 · Collaborative Yes (Lock & Stop)', ptBr: 'Desvio 4 · Sim Colaborativo (Fechar e Parar)' },
};

export const GreenZonePlannerView: React.FC = () => {
  const { state, dispatch, setActiveTab, setIsSosOpen } = useAppState();
  const locale = getUiLocale(state.languageMode);
  const t = locale.planner;
  const isPtUi = state.languageMode === 'pt_all';

  const todayIso = getTodayIso();
  const todayEntry = state.radarHistory[todayIso] ?? null;
  const readiness = assessGreenZoneReadiness(todayEntry, state.battery);

  const [subTab, setSubTab] = useState<'blueprints' | 'builder' | 'queue'>('blueprints');
  const [preFlight, setPreFlight] = useState<[boolean, boolean, boolean]>([
    readiness.isBatteryReady,
    false,
    false,
  ]);

  // Blueprint state
  const [selectedBpId, setSelectedBpId] = useState<string>(GREEN_ZONE_BLUEPRINTS[0].id);
  const [glanceMode, setGlanceMode] = useState(false);
  const [openPivots, setOpenPivots] = useState<Record<string, boolean>>({
    rsd_shame: true,
    adhd_jump: false,
    irritability_spike: false,
    collaborative_yes: false,
  });

  // Builder state
  const [editingDraftId, setEditingDraftId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('Weekend Energy & Sleep Agreement');
  const [draftLang, setDraftLang] = useState<'ptBr' | 'en'>(
    state.languageMode === 'en_all' ? 'en' : 'ptBr'
  );
  const [warmAnchor, setWarmAnchor] = useState('');
  const [observation, setObservation] = useState('');
  const [proposal, setProposal] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [builderGlance, setBuilderGlance] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  // Reflection state
  const [refTopic, setRefTopic] = useState(GREEN_ZONE_BLUEPRINTS[0].title);
  const [refOutcome, setRefOutcome] = useState<ReflectionOutcome>('smooth');
  const [refNote, setRefNote] = useState('');
  const [refSaved, setRefSaved] = useState(false);

  const selectedBp =
    GREEN_ZONE_BLUEPRINTS.find((b) => b.id === selectedBpId) ?? GREEN_ZONE_BLUEPRINTS[0];

  const combinedBpScript = useMemo(
    () => ({
      en: `${selectedBp.steps.warmAnchor.en} ${selectedBp.steps.observation.en} ${selectedBp.steps.proposal.en} ${selectedBp.steps.checkIn.en}`,
      ptBr: `${selectedBp.steps.warmAnchor.ptBr} ${selectedBp.steps.observation.ptBr} ${selectedBp.steps.proposal.ptBr} ${selectedBp.steps.checkIn.ptBr}`,
      toneCue: selectedBp.toneCue,
      literalBridgeNote: selectedBp.literalBridgeNote,
    }),
    [selectedBp]
  );

  const combinedDraftText = [warmAnchor, observation, proposal, checkIn]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' ');
  const timing = estimateSpokenTiming(combinedDraftText);
  const lintMatches = useMemo(() => lintConversationDraft(combinedDraftText), [combinedDraftText]);

  const loadBlueprintIntoBuilder = (bp: GreenZoneBlueprint) => {
    const lang = state.languageMode === 'en_all' ? 'en' : 'ptBr';
    setEditingDraftId(null);
    setDraftLang(lang);
    setDraftTitle(lang === 'ptBr' ? bp.titlePtBr : bp.title);
    setWarmAnchor(applyVocative(bp.steps.warmAnchor[lang], state.vocativeMode, state.customVocative, lang));
    setObservation(applyVocative(bp.steps.observation[lang], state.vocativeMode, state.customVocative, lang));
    setProposal(applyVocative(bp.steps.proposal[lang], state.vocativeMode, state.customVocative, lang));
    setCheckIn(applyVocative(bp.steps.checkIn[lang], state.vocativeMode, state.customVocative, lang));
    setSubTab('builder');
  };

  const loadDraftIntoBuilder = (draft: GreenZoneDraft) => {
    setEditingDraftId(draft.id);
    setDraftTitle(draft.title);
    setDraftLang(draft.draftLang);
    setWarmAnchor(draft.warmAnchor);
    setObservation(draft.observation);
    setProposal(draft.proposal);
    setCheckIn(draft.checkIn);
    setSubTab('builder');
  };

  const handleSaveDraft = (queueNow: boolean) => {
    if (!draftTitle.trim() || !combinedDraftText.trim()) return;
    const kw = (txt: string, fallback: string) =>
      txt.trim().split(/\s+/).slice(0, 6).join(' ') || fallback;

    const draft: GreenZoneDraft = {
      id: editingDraftId ?? `gzd-${Date.now()}`,
      title: draftTitle.trim(),
      warmAnchor: warmAnchor.trim(),
      observation: observation.trim(),
      proposal: proposal.trim(),
      checkIn: checkIn.trim(),
      draftLang,
      queuedForGreenZone: queueNow,
      updatedAt: todayIso,
      glanceKeywords: [
        kw(warmAnchor, 'Team anchor'),
        kw(observation, 'Shared constraint'),
        kw(proposal, 'Clear boundary'),
      ],
    };
    dispatch({ type: 'SAVE_GREEN_ZONE_DRAFT', draft });
    setEditingDraftId(draft.id);
    setSavedNotice(
      queueNow
        ? isPtUi
          ? 'Salvo e colocado na fila da Zona Verde!'
          : 'Saved & queued for next Green Zone!'
        : isPtUi
          ? 'Rascunho salvo!'
          : 'Draft saved!'
    );
    window.setTimeout(() => setSavedNotice(''), 2200);
  };

  const handleApplyRewrite = (matchedPhrase: string, replacement: string) => {
    const regex = new RegExp(matchedPhrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    if (regex.test(warmAnchor)) setWarmAnchor((v) => v.replace(regex, replacement));
    else if (regex.test(observation)) setObservation((v) => v.replace(regex, replacement));
    else if (regex.test(proposal)) setProposal((v) => v.replace(regex, replacement));
    else if (regex.test(checkIn)) setCheckIn((v) => v.replace(regex, replacement));
  };

  const handleLogReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!refTopic.trim()) return;
    dispatch({
      type: 'ADD_GREEN_ZONE_REFLECTION',
      reflection: {
        id: `gzr-${Date.now()}`,
        topicTitle: refTopic.trim(),
        outcome: refOutcome,
        note: refNote.trim(),
        dateIso: todayIso,
      },
    });
    setRefNote('');
    setRefSaved(true);
    window.setTimeout(() => setRefSaved(false), 2400);
  };

  const gateStyle =
    readiness.herStatus === 'green'
      ? 'border-sage/45 bg-sage-soft/45 dark:border-sage-dark/45 dark:bg-sage-darkSoft/45'
      : readiness.herStatus === 'red_hold'
        ? 'border-clay/50 bg-clay-soft/50 dark:border-clay-dark/50 dark:bg-clay-darkSoft/50'
        : 'border-sand-border bg-sand-subtle/75 dark:border-dusk-border dark:bg-dusk-subtle/75';

  return (
    <div className="space-y-5">
      {/* Header + Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold">{t.title}</h1>
          <p className="text-xs text-sand-muted dark:text-dusk-muted">{t.subtitle}</p>
        </div>
        <div className="inline-flex rounded-xl border border-sand-border bg-sand-card p-1 text-xs dark:border-dusk-border dark:bg-dusk-card">
          {(['blueprints', 'builder', 'queue'] as const).map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              onClick={() => setSubTab(tabKey)}
              className={`rounded-lg px-3 py-1.5 font-medium ${
                subTab === tabKey
                  ? 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
                  : 'text-sand-muted dark:text-dusk-muted'
              }`}
            >
              {tabKey === 'queue'
                ? `${t.tabs.queue} (${state.greenZoneDrafts.length})`
                : t.tabs[tabKey]}
            </button>
          ))}
        </div>
      </div>

      {/* Dual-Nervous-System Readiness Gate */}
      <section className={`rounded-2xl border p-4 sm:p-5 ${gateStyle}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            {readiness.herStatus === 'green' ? (
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-sage dark:text-sage-dark" />
            ) : (
              <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-clay dark:text-clay-dark" />
            )}
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                {t.readinessTitle}
              </span>
              <h2 className="mt-0.5 text-base font-semibold">
                {isPtUi ? readiness.headlinePtBr : readiness.headlineEn}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-sand-muted dark:text-dusk-muted">
                {isPtUi ? readiness.detailPtBr : readiness.detailEn}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border bg-sand-card px-2.5 py-1.5 text-xs font-semibold dark:border-dusk-border dark:bg-dusk-card">
              <BatteryCharging className="h-3.5 w-3.5 text-sage dark:text-sage-dark" />
              <span>
                {t.batteryLabel}: {readiness.batteryPct}%
              </span>
            </span>
            {!todayEntry && (
              <button
                type="button"
                onClick={() => setActiveTab('radar')}
                className="rounded-xl bg-sage px-3 py-1.5 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
              >
                Radar
              </button>
            )}
          </div>
        </div>

        {/* 3-Item Autistic Pre-Flight Check */}
        <div className="mt-3.5 border-t border-sand-border/70 pt-3 dark:border-dusk-border/70">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
            {t.preflightTitle}
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {[
              { idx: 0 as const, label: `${t.preflightBattery} (${readiness.batteryPct}%)` },
              { idx: 1 as const, label: t.preflightKids },
              { idx: 2 as const, label: t.preflightHardStop },
            ].map((item) => (
              <button
                key={item.idx}
                type="button"
                onClick={() =>
                  setPreFlight((prev) => {
                    const next: [boolean, boolean, boolean] = [...prev] as [boolean, boolean, boolean];
                    next[item.idx] = !next[item.idx];
                    return next;
                  })
                }
                className="flex items-start gap-2 rounded-xl border border-sand-border/80 bg-sand-card/85 p-2.5 text-left text-xs dark:border-dusk-border/80 dark:bg-dusk-card/85"
              >
                {preFlight[item.idx] ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage dark:text-sage-dark" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-sand-muted dark:text-dusk-muted" />
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SUB-TAB 1: 12 BLUEPRINTS */}
      {subTab === 'blueprints' && (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {GREEN_ZONE_BLUEPRINTS.map((bp, idx) => {
              const active = bp.id === selectedBp.id;
              const label = isPtUi ? bp.titlePtBr : bp.title;
              return (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => {
                    setSelectedBpId(bp.id);
                    setGlanceMode(false);
                  }}
                  className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-medium ${
                    active
                      ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                      : 'border-sand-border bg-sand-card text-sand-text hover:bg-sand-subtle/50 dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-text'
                  }`}
                >
                  #{idx + 1} {label.slice(0, 28)}
                  {label.length > 28 ? '…' : ''}
                </button>
              );
            })}
          </div>

          <section className="space-y-4 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-md bg-sage-soft px-2 py-0.5 text-[11px] font-semibold text-sage dark:bg-sage-darkSoft dark:text-sage-dark">
                  {selectedBp.categoryTag}
                </span>
                <h2 className="mt-1.5 text-base font-semibold">
                  {isPtUi ? selectedBp.titlePtBr : selectedBp.title}
                </h2>
                <p className="mt-1 text-xs text-sand-muted dark:text-dusk-muted">
                  {selectedBp.whyThisWorks}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGlanceMode((g) => !g)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border bg-sand-bg/70 px-3 py-1.5 text-xs font-medium hover:border-sage dark:border-dusk-border dark:bg-dusk-bg/50"
                >
                  <ListChecks className="h-3.5 w-3.5 text-sage dark:text-sage-dark" />
                  <span>{glanceMode ? t.glanceClose : t.glanceToggle}</span>
                </button>
                <button
                  type="button"
                  onClick={() => loadBlueprintIntoBuilder(selectedBp)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3 py-1.5 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>{t.loadInBuilder}</span>
                </button>
              </div>
            </div>

            {glanceMode ? (
              <div className="rounded-xl border border-sage/35 bg-sage-soft/45 p-4 dark:border-sage-dark/35 dark:bg-sage-darkSoft/45">
                <p className="text-xs font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
                  {isPtUi
                    ? 'Cartão Rápido de 10 Segundos (Fale Natural, Sem Ler)'
                    : '10-Second Pocket Glance (Speak Naturally, Not Robotic)'}
                </p>
                <ul className="mt-2 space-y-1.5 text-sm font-medium">
                  {(isPtUi ? selectedBp.glanceBulletsPtBr : selectedBp.glanceBullets).map(
                    (bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-bold text-sage dark:text-sage-dark">•</span>
                        <span>{bullet}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ) : (
              <BilingualScriptCard
                label={
                  isPtUi
                    ? 'Abertura na Zona Verde (45 Segundos · LEAP)'
                    : '45-Second Green-Zone Opener (DEAR MAN + LEAP)'
                }
                script={combinedBpScript}
              />
            )}

            {/* 4 Expandable "What If She Pivots?" Cards */}
            <div className="space-y-2.5 border-t border-sand-border pt-4 dark:border-dusk-border">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                {t.pivotsTitle}
              </h3>
              {selectedBp.pivots.map((pivot) => {
                const isOpen = Boolean(openPivots[pivot.key]);
                const lbl = PIVOT_LABELS[pivot.key];
                return (
                  <div
                    key={pivot.key}
                    className="rounded-xl border border-sand-border bg-sand-bg/50 dark:border-dusk-border dark:bg-dusk-bg/40"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenPivots((p) => ({ ...p, [pivot.key]: !p[pivot.key] }))
                      }
                      className="flex w-full items-center justify-between gap-2 p-3 text-left text-xs font-semibold"
                    >
                      <span>{isPtUi ? lbl.ptBr : lbl.en}</span>
                      {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                    {isOpen && (
                      <div className="space-y-2.5 border-t border-sand-border/70 p-3 dark:border-dusk-border/70">
                        <p className="text-xs italic text-sand-muted dark:text-dusk-muted">
                          {isPtUi ? pivot.triggerQuote.ptBr : pivot.triggerQuote.en}
                        </p>
                        <BilingualScriptCard
                          label={isPtUi ? 'Resposta para o Desvio' : 'Pivot Response'}
                          script={pivot.response}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-sand-muted dark:text-dusk-muted">
                          <span>{pivot.coachingTip}</span>
                          {pivot.key === 'irritability_spike' && (
                            <button
                              type="button"
                              onClick={() => setIsSosOpen(true)}
                              className="inline-flex items-center gap-1 rounded-lg bg-clay px-2.5 py-1 text-xs font-semibold text-white dark:bg-clay-dark dark:text-dusk-bg"
                            >
                              <ShieldAlert className="h-3.5 w-3.5" />
                              <span>{t.openSos}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 2: 45-SECOND SCRIPT BUILDER & LANDMINE LINTER */}
      {subTab === 'builder' && (
        <section className="space-y-4 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold">{t.builderTitle}</h2>
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-semibold ${
                timing.overLimit
                  ? 'bg-clay-soft text-clay dark:bg-clay-darkSoft dark:text-clay-dark'
                  : 'bg-sage-soft text-sage dark:bg-sage-darkSoft dark:text-sage-dark'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>
                {timing.words} words · ~{timing.seconds}s
              </span>
            </div>
          </div>

          <p
            className={`text-xs ${
              timing.overLimit
                ? 'font-medium text-clay dark:text-clay-dark'
                : 'text-sand-muted dark:text-dusk-muted'
            }`}
          >
            {timing.overLimit ? t.timingWarn : t.timingOk}
          </p>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-xs sm:col-span-2">
              <span className="font-medium">{t.draftTitleLabel}</span>
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <div className="text-xs">
              <span className="block font-medium">{t.draftLangLabel}</span>
              <div className="mt-1 flex gap-1.5">
                {(['ptBr', 'en'] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setDraftLang(l)}
                    className={`flex-1 rounded-xl border py-2 font-medium ${
                      draftLang === l
                        ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                        : 'border-sand-border dark:border-dusk-border'
                    }`}
                  >
                    {l === 'ptBr' ? 'PT-BR' : 'EN'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <label className="block">
              <span className="font-medium">{t.step1}</span>
              <textarea
                rows={2}
                value={warmAnchor}
                onChange={(e) => setWarmAnchor(e.target.value)}
                placeholder="Amor, eu amo nossa família e sei o quanto semana apertada pesa nos dois..."
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <label className="block">
              <span className="font-medium">{t.step2}</span>
              <textarea
                rows={2}
                value={observation}
                onChange={(e) => setObservation(e.target.value)}
                placeholder="Com os compromissos fixos fechados, a parte livre fica zerada..."
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <label className="block">
              <span className="font-medium">{t.step3}</span>
              <textarea
                rows={2}
                value={proposal}
                onChange={(e) => setProposal(e.target.value)}
                placeholder="Preciso guardar o sono sem Uber à noite pra continuar inteiro pras crianças..."
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
            <label className="block">
              <span className="font-medium">{t.step4}</span>
              <input
                type="text"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                placeholder="Topa a gente combinar um passeio grátis no sábado?"
                className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
              />
            </label>
          </div>

          {/* RSD & Loyalty Landmine Linter */}
          <div
            className={`rounded-xl border p-3.5 text-xs ${
              lintMatches.length > 0
                ? 'border-clay/50 bg-clay-soft/45 dark:border-clay-dark/50 dark:bg-clay-darkSoft/45'
                : 'border-sage/35 bg-sage-soft/40 dark:border-sage-dark/35 dark:bg-sage-darkSoft/40'
            }`}
          >
            <p className="flex items-center gap-1.5 font-semibold">
              {lintMatches.length > 0 ? (
                <AlertTriangle className="h-4 w-4 text-clay dark:text-clay-dark" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-sage dark:text-sage-dark" />
              )}
              <span>{t.linterTitle}</span>
            </p>
            {lintMatches.length === 0 ? (
              <p className="mt-1 text-sand-muted dark:text-dusk-muted">{t.linterClean}</p>
            ) : (
              <div className="mt-2 space-y-2">
                {lintMatches.map((m) => {
                  const suggestion = draftLang === 'ptBr' ? m.suggestionPtBr : m.suggestionEn;
                  return (
                    <div
                      key={m.id}
                      className="rounded-lg border border-sand-border bg-sand-card p-2.5 dark:border-dusk-border dark:bg-dusk-card"
                    >
                      <p className="font-semibold text-clay dark:text-clay-dark">
                        Flagged: “{m.matchedPhrase}”
                      </p>
                      <p className="mt-0.5 text-sand-muted dark:text-dusk-muted">{m.reason}</p>
                      <p className="mt-1 font-medium text-sage dark:text-sage-dark">
                        Calm rewrite: “{suggestion}”
                      </p>
                      <button
                        type="button"
                        onClick={() => handleApplyRewrite(m.matchedPhrase, suggestion)}
                        className="mt-1.5 rounded-lg bg-sage px-2.5 py-1 text-[11px] font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
                      >
                        {t.applyRewrite}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setBuilderGlance((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border px-3 py-2 text-xs font-medium dark:border-dusk-border"
            >
              <ListChecks className="h-3.5 w-3.5" />
              <span>{t.glanceToggle}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {savedNotice && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage dark:text-sage-dark">
                  <Check className="h-3.5 w-3.5" /> {savedNotice}
                </span>
              )}
              <button
                type="button"
                onClick={() => handleSaveDraft(false)}
                className="rounded-xl border border-sand-border px-3 py-2 text-xs font-medium dark:border-dusk-border"
              >
                {t.saveDraftOnlyBtn}
              </button>
              <button
                type="button"
                onClick={() => handleSaveDraft(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3.5 py-2 text-xs font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
              >
                <BookmarkCheck className="h-3.5 w-3.5" />
                <span>{t.saveQueueBtn}</span>
              </button>
            </div>
          </div>

          {builderGlance && combinedDraftText && (
            <div className="rounded-xl border border-sage/35 bg-sage-soft/45 p-3.5 text-xs dark:border-sage-dark/35 dark:bg-sage-darkSoft/45">
              <p className="font-semibold text-sage dark:text-sage-dark">Pocket 3-Bullet Glance:</p>
              <ul className="mt-1.5 space-y-1">
                <li>• {warmAnchor.trim().split(/\s+/).slice(0, 7).join(' ') || 'Warm team anchor'}</li>
                <li>• {observation.trim().split(/\s+/).slice(0, 7).join(' ') || 'Zero-blame observation'}</li>
                <li>• {proposal.trim().split(/\s+/).slice(0, 7).join(' ') || 'Clear boundary / proposal'}</li>
              </ul>
            </div>
          )}
        </section>
      )}

      {/* SUB-TAB 3: QUEUED DRAFTS & POST-TALK REFLECTION */}
      {subTab === 'queue' && (
        <div className="space-y-5">
          <section className="space-y-3 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
            <h2 className="text-base font-semibold">{t.queuedListTitle}</h2>
            {state.greenZoneDrafts.length === 0 ? (
              <p className="text-xs text-sand-muted dark:text-dusk-muted">{t.noDrafts}</p>
            ) : (
              <div className="space-y-3">
                {state.greenZoneDrafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="rounded-xl border border-sand-border bg-sand-bg/60 p-3.5 dark:border-dusk-border dark:bg-dusk-bg/50"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                            draft.queuedForGreenZone
                              ? 'bg-sage-soft text-sage dark:bg-sage-darkSoft dark:text-sage-dark'
                              : 'bg-sand-subtle text-sand-muted dark:bg-dusk-subtle dark:text-dusk-muted'
                          }`}
                        >
                          {draft.queuedForGreenZone ? 'Queued for Green Zone' : 'Draft Only'} ·{' '}
                          {draft.draftLang === 'ptBr' ? 'PT-BR' : 'EN'}
                        </span>
                        <h3 className="mt-1 text-sm font-semibold">{draft.title}</h3>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => dispatch({ type: 'TOGGLE_QUEUE_DRAFT', draftId: draft.id })}
                          className="rounded-lg border border-sand-border px-2.5 py-1 text-xs font-medium dark:border-dusk-border"
                        >
                          {draft.queuedForGreenZone ? 'Unqueue' : 'Queue'}
                        </button>
                        <button
                          type="button"
                          onClick={() => loadDraftIntoBuilder(draft)}
                          className="rounded-lg border border-sand-border px-2.5 py-1 text-xs font-medium dark:border-dusk-border"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => dispatch({ type: 'DELETE_GREEN_ZONE_DRAFT', draftId: draft.id })}
                          className="rounded-lg p-1 text-sand-muted hover:text-clay dark:text-dusk-muted"
                          aria-label="Delete draft"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 text-xs text-sand-muted dark:text-dusk-muted">
                      {[draft.warmAnchor, draft.observation, draft.proposal, draft.checkIn]
                        .filter(Boolean)
                        .join(' ')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Post-Talk Reflection Log */}
          <section className="space-y-3 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold">{t.reflectionTitle}</h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage dark:text-sage-dark">
                <Sparkles className="h-3.5 w-3.5" /> +25 XP
              </span>
            </div>

            <form onSubmit={handleLogReflection} className="space-y-3 text-xs">
              <label className="block">
                <span className="font-medium">{t.draftTitleLabel}</span>
                <input
                  type="text"
                  required
                  value={refTopic}
                  onChange={(e) => setRefTopic(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
                />
              </label>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'smooth', label: t.outcomeSmooth },
                    { id: 'mixed', label: t.outcomeMixed },
                    { id: 'paused_early', label: t.outcomePaused },
                  ] as const
                ).map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setRefOutcome(o.id)}
                    className={`rounded-xl border py-2 font-semibold ${
                      refOutcome === o.id
                        ? 'border-sage bg-sage-soft text-sage dark:border-sage-dark dark:bg-sage-darkSoft dark:text-sage-dark'
                        : 'border-sand-border dark:border-dusk-border'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>

              <label className="block">
                <span className="font-medium">Note (optional)</span>
                <input
                  type="text"
                  value={refNote}
                  onChange={(e) => setRefNote(e.target.value)}
                  placeholder="e.g., Used Branch 3 exit calmly when tension started rising"
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-sm dark:border-dusk-border dark:bg-dusk-bg/50"
                />
              </label>

              <div className="flex items-center justify-between">
                {refSaved ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-sage dark:text-sage-dark">
                    <Check className="h-3.5 w-3.5" /> Logged! Respecting pacing is a win (+25 XP)
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="rounded-xl bg-sage px-4 py-2 font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
                >
                  {t.logReflectionBtn}
                </button>
              </div>
            </form>

            {state.greenZoneReflections.length > 0 && (
              <div className="space-y-2 border-t border-sand-border pt-3 dark:border-dusk-border">
                {state.greenZoneReflections.slice(0, 5).map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl bg-sand-subtle/60 p-2.5 text-xs dark:bg-dusk-subtle/60"
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>{r.topicTitle}</span>
                      <span className="text-sage dark:text-sage-dark">
                        {r.outcome.replace('_', ' ')} · {r.dateIso}
                      </span>
                    </div>
                    {r.note && <p className="mt-0.5 text-sand-muted dark:text-dusk-muted">{r.note}</p>}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
