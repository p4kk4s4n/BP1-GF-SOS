import React, { useEffect, useState } from 'react';
import {
  BookmarkCheck,
  Loader2,
  Mic,
  Settings,
  Sparkles,
  Square,
  Trash2,
} from 'lucide-react';
import {
  blobToBase64,
  deleteAudioRecording,
  listAudioRecordings,
  PendingAudioRecording,
} from '../../engine/audioStore';
import { analyzeConversationAudio } from '../../engine/geminiEngine';
import { getTodayIso } from '../../engine/storage';
import { useAppState } from '../../state/store';
import { BilingualScriptCard } from '../layout/BilingualScriptCard';

interface PlaybackItem extends PendingAudioRecording {
  objectUrl: string;
}

function formatDuration(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export const ReflectionVault: React.FC = () => {
  const {
    state,
    dispatch,
    setIsSettingsOpen,
    isRecording,
    recordingSeconds,
    recordingError,
    justSavedAudio,
    startDiscreetRecording,
    stopDiscreetRecording,
    refreshPendingRecordings,
  } = useAppState();

  const [recordings, setRecordings] = useState<PlaybackItem[]>([]);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisSuccess, setAnalysisSuccess] = useState<string | null>(null);

  const loadRecordings = async () => {
    const items = await listAudioRecordings();
    setRecordings((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.objectUrl));
      return items.map((item) => ({
        ...item,
        objectUrl: URL.createObjectURL(item.blob),
      }));
    });
  };

  useEffect(() => {
    void loadRecordings();
    return () => {
      setRecordings((prev) => {
        prev.forEach((p) => URL.revokeObjectURL(p.objectUrl));
        return [];
      });
    };
  }, [justSavedAudio]);

  const handleDeleteAudio = async (id: string) => {
    await deleteAudioRecording(id);
    await refreshPendingRecordings();
    await loadRecordings();
  };

  const handleAnalyze = async (rec: PlaybackItem) => {
    if (!state.gemini.apiKey.trim()) {
      setAnalysisError('Add and verify your Google Gemini API key in Settings first.');
      return;
    }

    setAnalyzingId(rec.id);
    setAnalysisError(null);
    setAnalysisSuccess(null);

    try {
      const base64 = await blobToBase64(rec.blob);
      const todayEntry = state.radarHistory[getTodayIso()];
      const radarContext = todayEntry
        ? `Location: ${state.locationContext}, Cycle: ${todayEntry.cyclePhase}, Weather: ${todayEntry.weatherState}, Signals: ${todayEntry.signals.join(', ') || 'none'}`
        : `Location: ${state.locationContext}`;

      const result = await analyzeConversationAudio({
        apiKey: state.gemini.apiKey,
        modelId: state.gemini.modelId,
        audioBase64: base64,
        mimeType: rec.mimeType,
        radarContext,
        languageMode: state.languageMode,
        onModelHealed: (newModelId, discoveredModels) => {
          dispatch({
            type: 'UPDATE_GEMINI_SETTINGS',
            gemini: {
              modelId: newModelId,
              ...(discoveredModels ? { availableModels: discoveredModels } : {}),
            },
          });
        },
      });

      const scriptId = `cs-ai-${Date.now()}`;
      dispatch({
        type: 'ADD_CUSTOM_SCRIPT',
        script: {
          id: scriptId,
          title: result.title,
          tag: 'Gemini Reflection · LEAP',
          script: result.suggestedScript,
        },
      });

      dispatch({
        type: 'ADD_CONVERSATION_REFLECTION',
        reflection: {
          id: `refl-${Date.now()}`,
          createdAt: new Date().toISOString(),
          durationSeconds: rec.durationSeconds,
          source: rec.source,
          title: result.title,
          summary: result.summary,
          nervousSystemInterpretation: result.nervousSystemInterpretation,
          evaluation: result.evaluation,
          suggestedScript: result.suggestedScript,
          savedScriptId: scriptId,
          modelUsed: result.modelUsed,
        },
      });

      dispatch({ type: 'AWARD_XP', skill: 'decoding', amount: 25 });
      setAnalysisSuccess(
        `Analyzed with ${result.modelUsed} and saved “${result.title}” as a custom script in your Script Vault (+25 XP).`
      );
    } catch (err) {
      setAnalysisError(err instanceof Error ? err.message : 'Unable to analyze recording.');
    } finally {
      setAnalyzingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Recorder Card */}
      <section className="rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-xl">
            <h2 className="text-base font-semibold">Discreet High-Stress Audio Reflection</h2>
            <p className="mt-1 text-xs text-sand-muted dark:text-dusk-muted">
              Record locally here or discreetly via the <strong>Voice Note</strong> pill on the Safe Screen (FocusFlow). Audio stays strictly in browser IndexedDB on this device until you manually run Gemini reflection.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (isRecording) {
                stopDiscreetRecording();
              } else {
                void startDiscreetRecording('decode_view');
              }
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
              isRecording
                ? 'bg-clay text-white dark:bg-clay-dark dark:text-dusk-bg'
                : 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
            }`}
          >
            {isRecording ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" />
                <span className="font-mono">Stop Recording ({formatDuration(recordingSeconds)})</span>
              </>
            ) : (
              <>
                <Mic className="h-3.5 w-3.5" />
                <span>Start Discreet Recording</span>
              </>
            )}
          </button>
        </div>

        {recordingError && (
          <p className="mt-3 rounded-xl bg-clay-soft/60 px-3 py-2 text-xs font-medium text-clay dark:bg-clay-darkSoft/60 dark:text-clay-dark">
            {recordingError}
          </p>
        )}

        {!state.gemini.apiKey.trim() && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ambercalm/35 bg-ambercalm-soft/45 px-3.5 py-2.5 text-xs dark:border-ambercalm-dark/35 dark:bg-ambercalm-darkSoft/45">
            <span>Configure your local Google Gemini API key to summarize & interpret saved recordings.</span>
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg bg-sand-card px-2.5 py-1.5 font-semibold shadow-sm hover:border-sage dark:bg-dusk-card"
            >
              <Settings className="h-3.5 w-3.5" />
              <span>Open Settings</span>
            </button>
          </div>
        )}
      </section>

      {analysisError && (
        <p className="rounded-xl border border-clay/40 bg-clay-soft/60 p-3 text-xs font-medium text-clay dark:border-clay-dark/40 dark:bg-clay-darkSoft/60 dark:text-clay-dark">
          {analysisError}
        </p>
      )}
      {analysisSuccess && (
        <p className="rounded-xl border border-sage/40 bg-sage-soft/60 p-3 text-xs font-medium text-sage dark:border-sage-dark/40 dark:bg-sage-darkSoft/60 dark:text-sage-dark">
          {analysisSuccess}
        </p>
      )}

      {/* Pending Local Audio Recordings */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
          Saved Local Audio Clips ({recordings.length})
        </h3>
        {recordings.length === 0 ? (
          <p className="rounded-2xl border border-sand-border bg-sand-card p-4 text-xs text-sand-muted dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted">
            No pending local recordings yet. Tap <strong>Start Discreet Recording</strong> above or <strong>Voice Note</strong> on the Safe Screen anytime.
          </p>
        ) : (
          recordings.map((rec) => {
            const busy = analyzingId === rec.id;
            return (
              <div
                key={rec.id}
                className="space-y-3 rounded-2xl border border-sand-border bg-sand-card p-4 dark:border-dusk-border dark:bg-dusk-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slatecalm-soft px-2 py-0.5 font-semibold text-slatecalm dark:bg-slatecalm-darkSoft dark:text-slatecalm-dark">
                      {rec.source === 'neutral_view' ? 'Safe Screen Voice Note' : 'Decoder Recording'}
                    </span>
                    <span className="font-mono font-semibold">{formatDuration(rec.durationSeconds)}</span>
                    <span className="text-sand-muted dark:text-dusk-muted">
                      {new Date(rec.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteAudio(rec.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-clay/30 px-2.5 py-1 text-clay hover:bg-clay-soft/40 dark:border-clay-dark/30 dark:text-clay-dark"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete Audio</span>
                  </button>
                </div>

                <audio controls src={rec.objectUrl} className="w-full" />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-sand-muted dark:text-dusk-muted">
                    Model: <span className="font-mono">{state.gemini.modelId || 'Auto-discover latest'}</span>
                  </span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleAnalyze(rec)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-60 dark:bg-sage-dark dark:text-dusk-bg"
                  >
                    {busy ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Analyzing & Generating Script…</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Summarize, Interpret & Save Script</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Analyzed Reflections & Auto-Saved Scripts */}
      {state.conversationReflections.length > 0 && (
        <section className="space-y-3 pt-2">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
            Post-Storm Gemini Reflections ({state.conversationReflections.length})
          </h3>
          {state.conversationReflections.map((refl) => (
            <article
              key={refl.id}
              className="space-y-3 rounded-2xl border border-sand-border bg-sand-card p-5 dark:border-dusk-border dark:bg-dusk-card"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded-md bg-sage-soft px-2 py-0.5 font-semibold text-sage dark:bg-sage-darkSoft dark:text-sage-dark">
                      <BookmarkCheck className="h-3 w-3" /> Saved to Script Vault
                    </span>
                    <span className="rounded-md bg-sand-subtle px-2 py-0.5 font-mono text-sand-muted dark:bg-dusk-subtle dark:text-dusk-muted">
                      {refl.modelUsed}
                    </span>
                    <span className="text-sand-muted dark:text-dusk-muted">
                      {new Date(refl.createdAt).toLocaleString()} · {formatDuration(refl.durationSeconds)}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-base font-semibold">{refl.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => dispatch({ type: 'DELETE_CONVERSATION_REFLECTION', id: refl.id })}
                  className="rounded-lg p-1.5 text-sand-muted hover:text-clay dark:text-dusk-muted dark:hover:text-clay-dark"
                  aria-label="Delete reflection"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-sand-subtle/70 p-3 text-xs dark:bg-dusk-subtle">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-sand-muted dark:text-dusk-muted">
                    Objective Summary
                  </p>
                  <p className="mt-1 leading-relaxed">{refl.summary}</p>
                </div>
                <div className="rounded-xl bg-slatecalm-soft/60 p-3 text-xs dark:bg-slatecalm-darkSoft/60">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slatecalm dark:text-slatecalm-dark">
                    Nervous-System Interpretation
                  </p>
                  <p className="mt-1 leading-relaxed">{refl.nervousSystemInterpretation}</p>
                </div>
                <div className="rounded-xl bg-sage-soft/55 p-3 text-xs dark:bg-sage-darkSoft/55">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
                    De-Escalation Evaluation
                  </p>
                  <p className="mt-1 leading-relaxed">{refl.evaluation}</p>
                </div>
              </div>

              <BilingualScriptCard
                label="Evaluated Custom Script (Saved in Vault)"
                script={refl.suggestedScript}
              />
            </article>
          ))}
        </section>
      )}
    </div>
  );
};
