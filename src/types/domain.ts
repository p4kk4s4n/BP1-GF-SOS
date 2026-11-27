import type { GreenZoneDraft, PostTalkReflection } from '../greenZone/greenZoneTypes';

export type LocationContext = 'us_home' | 'brazil_visit' | 'long_distance';

export type LanguageMode = 'en_coach_pt_speak' | 'pt_all' | 'en_all';
export type VocativeMode = 'amor' | 'vida' | 'bem' | 'custom' | 'none';

export type CyclePhase =
  | 'menstrual'
  | 'follicular'
  | 'ovulatory'
  | 'early_luteal'
  | 'late_luteal'
  | 'unknown';

export type WeatherState =
  | 'euthymic'
  | 'adhd_overwhelm'
  | 'elevated_mixed'
  | 'depressive';

export type RadarSignal =
  | 'sleep_reduced'
  | 'racing_speed'
  | 'accusation_spike'
  | 'preteen_screen_clash'
  | 'brazil_us_transition';

export interface RadarEntry {
  date: string; // YYYY-MM-DD
  cyclePhase: CyclePhase;
  weatherState: WeatherState;
  signals: RadarSignal[];
  note?: string;
}

export type BoundaryAlertLevel = 'steady' | 'elevated_watch' | 'safety_protocol';

export interface DailyForecast {
  communicationMode: string;
  modeBadge: string;
  modeDetail: string;
  careActionTitle: string;
  careActionDetail: string;
  literalMindReminder: string;
  boundaryAlertLevel: BoundaryAlertLevel;
  prodromalWarning?: string;
}

export interface BilingualText {
  en: string;
  ptBr: string;
  literalBridgeNote?: string;
  toneCue?: string;
}

export type ScenarioCategory =
  | 'comparison'
  | 'rsd_affect'
  | 'financial_outings'
  | 'kid_overload'
  | 'prodromal_safety'
  | 'long_distance_reentry'
  | 'depressive_trough';

export type ScenarioPackId =
  | 'financial_work'
  | 'comparisons'
  | 'cabin_fever'
  | 'autistic_comms'
  | 'bipolar_escalations'
  | 'parenting_overwhelm';

export type SosTriggerTag =
  | 'money_job'
  | 'compared'
  | 'never_go_out'
  | 'cold_robotic'
  | 'late_night'
  | 'kids_chaos';

export interface ScenarioChoice {
  id: string;
  label: string;
  quality: 'best' | 'partial' | 'trap';
  explanation: string;
}

export interface ScenarioDrill {
  id: string;
  title: string;
  pack: ScenarioPackId;
  sosTag: SosTriggerTag;
  category: ScenarioCategory;
  likelyState: string;
  frameworks: string[];
  triggerContext: string;
  literalQuote: string;
  nervousSystemReality: string;
  literalTrapWarning: string;
  factualRealityCheck: string;
  script: BilingualText;
  boundaryFallback: BilingualText;
  detoxChecklist: [string, string, string];
  options: ScenarioChoice[];
  xpReward: number;
}

export type QuestAudience =
  | 'outing_kids'
  | 'outing_couple'
  | 'touch_free_affection'
  | 'autistic_recharge';
export type EnergyLevel = 'low' | 'medium' | 'high';
export type TimeBucket = '5m' | '15_30m' | '1_2h';
export type SensoryCost = 'low' | 'medium' | 'high';

export interface CareQuest {
  id: string;
  title: string;
  location: LocationContext | 'any';
  audience: QuestAudience;
  energy: EnergyLevel;
  timeBucket?: TimeBucket;
  sensoryCost?: SensoryCost;
  recommendedWeather?: WeatherState[];
  recommendedCycles?: CyclePhase[];
  avoidWeather?: WeatherState[];
  durationLabel: string;
  whyItWorks: string;
  executiveChecklist: string[];
  verbalScript?: BilingualText;
  isCustom?: boolean;
}

export type RitualCategory =
  | 'sensory_reset'
  | 'unmasking'
  | 'special_interest'
  | 'green_zone_script';

export interface EnergyRitual {
  id: string;
  title: string;
  category: RitualCategory;
  durationMinutes: number;
  instructions: string;
  script?: BilingualText;
  isCustom?: boolean;
}

export interface CustomScript {
  id: string;
  title: string;
  tag: string;
  script: BilingualText;
}

export interface SosFlow {
  id: string;
  sosTag: SosTriggerTag;
  title: string;
  subtitle: string;
  likelyState: string;
  literalVsNervousSystem: string;
  anchorFact: string;
  leapScript: BilingualText;
  timeoutScript: BilingualText;
  returnScript: BilingualText;
  detoxChecklist: [string, string, string];
}

export type RuminationDistortion =
  | 'hyperbole'
  | 'mixed_irritability'
  | 'rsd_projection'
  | 'cultural_intensity';

export interface RuminationLog {
  id: string;
  timestamp: string;
  literalQuote: string;
  distortionTypes: RuminationDistortion[];
  distortionType?: RuminationDistortion;
  factualAnchor: string;
}

export interface GeminiSettings {
  apiKey: string;
  modelId: string;
  availableModels: string[];
  lastVerifiedAt: string | null;
}

export interface ConversationReflection {
  id: string;
  createdAt: string;
  durationSeconds: number;
  source: 'neutral_view' | 'decode_view';
  title: string;
  summary: string;
  nervousSystemInterpretation: string;
  evaluation: string;
  suggestedScript: BilingualText;
  savedScriptId?: string;
  modelUsed: string;
}

export interface SafetyPlan {
  psychiatristName: string;
  psychiatristPhone: string;
  trustedAllyName: string;
  trustedAllyPhone: string;
  greenZoneTriggers: string;
  preAgreedActions: string;
  localNotes: string;
}

export type SkillKey = 'decoding' | 'shielding' | 'care' | 'sensory';

export interface DailyLoopState {
  date: string;
  radarDone: boolean;
  drillDone: boolean;
  questDone: boolean;
}

export interface GamificationState {
  xp: Record<SkillKey, number>;
  activeDaysCount: number;
  graceShields: number;
  lastActiveDate: string | null;
  lastShieldMessage: string | null;
  dailyLoop: DailyLoopState;
  completedScenarioIds: string[];
  completedQuestIdsToday: string[];
  completedRitualIdsToday: string[];
}

export interface PrivacySettings {
  pinHash: string | null;
  idleAutoHideMinutes: 0 | 2 | 5 | 10;
  startInNeutralView: boolean;
}

export interface UpdateSettings {
  autoUpdateEnabled: boolean;
  installMode: 'idle' | 'next_load';
  checkIntervalMinutes: 15 | 30 | 60;
}

export interface CycleConfig {
  useEstimator: boolean;
  lastPeriodStart: string | null;
  avgCycleLength: number;
}

export interface BatteryState {
  sensoryLoad: number; // 0-100 (higher = heavier load)
  maskingFatigue: number; // 0-100
  ruminationLoop: number; // 0-100
}

export interface AppState {
  version: 1;
  theme: 'sand' | 'dusk';
  locationContext: LocationContext;
  preferredScriptLang: 'en' | 'ptBr';
  languageMode: LanguageMode;
  vocativeMode: VocativeMode;
  customVocative: string;
  cycleConfig: CycleConfig;
  radarHistory: Record<string, RadarEntry>;
  safetyPlan: SafetyPlan;
  gamification: GamificationState;
  battery: BatteryState;
  checklistProgress: Record<string, Record<number, boolean>>;
  favoriteQuestIds: string[];
  favoriteScriptIds: string[];
  favoriteRitualIds: string[];
  customQuests: CareQuest[];
  customScripts: CustomScript[];
  customRituals: EnergyRitual[];
  greenZoneDrafts: GreenZoneDraft[];
  greenZoneReflections: PostTalkReflection[];
  ruminationLogs: RuminationLog[];
  conversationReflections: ConversationReflection[];
  decoyCompletedIds: string[];
  privacy: PrivacySettings;
  updates: UpdateSettings;
  gemini: GeminiSettings;
}
