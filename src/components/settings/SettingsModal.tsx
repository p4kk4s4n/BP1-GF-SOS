import React, { useRef, useState } from 'react';
import {
  ArrowUpCircle,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RefreshCw,
  RotateCcw,
  Smartphone,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { getUiLocale } from '../../engine/bilingualEngine';
import { verifyGeminiKeyAndSelectModel } from '../../engine/geminiEngine';
import { exportStateJson, getTodayIso, importStateJson } from '../../engine/storage';
import { useAppState } from '../../state/store';
import { LanguageMode, VocativeMode } from '../../types/domain';

export const SettingsModal: React.FC = () => {
  const {
    state,
    dispatch,
    isSettingsOpen,
    setIsSettingsOpen,
    enterNeutralView,
    updateStatus,
    runUpdateCheck,
    installPendingUpdate,
    canInstallPwa,
    isPwaInstalled,
    installPwa,
  } = useAppState();
  const locale = getUiLocale(state.languageMode);
  const st = locale.settings;

  const [importStatus, setImportStatus] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [installNotice, setInstallNotice] = useState('');
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [testingGemini, setTestingGemini] = useState(false);
  const [geminiStatus, setGeminiStatus] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  if (!isSettingsOpen) return null;

  const handleInstallApp = async () => {
    setInstallNotice('');
    if (canInstallPwa) {
      const outcome = await installPwa();
      if (outcome === 'accepted') {
        setInstallNotice('SteadyGround installed.');
      } else if (outcome === 'unavailable') {
        setInstallNotice(st.installAppHint);
      }
      return;
    }
    setInstallNotice(st.installAppHint);
  };

  const handleTestGeminiKey = async () => {
    if (!state.gemini.apiKey.trim()) {
      setGeminiStatus('Enter your Gemini API key first.');
      return;
    }
    setTestingGemini(true);
    setGeminiStatus('');
    const result = await verifyGeminiKeyAndSelectModel(state.gemini.apiKey, state.gemini.modelId);
    setTestingGemini(false);

    if (result.ok && result.modelId) {
      dispatch({
        type: 'UPDATE_GEMINI_SETTINGS',
        gemini: {
          modelId: result.modelId,
          availableModels: result.availableModels,
          lastVerifiedAt: new Date().toISOString(),
        },
      });
      setGeminiStatus(`Verified! Active model set to ${result.modelId}.`);
    } else {
      if (result.availableModels.length > 0) {
        dispatch({
          type: 'UPDATE_GEMINI_SETTINGS',
          gemini: { availableModels: result.availableModels },
        });
      }
      setGeminiStatus(result.error || 'Key verification failed.');
    }
  };

  const handleExport = () => {
    const json = exportStateJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `steadyground-backup-${getTodayIso()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importStateJson(text);
    if (res.error || !res.state) {
      setImportStatus(res.error ?? 'Failed to import backup.');
    } else {
      dispatch({ type: 'IMPORT_STATE', nextState: res.state });
      setImportStatus('Backup restored cleanly.');
    }
    e.target.value = '';
  };

  const checkedTimeLabel = updateStatus.lastCheckedAt
    ? new Date(updateStatus.lastCheckedAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
    >
      <div className="flex min-h-full items-center justify-center">
        <div className="w-full max-w-lg space-y-5 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
          <div className="flex items-center justify-between border-b border-sand-border pb-3 dark:border-dusk-border">
            <h2 className="text-base font-semibold">{st.title}</h2>
            <button
              type="button"
              onClick={() => setIsSettingsOpen(false)}
              className="rounded-lg p-1 text-sand-muted hover:text-sand-text dark:text-dusk-muted"
              aria-label="Close Settings"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Theme, Language Mode & Vocative */}
          <section className="space-y-3.5 text-xs">
            <h3 className="font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
              {st.displaySection}
            </h3>

            <div>
              <span className="block font-medium">{st.calmTheme}</span>
              <div className="mt-1 flex gap-1.5">
                {(['sand', 'dusk'] as const).map((th) => (
                  <button
                    key={th}
                    type="button"
                    onClick={() => dispatch({ type: 'SET_THEME', theme: th })}
                    className={`flex-1 rounded-xl border py-2 font-medium ${
                      state.theme === th
                        ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                        : 'border-sand-border dark:border-dusk-border'
                    }`}
                  >
                    {th === 'sand' ? st.warmSand : st.calmDusk}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-medium">{st.languageModeLabel}</span>
              <div className="mt-1 space-y-1.5">
                {(['en_coach_pt_speak', 'pt_all', 'en_all'] as LanguageMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => dispatch({ type: 'SET_LANGUAGE_MODE', mode })}
                    className={`w-full rounded-xl border p-2.5 text-left transition-colors ${
                      state.languageMode === mode
                        ? 'border-sage bg-sage-soft/55 dark:border-sage-dark dark:bg-sage-darkSoft/55'
                        : 'border-sand-border bg-sand-bg/40 dark:border-dusk-border dark:bg-dusk-bg/40'
                    }`}
                  >
                    <p className="font-semibold">{locale.langModes[mode].label}</p>
                    <p className="mt-0.5 text-[11px] text-sand-muted dark:text-dusk-muted">
                      {locale.langModes[mode].desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Vocative Customizer */}
            <div>
              <span className="block font-medium">{st.vocativeLabel}</span>
              <p className="mt-0.5 text-[11px] text-sand-muted dark:text-dusk-muted">
                {st.vocativeHint}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {(['amor', 'vida', 'bem', 'custom', 'none'] as VocativeMode[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => dispatch({ type: 'SET_VOCATIVE', vocativeMode: v })}
                    className={`rounded-xl border px-2.5 py-1.5 font-medium ${
                      state.vocativeMode === v
                        ? 'border-sage bg-sage text-white dark:border-sage-dark dark:bg-sage-dark dark:text-dusk-bg'
                        : 'border-sand-border dark:border-dusk-border'
                    }`}
                  >
                    {st.vocativeOptions[v]}
                  </button>
                ))}
              </div>
              {state.vocativeMode === 'custom' && (
                <input
                  type="text"
                  value={state.customVocative}
                  onChange={(e) =>
                    dispatch({
                      type: 'SET_VOCATIVE',
                      vocativeMode: 'custom',
                      customVocative: e.target.value,
                    })
                  }
                  placeholder={st.customVocativePlaceholder}
                  className="mt-2 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
                />
              )}
            </div>
          </section>

          {/* Privacy & Discretion Mode (PIN-free 1-click switch) */}
          <section className="space-y-3 border-t border-sand-border pt-4 text-xs dark:border-dusk-border">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                <Lock className="h-3.5 w-3.5" /> {st.privacySection}
              </h3>
              <button
                type="button"
                onClick={enterNeutralView}
                className="inline-flex items-center gap-1 rounded-lg border border-sand-border px-2.5 py-1 font-medium hover:border-sage dark:border-dusk-border"
              >
                <EyeOff className="h-3.5 w-3.5" />
                <span>{st.enterNeutral}</span>
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="font-medium">{st.idleAutoHide}</span>
                <select
                  value={state.privacy.idleAutoHideMinutes}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_PRIVACY',
                      privacy: { idleAutoHideMinutes: Number(e.target.value) as 0 | 2 | 5 | 10 },
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 dark:border-dusk-border dark:bg-dusk-bg/50"
                >
                  <option value={0}>Off</option>
                  <option value={2}>After 2 minutes</option>
                  <option value={5}>After 5 minutes</option>
                  <option value={10}>After 10 minutes</option>
                </select>
              </label>

              <label className="flex items-center gap-2 pt-5">
                <input
                  type="checkbox"
                  checked={state.privacy.startInNeutralView}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_PRIVACY',
                      privacy: { startInNeutralView: e.target.checked },
                    })
                  }
                  className="h-4 w-4 accent-sage dark:accent-sage-dark"
                />
                <span className="font-medium">{st.startNeutral}</span>
              </label>
            </div>
          </section>

          {/* App Updates, Version & Install Application */}
          <section className="space-y-3 border-t border-sand-border pt-4 text-xs dark:border-dusk-border">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                <RefreshCw className="h-3.5 w-3.5" /> {st.updatesSection}
              </h3>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  updateStatus.updateAvailable
                    ? 'bg-ambercalm-soft text-ambercalm dark:bg-ambercalm-darkSoft dark:text-ambercalm-dark'
                    : 'bg-sage-soft text-sage dark:bg-sage-darkSoft dark:text-sage-dark'
                }`}
              >
                {updateStatus.updateAvailable ? (
                  <>
                    <ArrowUpCircle className="h-3 w-3" />
                    <span>{st.updateAvailable}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3 w-3" />
                    <span>{st.upToDate}</span>
                  </>
                )}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sand-border bg-sand-bg/50 px-3 py-2 dark:border-dusk-border dark:bg-dusk-bg/50">
              <div className="flex flex-wrap items-center gap-3">
                <span>
                  {st.installedVersion}:{' '}
                  <strong className="font-mono">v{updateStatus.installedVersion}</strong>
                </span>
                <span>
                  {st.latestVersion}:{' '}
                  <strong className="font-mono">
                    v{updateStatus.latestVersion ?? updateStatus.installedVersion}
                  </strong>
                </span>
              </div>
              {checkedTimeLabel && (
                <span className="text-[11px] text-sand-muted dark:text-dusk-muted">
                  {checkedTimeLabel}
                </span>
              )}
            </div>

            <label className="flex items-center gap-2 font-medium">
              <input
                type="checkbox"
                checked={state.updates.autoUpdateEnabled}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_APP_SETTINGS',
                    updates: { autoUpdateEnabled: e.target.checked },
                  })
                }
                className="h-4 w-4 accent-sage dark:accent-sage-dark"
              />
              <span>{st.autoUpdateLabel}</span>
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="font-medium">{st.installModeLabel}</span>
                <select
                  value={state.updates.installMode}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_APP_SETTINGS',
                      updates: { installMode: e.target.value as 'idle' | 'next_load' },
                    })
                  }
                  disabled={!state.updates.autoUpdateEnabled}
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 disabled:opacity-50 dark:border-dusk-border dark:bg-dusk-bg/50"
                >
                  <option value="idle">{st.installIdle}</option>
                  <option value="next_load">{st.installNextLoad}</option>
                </select>
              </label>

              <label className="block">
                <span className="font-medium">{st.checkIntervalLabel}</span>
                <select
                  value={state.updates.checkIntervalMinutes}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_APP_SETTINGS',
                      updates: { checkIntervalMinutes: Number(e.target.value) as 15 | 30 | 60 },
                    })
                  }
                  disabled={!state.updates.autoUpdateEnabled}
                  className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 disabled:opacity-50 dark:border-dusk-border dark:bg-dusk-bg/50"
                >
                  <option value={15}>15 min</option>
                  <option value={30}>30 min</option>
                  <option value={60}>60 min</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void runUpdateCheck(true)}
                disabled={updateStatus.checking}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border px-3 py-2 font-medium hover:border-sage disabled:opacity-60 dark:border-dusk-border"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${updateStatus.checking ? 'animate-spin' : ''}`} />
                <span>{updateStatus.checking ? st.checking : st.checkNow}</span>
              </button>

              {updateStatus.updateAvailable && (
                <button
                  type="button"
                  onClick={() => void installPendingUpdate()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3 py-2 font-semibold text-white dark:bg-sage-dark dark:text-dusk-bg"
                >
                  <ArrowUpCircle className="h-3.5 w-3.5" />
                  <span>{st.installNow}</span>
                </button>
              )}

              {isPwaInstalled ? (
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-sage-soft px-3 py-2 font-semibold text-sage dark:bg-sage-darkSoft dark:text-sage-dark">
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>{st.installedAsApp}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleInstallApp()}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-sage/60 bg-sage-soft/50 px-3 py-2 font-semibold text-sage hover:bg-sage-soft dark:border-sage-dark/60 dark:bg-sage-darkSoft/50 dark:text-sage-dark"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>{st.installAppBtn}</span>
                </button>
              )}
            </div>

            {installNotice && (
              <p className="text-[11px] font-medium text-sand-muted dark:text-dusk-muted">
                {installNotice}
              </p>
            )}
            {updateStatus.pendingNextLoad && (
              <p className="font-medium text-ambercalm dark:text-ambercalm-dark">{st.stagedNextLoad}</p>
            )}
            {updateStatus.error && (
              <p className="font-medium text-clay dark:text-clay-dark">{updateStatus.error}</p>
            )}
          </section>

          {/* Gemini AI Reflection Setup */}
          <section className="space-y-3 border-t border-sand-border pt-4 text-xs dark:border-dusk-border">
            <div>
              <h3 className="flex items-center gap-1.5 font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                <Sparkles className="h-3.5 w-3.5" /> {st.geminiSection}
              </h3>
              <p className="mt-0.5 text-[11px] text-sand-muted dark:text-dusk-muted">
                {st.geminiKeyHint}
              </p>
            </div>

            <div className="space-y-2">
              <label className="block">
                <span className="font-medium">{st.geminiKeyLabel}</span>
                <div className="mt-1 flex items-center gap-1.5">
                  <div className="relative flex-1">
                    <KeyRound className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-sand-muted dark:text-dusk-muted" />
                    <input
                      type={showGeminiKey ? 'text' : 'password'}
                      value={state.gemini.apiKey}
                      onChange={(e) =>
                        dispatch({
                          type: 'UPDATE_GEMINI_SETTINGS',
                          gemini: { apiKey: e.target.value },
                        })
                      }
                      placeholder="AIza..."
                      className="w-full rounded-xl border border-sand-border bg-sand-bg/60 py-2 pl-8 pr-3 font-mono text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowGeminiKey((s) => !s)}
                    className="rounded-xl border border-sand-border p-2 text-sand-muted hover:text-sand-text dark:border-dusk-border dark:text-dusk-muted"
                    aria-label="Toggle API Key Visibility"
                  >
                    {showGeminiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={testingGemini}
                  onClick={() => void handleTestGeminiKey()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3 py-2 font-semibold text-white disabled:opacity-60 dark:bg-sage-dark dark:text-dusk-bg"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{testingGemini ? st.geminiTestingBtn : st.geminiTestBtn}</span>
                </button>
              </div>

              {(state.gemini.availableModels.length > 0 || state.gemini.modelId) && (
                <label className="block">
                  <span className="font-medium">{st.geminiModelLabel}</span>
                  <select
                    value={state.gemini.modelId}
                    onChange={(e) =>
                      dispatch({
                        type: 'UPDATE_GEMINI_SETTINGS',
                        gemini: { modelId: e.target.value },
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 font-mono text-xs dark:border-dusk-border dark:bg-dusk-bg/50"
                  >
                    {state.gemini.modelId &&
                      !state.gemini.availableModels.includes(state.gemini.modelId) && (
                        <option value={state.gemini.modelId}>{state.gemini.modelId}</option>
                      )}
                    {state.gemini.availableModels.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              {geminiStatus && (
                <p
                  className={`font-medium ${
                    geminiStatus.startsWith('Verified')
                      ? 'text-sage dark:text-sage-dark'
                      : 'text-clay dark:text-clay-dark'
                  }`}
                >
                  {geminiStatus}
                </p>
              )}
            </div>
          </section>

          {/* Optional Cycle Estimator */}
          <section className="space-y-3 border-t border-sand-border pt-4 text-xs dark:border-dusk-border">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                {st.cycleSection}
              </h3>
              <label className="flex items-center gap-1.5 font-medium">
                <input
                  type="checkbox"
                  checked={state.cycleConfig.useEstimator}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_CYCLE_CONFIG',
                      config: { useEstimator: e.target.checked },
                    })
                  }
                  className="h-4 w-4 accent-sage dark:accent-sage-dark"
                />
                <span>Enable</span>
              </label>
            </div>

            {state.cycleConfig.useEstimator && (
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="font-medium">Last Day-1 Start Date</span>
                  <input
                    type="date"
                    value={state.cycleConfig.lastPeriodStart ?? ''}
                    onChange={(e) =>
                      dispatch({
                        type: 'UPDATE_CYCLE_CONFIG',
                        config: { lastPeriodStart: e.target.value || null },
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 dark:border-dusk-border dark:bg-dusk-bg/50"
                  />
                </label>
                <label className="block">
                  <span className="font-medium">Average Cycle Days</span>
                  <input
                    type="number"
                    min={21}
                    max={40}
                    value={state.cycleConfig.avgCycleLength}
                    onChange={(e) =>
                      dispatch({
                        type: 'UPDATE_CYCLE_CONFIG',
                        config: { avgCycleLength: Number(e.target.value) || 28 },
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-sand-border bg-sand-bg/60 px-3 py-2 dark:border-dusk-border dark:bg-dusk-bg/50"
                  />
                </label>
              </div>
            )}
          </section>

          {/* Local Backup & Reset */}
          <section className="space-y-3 border-t border-sand-border pt-4 text-xs dark:border-dusk-border">
            <h3 className="font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
              {st.backupSection}
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border px-3 py-2 font-medium hover:border-sage dark:border-dusk-border"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export JSON Backup</span>
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border px-3 py-2 font-medium hover:border-sage dark:border-dusk-border"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Import JSON Backup</span>
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-clay/40 px-3 py-2 font-medium text-clay dark:border-clay-dark/40 dark:text-clay-dark"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Data</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    dispatch({ type: 'RESET_ALL' });
                    setConfirmReset(false);
                    setImportStatus('Local workspace reset to clean defaults.');
                  }}
                  className="ml-auto rounded-xl bg-clay px-3 py-2 font-semibold text-white dark:bg-clay-dark dark:text-dusk-bg"
                >
                  Confirm Wipe Local Data
                </button>
              )}
            </div>
            {importStatus && <p className="font-medium text-sage dark:text-sage-dark">{importStatus}</p>}
          </section>
        </div>
      </div>
    </div>
  );
};
