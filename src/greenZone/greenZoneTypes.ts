import { BilingualText } from '../types/domain';

export type PivotBranchKey =
  | 'rsd_shame'
  | 'adhd_jump'
  | 'irritability_spike'
  | 'collaborative_yes';

export interface PivotBranch {
  key: PivotBranchKey;
  triggerQuote: BilingualText;
  response: BilingualText;
  coachingTip: string;
}

export interface GreenZoneBlueprint {
  id: string;
  title: string;
  titlePtBr: string;
  categoryTag: string;
  whyThisWorks: string;
  steps: {
    warmAnchor: BilingualText;
    observation: BilingualText;
    proposal: BilingualText;
    checkIn: BilingualText;
  };
  toneCue: string;
  literalBridgeNote: string;
  glanceBullets: [string, string, string];
  glanceBulletsPtBr: [string, string, string];
  pivots: [PivotBranch, PivotBranch, PivotBranch, PivotBranch];
}

export interface GreenZoneDraft {
  id: string;
  title: string;
  blueprintId?: string;
  warmAnchor: string;
  observation: string;
  proposal: string;
  checkIn: string;
  draftLang: 'ptBr' | 'en';
  queuedForGreenZone: boolean;
  updatedAt: string;
  glanceKeywords: [string, string, string];
}

export type ReflectionOutcome = 'smooth' | 'mixed' | 'paused_early';

export interface PostTalkReflection {
  id: string;
  draftId?: string;
  topicTitle: string;
  outcome: ReflectionOutcome;
  note: string;
  dateIso: string;
}

export type LintCategory =
  | 'extended_family'
  | 'absolute_diagnostic'
  | 'spreadsheet_lecture'
  | 'therapy_speak';

export interface PhraseLintMatch {
  id: string;
  category: LintCategory;
  matchedPhrase: string;
  reason: string;
  suggestionEn: string;
  suggestionPtBr: string;
}

export interface ReadinessAssessment {
  herStatus: 'green' | 'amber_hold' | 'red_hold';
  canDeliverNow: boolean;
  headlineEn: string;
  headlinePtBr: string;
  detailEn: string;
  detailPtBr: string;
  batteryPct: number;
  isBatteryReady: boolean;
}
