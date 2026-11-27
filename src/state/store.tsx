import React, { createContext, useCallback, useContext, useEffect, useReducer, useRef, useState } from 'react';
import {
  AppState,
  BatteryState,
  CareQuest,
  CycleConfig,
  CustomScript,
  EnergyRitual,
  LanguageMode,
  LocationContext,
  PrivacySettings,
  RadarEntry,
  RuminationLog,
  SafetyPlan,
  SkillKey,
  UpdateSettings,
  VocativeMode,
} from '../types/domain';
import { GreenZoneDraft, PostTalkReflection } from '../greenZone/greenZoneTypes';
import { awardActionXp, LoopSlot, resolveDayRollover } from '../engine/gamificationEngine';
import {
  applyDocumentDisguise,
  createDefaultState,
  getTodayIso,
  loadState,
  saveState,
} from '../engine/storage';
import {
  APP_VERSION,
  AppUpdateStatus,
  applyAppUpdate,
  checkForAppUpdate,
  hasActiveUnsavedInput,
} from '../engine/updateEngine';

export type ActiveTab = 'today' | 'radar' | 'decode' | 'planner' | 'care' | 'energy';

type Action =
  | { type: 'SET_THEME'; theme: 'sand' | 'dusk' }
  | { type: 'SET_LOCATION'; location: LocationContext }
  | { type: 'SET_SCRIPT_LANG'; lang: 'en' | 'ptBr' }
  | { type: 'SET_LANGUAGE_MODE'; mode: LanguageMode }
  | { type: 'SET_VOCATIVE'; vocativeMode: VocativeMode; customVocative?: string }
  | { type: 'SAVE_GREEN_ZONE_DRAFT'; draft: GreenZoneDraft }
  | { type: 'DELETE_GREEN_ZONE_DRAFT'; draftId: string }
  | { type: 'TOGGLE_QUEUE_DRAFT'; draftId: string }
  | { type: 'ADD_GREEN_ZONE_REFLECTION'; reflection: PostTalkReflection }
  | { type: 'UPDATE_CYCLE_CONFIG'; config: Partial<CycleConfig> }
  | { type: 'SAVE_RADAR_ENTRY'; entry: RadarEntry }
  | { type: 'UPDATE_SAFETY_PLAN'; plan: Partial<SafetyPlan> }
  | { type: 'COMPLETE_SCENARIO'; scenarioId: string; xp: number }
  | { type: 'TOGGLE_CHECKLIST_ITEM'; questId: string; index: number }
  | { type: 'COMPLETE_QUEST'; questId: string; xp?: number; skill?: SkillKey }
  | { type: 'COMPLETE_RITUAL'; ritualId: string; xp?: number }
  | { type: 'TOGGLE_FAVORITE_QUEST'; questId: string }
  | { type: 'TOGGLE_FAVORITE_SCRIPT'; scriptId: string }
  | { type: 'TOGGLE_FAVORITE_RITUAL'; ritualId: string }
  | { type: 'ADD_CUSTOM_QUEST'; quest: CareQuest }
  | { type: 'ADD_CUSTOM_SCRIPT'; script: CustomScript }
  | { type: 'ADD_CUSTOM_RITUAL'; ritual: EnergyRitual }
  | { type: 'UPDATE_BATTERY'; battery: Partial<BatteryState> }
  | { type: 'ADD_RUMINATION_LOG'; log: RuminationLog }
  | { type: 'CLEAR_RUMINATION_LOGS' }
  | { type: 'TOGGLE_DECOY_ITEM'; id: string }
  | { type: 'UPDATE_PRIVACY'; privacy: Partial<PrivacySettings> }
  | { type: 'UPDATE_APP_SETTINGS'; updates: Partial<UpdateSettings> }
  | { type: 'AWARD_XP'; skill: SkillKey; amount: number; loopSlot?: LoopSlot | null }
  | { type: 'IMPORT_STATE'; nextState: AppState }
  | { type: 'RESET_ALL' }
  | { type: 'DAY_ROLLOVER'; todayIso: string };

function reducer(state: AppState, action: Action): AppState {
  const todayIso = getTodayIso();

  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.theme };

    case 'SET_LOCATION':
      return { ...state, locationContext: action.location };

    case 'SET_SCRIPT_LANG':
      return { ...state, preferredScriptLang: action.lang };

    case 'SET_LANGUAGE_MODE':
      return {
        ...state,
        languageMode: action.mode,
        preferredScriptLang: action.mode === 'en_all' ? 'en' : 'ptBr',
      };

    case 'SET_VOCATIVE':
      return {
        ...state,
        vocativeMode: action.vocativeMode,
        customVocative:
          action.customVocative !== undefined ? action.customVocative : state.customVocative,
      };

    case 'SAVE_GREEN_ZONE_DRAFT': {
      const exists = state.greenZoneDrafts.some((d) => d.id === action.draft.id);
      const nextDrafts = exists
        ? state.greenZoneDrafts.map((d) => (d.id === action.draft.id ? action.draft : d))
        : [action.draft, ...state.greenZoneDrafts];
      return {
        ...state,
        greenZoneDrafts: nextDrafts,
      };
    }

    case 'DELETE_GREEN_ZONE_DRAFT':
      return {
        ...state,
        greenZoneDrafts: state.greenZoneDrafts.filter((d) => d.id !== action.draftId),
      };

    case 'TOGGLE_QUEUE_DRAFT':
      return {
        ...state,
        greenZoneDrafts: state.greenZoneDrafts.map((d) =>
          d.id === action.draftId ? { ...d, queuedForGreenZone: !d.queuedForGreenZone } : d
        ),
      };

    case 'ADD_GREEN_ZONE_REFLECTION': {
      const nextGam = awardActionXp(state.gamification, 'shielding', 25, null, todayIso);
      return {
        ...state,
        greenZoneReflections: [action.reflection, ...state.greenZoneReflections].slice(0, 40),
        gamification: nextGam,
      };
    }

    case 'UPDATE_CYCLE_CONFIG':
      return { ...state, cycleConfig: { ...state.cycleConfig, ...action.config } };

    case 'SAVE_RADAR_ENTRY': {
      const alreadyLoggedToday = Boolean(state.radarHistory[action.entry.date]);
      const xpAmount = alreadyLoggedToday ? 0 : 15;
      return {
        ...state,
        radarHistory: {
          ...state.radarHistory,
          [action.entry.date]: action.entry,
        },
        gamification: awardActionXp(state.gamification, 'decoding', xpAmount, 'radarDone', todayIso),
      };
    }

    case 'UPDATE_SAFETY_PLAN':
      return {
        ...state,
        safetyPlan: { ...state.safetyPlan, ...action.plan },
      };

    case 'COMPLETE_SCENARIO': {
      const isNew = !state.gamification.completedScenarioIds.includes(action.scenarioId);
      const nextCompleted = isNew
        ? [...state.gamification.completedScenarioIds, action.scenarioId]
        : state.gamification.completedScenarioIds;
      const xpToAdd = isNew ? action.xp : 5;
      const afterDecoding = awardActionXp(state.gamification, 'decoding', xpToAdd, 'drillDone', todayIso);
      const afterShield = awardActionXp(afterDecoding, 'shielding', Math.round(xpToAdd / 2), 'drillDone', todayIso);
      return {
        ...state,
        gamification: {
          ...afterShield,
          completedScenarioIds: nextCompleted,
        },
      };
    }

    case 'TOGGLE_CHECKLIST_ITEM': {
      const current = state.checklistProgress[action.questId] ?? {};
      return {
        ...state,
        checklistProgress: {
          ...state.checklistProgress,
          [action.questId]: {
            ...current,
            [action.index]: !current[action.index],
          },
        },
      };
    }

    case 'COMPLETE_QUEST': {
      const alreadyToday = state.gamification.completedQuestIdsToday.includes(action.questId);
      const xp = alreadyToday ? 0 : (action.xp ?? 25);
      const skill = action.skill ?? 'care';
      const nextGamification = awardActionXp(state.gamification, skill, xp, 'questDone', todayIso);
      return {
        ...state,
        gamification: {
          ...nextGamification,
          completedQuestIdsToday: alreadyToday
            ? nextGamification.completedQuestIdsToday
            : [...nextGamification.completedQuestIdsToday, action.questId],
        },
      };
    }

    case 'COMPLETE_RITUAL': {
      const alreadyToday = state.gamification.completedRitualIdsToday.includes(action.ritualId);
      const xp = alreadyToday ? 0 : (action.xp ?? 20);
      const nextGamification = awardActionXp(state.gamification, 'sensory', xp, 'questDone', todayIso);
      return {
        ...state,
        gamification: {
          ...nextGamification,
          completedRitualIdsToday: alreadyToday
            ? nextGamification.completedRitualIdsToday
            : [...nextGamification.completedRitualIdsToday, action.ritualId],
        },
      };
    }

    case 'TOGGLE_FAVORITE_QUEST': {
      const exists = state.favoriteQuestIds.includes(action.questId);
      return {
        ...state,
        favoriteQuestIds: exists
          ? state.favoriteQuestIds.filter((id) => id !== action.questId)
          : [...state.favoriteQuestIds, action.questId],
      };
    }

    case 'TOGGLE_FAVORITE_SCRIPT': {
      const exists = state.favoriteScriptIds.includes(action.scriptId);
      return {
        ...state,
        favoriteScriptIds: exists
          ? state.favoriteScriptIds.filter((id) => id !== action.scriptId)
          : [...state.favoriteScriptIds, action.scriptId],
      };
    }

    case 'TOGGLE_FAVORITE_RITUAL': {
      const exists = state.favoriteRitualIds.includes(action.ritualId);
      return {
        ...state,
        favoriteRitualIds: exists
          ? state.favoriteRitualIds.filter((id) => id !== action.ritualId)
          : [...state.favoriteRitualIds, action.ritualId],
      };
    }

    case 'ADD_CUSTOM_QUEST':
      return {
        ...state,
        customQuests: [action.quest, ...state.customQuests],
      };

    case 'ADD_CUSTOM_SCRIPT':
      return {
        ...state,
        customScripts: [action.script, ...state.customScripts],
      };

    case 'ADD_CUSTOM_RITUAL':
      return {
        ...state,
        customRituals: [action.ritual, ...state.customRituals],
      };

    case 'UPDATE_BATTERY':
      return {
        ...state,
        battery: { ...state.battery, ...action.battery },
      };

    case 'ADD_RUMINATION_LOG': {
      const nextGam = awardActionXp(state.gamification, 'sensory', 15, null, todayIso);
      return {
        ...state,
        ruminationLogs: [action.log, ...state.ruminationLogs].slice(0, 30),
        gamification: nextGam,
      };
    }

    case 'CLEAR_RUMINATION_LOGS':
      return { ...state, ruminationLogs: [] };

    case 'TOGGLE_DECOY_ITEM': {
      const exists = state.decoyCompletedIds.includes(action.id);
      return {
        ...state,
        decoyCompletedIds: exists
          ? state.decoyCompletedIds.filter((id) => id !== action.id)
          : [...state.decoyCompletedIds, action.id],
      };
    }

    case 'UPDATE_PRIVACY':
      return {
        ...state,
        privacy: { ...state.privacy, ...action.privacy },
      };

    case 'UPDATE_APP_SETTINGS':
      return {
        ...state,
        updates: { ...state.updates, ...action.updates },
      };

    case 'AWARD_XP':
      return {
        ...state,
        gamification: awardActionXp(
          state.gamification,
          action.skill,
          action.amount,
          action.loopSlot ?? null,
          todayIso
        ),
      };

    case 'IMPORT_STATE':
      return {
        ...action.nextState,
        gamification: resolveDayRollover(action.nextState.gamification, todayIso),
      };

    case 'RESET_ALL':
      return createDefaultState(todayIso);

    case 'DAY_ROLLOVER':
      return {
        ...state,
        gamification: resolveDayRollover(state.gamification, action.todayIso),
      };

    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isSosOpen: boolean;
  setIsSosOpen: (open: boolean) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  isNeutralView: boolean;
  enterNeutralView: () => void;
  exitNeutralView: () => void;
  updateStatus: AppUpdateStatus;
  runUpdateCheck: (manual?: boolean) => Promise<void>;
  installPendingUpdate: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    const loaded = loadState();
    return {
      ...loaded,
      gamification: resolveDayRollover(loaded.gamification, getTodayIso()),
    };
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('today');
  const [isSosOpen, setIsSosOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNeutralView, setIsNeutralView] = useState<boolean>(() => state.privacy.startInNeutralView);
  const [updateStatus, setUpdateStatus] = useState<AppUpdateStatus>({
    checking: false,
    installedVersion: APP_VERSION,
    latestVersion: null,
    updateAvailable: false,
    pendingNextLoad: false,
    lastCheckedAt: null,
    error: null,
  });

  const lastEscTimeRef = useRef<number>(0);
  const lastCheckMsRef = useRef<number>(0);
  const updatesConfigRef = useRef(state.updates);
  updatesConfigRef.current = state.updates;

  // Persist state locally
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply calm theme class
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dusk') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Apply FocusFlow / Organizador Diário document title & favicon disguise
  useEffect(() => {
    applyDocumentDisguise(isNeutralView, state.languageMode === 'pt_all' ? 'ptBr' : 'en');
  }, [isNeutralView, state.languageMode]);

  // Double-Escape hotkey -> instant Neutral View
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const now = Date.now();
        if (now - lastEscTimeRef.current <= 600) {
          setIsSosOpen(false);
          setIsSettingsOpen(false);
          setIsNeutralView(true);
          lastEscTimeRef.current = 0;
        } else {
          lastEscTimeRef.current = now;
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Optional idle auto-hide timer
  useEffect(() => {
    const mins = state.privacy.idleAutoHideMinutes;
    if (!mins || isNeutralView) return;

    let timerId: number | undefined;
    const resetTimer = () => {
      if (timerId) window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        setIsSosOpen(false);
        setIsSettingsOpen(false);
        setIsNeutralView(true);
      }, mins * 60_000);
    };

    const events = ['pointerdown', 'keydown', 'scroll'];
    events.forEach((ev) => window.addEventListener(ev, resetTimer, { passive: true }));
    resetTimer();

    return () => {
      if (timerId) window.clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
    };
  }, [state.privacy.idleAutoHideMinutes, isNeutralView]);

  const enterNeutralView = () => {
    setIsSosOpen(false);
    setIsSettingsOpen(false);
    setIsNeutralView(true);
  };

  const exitNeutralView = () => {
    setIsNeutralView(false);
  };

  const installPendingUpdate = useCallback(async () => {
    await applyAppUpdate();
  }, []);

  const runUpdateCheck = useCallback(async (manual = false) => {
    lastCheckMsRef.current = Date.now();
    setUpdateStatus((prev) => ({ ...prev, checking: true, error: null }));
    const res = await checkForAppUpdate();

    if (res.status === 'error') {
      setUpdateStatus((prev) => ({
        ...prev,
        checking: false,
        lastCheckedAt: res.checkedAt,
        error: manual ? (res.error ?? 'Check failed') : null,
      }));
      return;
    }

    const updateAvailable = res.status === 'update_available';
    const cfg = updatesConfigRef.current;

    if (updateAvailable && res.latestVersion && !manual && cfg.autoUpdateEnabled) {
      let alreadyReloadedVersion: string | null = null;
      try {
        alreadyReloadedVersion = window.sessionStorage.getItem('sg_reloaded_version');
      } catch {
        alreadyReloadedVersion = null;
      }

      if (
        cfg.installMode === 'idle' &&
        !hasActiveUnsavedInput() &&
        alreadyReloadedVersion !== res.latestVersion
      ) {
        try {
          window.sessionStorage.setItem('sg_reloaded_version', res.latestVersion);
        } catch {
          // ignore
        }
        setUpdateStatus({
          checking: false,
          installedVersion: res.installedVersion,
          latestVersion: res.latestVersion,
          updateAvailable: true,
          pendingNextLoad: false,
          lastCheckedAt: res.checkedAt,
          error: null,
          releaseUrl: res.releaseUrl,
        });
        await applyAppUpdate();
        return;
      }
    }

    setUpdateStatus({
      checking: false,
      installedVersion: res.installedVersion,
      latestVersion: res.latestVersion,
      updateAvailable,
      pendingNextLoad: updateAvailable && cfg.autoUpdateEnabled,
      lastCheckedAt: res.checkedAt,
      error: null,
      releaseUrl: res.releaseUrl,
    });
  }, []);

  // Automatic update check on boot, visibilitychange, and configured interval
  useEffect(() => {
    if (!state.updates.autoUpdateEnabled) return;

    const bootTimer = window.setTimeout(() => {
      void runUpdateCheck(false);
    }, 1500);

    const intervalMs = state.updates.checkIntervalMinutes * 60_000;
    const intervalId = window.setInterval(() => {
      void runUpdateCheck(false);
    }, intervalMs);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastCheckMsRef.current > 60_000) {
        void runUpdateCheck(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.clearTimeout(bootTimer);
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [state.updates.autoUpdateEnabled, state.updates.checkIntervalMinutes, runUpdateCheck]);

  // Reload cleanly when a newly activated Service Worker replaces an existing controller
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    const hadControllerAtMount = Boolean(navigator.serviceWorker.controller);
    let reloaded = false;
    const onControllerChange = () => {
      if (!hadControllerAtMount || reloaded) return;
      reloaded = true;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
    };
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        activeTab,
        setActiveTab,
        isSosOpen,
        setIsSosOpen,
        isSettingsOpen,
        setIsSettingsOpen,
        isNeutralView,
        enterNeutralView,
        exitNeutralView,
        updateStatus,
        runUpdateCheck,
        installPendingUpdate,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
