import { AppState } from '../types/domain';

export const STORAGE_KEY = 'steadyground_state_v1';

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultState(todayIso = getTodayIso()): AppState {
  return {
    version: 1,
    theme: 'sand',
    locationContext: 'us_home',
    preferredScriptLang: 'ptBr',
    languageMode: 'en_coach_pt_speak',
    vocativeMode: 'amor',
    customVocative: '',
    cycleConfig: {
      useEstimator: false,
      lastPeriodStart: null,
      avgCycleLength: 28,
    },
    radarHistory: {},
    safetyPlan: {
      psychiatristName: '',
      psychiatristPhone: '',
      trustedAllyName: '',
      trustedAllyPhone: '',
      greenZoneTriggers: '2+ nights under 5h sleep, rapid spending ideas, sudden nonstop pacing or sharp irritability.',
      preAgreedActions: 'Keep lights/stimulation low, pause all debates, contact prescriber if reduced sleep lasts 2+ nights.',
      localNotes: 'Agreed during calm Green Zone: pausing for 20 minutes means protecting our marriage, not walking out.',
    },
    gamification: {
      xp: {
        decoding: 0,
        shielding: 0,
        care: 0,
        sensory: 0,
      },
      activeDaysCount: 0,
      graceShields: 3,
      lastActiveDate: null,
      lastShieldMessage: null,
      dailyLoop: {
        date: todayIso,
        radarDone: false,
        drillDone: false,
        questDone: false,
      },
      completedScenarioIds: [],
      completedQuestIdsToday: [],
      completedRitualIdsToday: [],
    },
    battery: {
      sensoryLoad: 35,
      maskingFatigue: 30,
      ruminationLoop: 25,
    },
    checklistProgress: {},
    favoriteQuestIds: [],
    favoriteScriptIds: [],
    favoriteRitualIds: [],
    customQuests: [],
    customScripts: [],
    customRituals: [],
    greenZoneDrafts: [],
    greenZoneReflections: [],
    ruminationLogs: [],
    conversationReflections: [],
    decoyCompletedIds: [],
    privacy: {
      pinHash: null,
      idleAutoHideMinutes: 0,
      startInNeutralView: false,
    },
    updates: {
      autoUpdateEnabled: true,
      installMode: 'idle',
      checkIntervalMinutes: 30,
    },
    gemini: {
      apiKey: '',
      modelId: '',
      availableModels: [],
      lastVerifiedAt: null,
    },
  };
}

export function sanitizeImportedState(raw: unknown): AppState | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<AppState>;
  if (candidate.version !== 1) return null;

  const base = createDefaultState();

  return {
    ...base,
    ...candidate,
    version: 1,
    theme: candidate.theme === 'dusk' ? 'dusk' : 'sand',
    locationContext:
      candidate.locationContext === 'brazil_visit' || candidate.locationContext === 'long_distance'
        ? candidate.locationContext
        : 'us_home',
    preferredScriptLang: candidate.preferredScriptLang === 'ptBr' ? 'ptBr' : 'en',
    languageMode:
      candidate.languageMode === 'pt_all' || candidate.languageMode === 'en_all'
        ? candidate.languageMode
        : 'en_coach_pt_speak',
    vocativeMode:
      candidate.vocativeMode === 'vida' ||
      candidate.vocativeMode === 'bem' ||
      candidate.vocativeMode === 'custom' ||
      candidate.vocativeMode === 'none'
        ? candidate.vocativeMode
        : 'amor',
    customVocative: typeof candidate.customVocative === 'string' ? candidate.customVocative : '',
    cycleConfig: {
      ...base.cycleConfig,
      ...(candidate.cycleConfig ?? {}),
    },
    radarHistory: candidate.radarHistory && typeof candidate.radarHistory === 'object' ? candidate.radarHistory : {},
    safetyPlan: {
      ...base.safetyPlan,
      ...(candidate.safetyPlan ?? {}),
    },
    gamification: {
      ...base.gamification,
      ...(candidate.gamification ?? {}),
      completedScenarioIds: Array.isArray(candidate.gamification?.completedScenarioIds)
        ? Array.from(new Set(candidate.gamification.completedScenarioIds))
        : [],
      xp: {
        ...base.gamification.xp,
        ...(candidate.gamification?.xp ?? {}),
      },
      dailyLoop: {
        ...base.gamification.dailyLoop,
        ...(candidate.gamification?.dailyLoop ?? {}),
      },
    },
    battery: {
      ...base.battery,
      ...(candidate.battery ?? {}),
    },
    checklistProgress:
      candidate.checklistProgress && typeof candidate.checklistProgress === 'object'
        ? candidate.checklistProgress
        : {},
    favoriteQuestIds: Array.isArray(candidate.favoriteQuestIds)
      ? Array.from(new Set(candidate.favoriteQuestIds))
      : [],
    favoriteScriptIds: Array.isArray(candidate.favoriteScriptIds)
      ? Array.from(new Set(candidate.favoriteScriptIds))
      : [],
    favoriteRitualIds: Array.isArray(candidate.favoriteRitualIds)
      ? Array.from(new Set(candidate.favoriteRitualIds))
      : [],
    customQuests: Array.isArray(candidate.customQuests) ? candidate.customQuests : [],
    customScripts: Array.isArray(candidate.customScripts) ? candidate.customScripts : [],
    customRituals: Array.isArray(candidate.customRituals) ? candidate.customRituals : [],
    greenZoneDrafts: Array.isArray(candidate.greenZoneDrafts) ? candidate.greenZoneDrafts : [],
    greenZoneReflections: Array.isArray(candidate.greenZoneReflections) ? candidate.greenZoneReflections : [],
    ruminationLogs: Array.isArray(candidate.ruminationLogs)
      ? candidate.ruminationLogs.map((log) => ({
          ...log,
          distortionTypes:
            Array.isArray(log.distortionTypes) && log.distortionTypes.length > 0
              ? log.distortionTypes
              : log.distortionType
                ? [log.distortionType]
                : ['hyperbole'],
        }))
      : [],
    conversationReflections: Array.isArray(candidate.conversationReflections)
      ? candidate.conversationReflections
      : [],
    decoyCompletedIds: Array.isArray(candidate.decoyCompletedIds) ? candidate.decoyCompletedIds : [],
    privacy: {
      ...base.privacy,
      ...(candidate.privacy ?? {}),
      pinHash: null,
    },
    updates: {
      ...base.updates,
      ...(candidate.updates ?? {}),
      autoUpdateEnabled: candidate.updates?.autoUpdateEnabled ?? true,
      installMode: candidate.updates?.installMode === 'next_load' ? 'next_load' : 'idle',
      checkIntervalMinutes:
        candidate.updates?.checkIntervalMinutes === 15 || candidate.updates?.checkIntervalMinutes === 60
          ? candidate.updates.checkIntervalMinutes
          : 30,
    },
    gemini: {
      ...base.gemini,
      ...(candidate.gemini ?? {}),
      apiKey: typeof candidate.gemini?.apiKey === 'string' ? candidate.gemini.apiKey : '',
      modelId: typeof candidate.gemini?.modelId === 'string' ? candidate.gemini.modelId : '',
      availableModels: Array.isArray(candidate.gemini?.availableModels)
        ? candidate.gemini.availableModels
        : [],
      lastVerifiedAt: candidate.gemini?.lastVerifiedAt ?? null,
    },
  };
}

export function loadState(): AppState {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createDefaultState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return sanitizeImportedState(parsed) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

export function saveState(state: AppState): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importStateJson(rawText: string): { state?: AppState; error?: string } {
  try {
    const parsed = JSON.parse(rawText);
    const sanitized = sanitizeImportedState(parsed);
    if (!sanitized) {
      return { error: 'This JSON file does not match the SteadyGround v1 backup schema.' };
    }
    return { state: sanitized };
  } catch {
    return { error: 'Invalid JSON file. Please choose a valid SteadyGround backup.' };
  }
}

/**
 * Hashes a 4-digit PIN locally. Uses Web Crypto SHA-256 when available,
 * with a deterministic local fallback for plain-HTTP non-localhost origins.
 */
export async function hashPin(pin: string): Promise<string> {
  const normalized = `sg_local_salt_${pin.trim()}`;
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.subtle) {
    const data = new TextEncoder().encode(normalized);
    const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Deterministic FNV-1a double-pass fallback when subtle is unavailable
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < normalized.length; i += 1) {
    const c = normalized.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `fnv_${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

export function applyDocumentDisguise(isNeutral: boolean, uiLang: 'en' | 'ptBr' = 'en'): void {
  if (typeof document === 'undefined') return;
  if (isNeutral) {
    document.title = uiLang === 'ptBr' ? 'Organizador Diário' : 'FocusFlow — Daily Planner';
  } else {
    document.title = 'SteadyGround';
  }
  const favicon = document.getElementById('app-favicon') as HTMLLinkElement | null;
  if (favicon) {
    favicon.href = isNeutral ? './icon-decoy.svg' : './icon.svg';
  }
}
