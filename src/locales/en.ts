import { DecoyHabit } from '../data/seedDecoy';

export interface LocaleDict {
  appTagline: string;
  nav: {
    today: string;
    radar: string;
    decode: string;
    planner: string;
    care: string;
    energy: string;
  };
  location: {
    us_home: string;
    brazil_visit: string;
    long_distance: string;
  };
  topBar: {
    sosShort: string;
    sosFull: string;
    neutralView: string;
    quickDiscretion: string;
    escHintPrefix: string;
    escHintSuffix: string;
    langPill: {
      en_coach_pt_speak: string;
      pt_all: string;
      en_all: string;
    };
  };
  langModes: {
    en_coach_pt_speak: { label: string; desc: string };
    pt_all: { label: string; desc: string };
    en_all: { label: string; desc: string };
  };
  scriptCard: {
    speakPtBrBadge: string;
    speakEnBadge: string;
    conveysInEn: string;
    ptBrPeek: string;
    deliveryCue: string;
    whyNatives: string;
    hidePragmatics: string;
    copy: string;
    copied: string;
  };
  neutralView: {
    documentTitle: string;
    brand: string;
    subtitle: string;
    doneSuffix: string;
    progressTitle: string;
    progressDesc: string;
    footerNote: string;
    switchWorkspace: string;
    voiceNoteIdle: string;
    voiceNoteRecording: string;
    voiceNoteSaved: string;
    pinTitle: string;
    pinSubtitle: string;
    pinError: string;
    cancel: string;
    habits: DecoyHabit[];
  };
  settings: {
    title: string;
    displaySection: string;
    calmTheme: string;
    warmSand: string;
    calmDusk: string;
    languageModeLabel: string;
    vocativeLabel: string;
    vocativeHint: string;
    vocativeOptions: {
      amor: string;
      vida: string;
      bem: string;
      custom: string;
      none: string;
    };
    customVocativePlaceholder: string;
    privacySection: string;
    enterNeutral: string;
    idleAutoHide: string;
    startNeutral: string;
    updatesSection: string;
    installedVersion: string;
    latestVersion: string;
    upToDate: string;
    updateAvailable: string;
    autoUpdateLabel: string;
    installModeLabel: string;
    installIdle: string;
    installNextLoad: string;
    checkIntervalLabel: string;
    checkNow: string;
    checking: string;
    installNow: string;
    stagedNextLoad: string;
    installAppBtn: string;
    installedAsApp: string;
    installAppHint: string;
    geminiSection: string;
    geminiKeyLabel: string;
    geminiKeyHint: string;
    geminiTestBtn: string;
    geminiTestingBtn: string;
    geminiModelLabel: string;
    cycleSection: string;
    backupSection: string;
  };
  views: {
    todayKicker: string;
    todayTitle: string;
    todaySub: string;
    radarTitle: string;
    radarSub: string;
    decodeTitle: string;
    careTitle: string;
    careSub: string;
    energyTitle: string;
    energySub: string;
    sosTitle: string;
    sosSub: string;
  };
  planner: {
    title: string;
    subtitle: string;
    tabs: {
      blueprints: string;
      builder: string;
      queue: string;
    };
    readinessTitle: string;
    batteryLabel: string;
    preflightTitle: string;
    preflightBattery: string;
    preflightKids: string;
    preflightHardStop: string;
    glanceToggle: string;
    glanceClose: string;
    pivotsTitle: string;
    loadInBuilder: string;
    openSos: string;
    builderTitle: string;
    draftTitleLabel: string;
    draftLangLabel: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    timingOk: string;
    timingWarn: string;
    linterTitle: string;
    linterClean: string;
    applyRewrite: string;
    saveQueueBtn: string;
    saveDraftOnlyBtn: string;
    queuedListTitle: string;
    noDrafts: string;
    reflectionTitle: string;
    outcomeSmooth: string;
    outcomeMixed: string;
    outcomePaused: string;
    logReflectionBtn: string;
  };
}

export const EN_LOCALE: LocaleDict = {
  appTagline: 'Local-first calm companion',
  nav: {
    today: 'Today',
    radar: 'Radar',
    decode: 'Decode',
    planner: 'Plan',
    care: 'Care',
    energy: 'Energy',
  },
  location: {
    us_home: 'Painesville, OH',
    brazil_visit: 'Florestal · Betim',
    long_distance: 'Apart',
  },
  topBar: {
    sosShort: 'SOS',
    sosFull: 'SOS Shield',
    neutralView: 'Neutral View',
    quickDiscretion: 'Quick Discretion',
    escHintPrefix: 'Press',
    escHintSuffix: 'twice anytime to switch to FocusFlow.',
    langPill: {
      en_coach_pt_speak: 'EN→PT',
      pt_all: 'PT-BR',
      en_all: 'EN',
    },
  },
  langModes: {
    en_coach_pt_speak: {
      label: 'Coach EN · Speak PT-BR',
      desc: 'English coaching & literal traps; warm spoken PT-BR scripts with English conveyance.',
    },
    pt_all: {
      label: '100% Português (PT-BR)',
      desc: 'Full Brazilian Portuguese interface, spoken scripts & Organizador Diário decoy.',
    },
    en_all: {
      label: '100% English',
      desc: 'Full English interface & natural English scripts.',
    },
  },
  scriptCard: {
    speakPtBrBadge: 'Speak in PT-BR',
    speakEnBadge: 'Speak in EN',
    conveysInEn: 'Conveys in English:',
    ptBrPeek: 'Natural PT-BR:',
    deliveryCue: 'Delivery Cue:',
    whyNatives: 'Why Natives Say It This Way',
    hidePragmatics: 'Hide Note',
    copy: 'Copy',
    copied: 'Copied',
  },
  neutralView: {
    documentTitle: 'FocusFlow — Daily Planner',
    brand: 'FocusFlow',
    subtitle: 'Daily Habit & Task Log',
    doneSuffix: 'Done',
    progressTitle: 'Today’s Routine Progress',
    progressDesc: 'Consistent small blocks keep weekly household and work admin calm.',
    footerNote: 'Local offline workspace · Auto-saved',
    switchWorkspace: 'Switch Workspace',
    voiceNoteIdle: 'Voice Note',
    voiceNoteRecording: 'Recording',
    voiceNoteSaved: 'Saved',
    pinTitle: 'Enter 4-Digit PIN',
    pinSubtitle: 'Return to your private workspace',
    pinError: 'Incorrect PIN',
    cancel: 'Cancel',
    habits: [
      { id: 'dh-1', title: 'Clear primary work inbox to < 10 unread', category: 'Admin', estimate: '10 min' },
      { id: 'dh-2', title: 'Hydration check: 2L water goal', category: 'Health', estimate: 'Daily' },
      { id: 'dh-3', title: 'Review monthly utility & grocery log', category: 'Finance', estimate: '15 min' },
      { id: 'dh-4', title: 'Check kids’ school portal announcements', category: 'Household', estimate: '5 min' },
      { id: 'dh-5', title: '15-minute posture & shoulder stretch', category: 'Focus', estimate: '15 min' },
      { id: 'dh-6', title: 'Prep coffee setup & tomorrow’s priority list', category: 'Routine', estimate: '5 min' },
    ],
  },
  settings: {
    title: 'Settings, Language & Local Backup',
    displaySection: 'Theme, Language Mode & Vocative',
    calmTheme: 'Calm Theme',
    warmSand: 'Warm Sand',
    calmDusk: 'Calm Dusk',
    languageModeLabel: 'Split-Brain Language Mode',
    vocativeLabel: 'Partner Vocative in Scripts',
    vocativeHint: 'Choose "None / Neutral" during high-conflict moments so pet names never feel sarcastic.',
    vocativeOptions: {
      amor: 'Amor',
      vida: 'Vida',
      bem: 'Bem',
      custom: 'Custom Name',
      none: 'None / Neutral',
    },
    customVocativePlaceholder: 'First name or pet name',
    privacySection: 'Privacy & Neutral View',
    enterNeutral: 'Enter Neutral View',
    idleAutoHide: 'Idle Auto-Hide to Neutral View',
    startNeutral: 'Always open in Neutral View',
    updatesSection: 'App Updates & Version',
    installedVersion: 'Installed',
    latestVersion: 'Latest',
    upToDate: 'Up to date',
    updateAvailable: 'Update ready',
    autoUpdateLabel: 'Auto-check & apply updates',
    installModeLabel: 'Install timing',
    installIdle: 'Auto-install when idle',
    installNextLoad: 'Stage for next load',
    checkIntervalLabel: 'Check interval',
    checkNow: 'Check for Updates',
    checking: 'Checking…',
    installNow: 'Install Update Now',
    stagedNextLoad: 'Update staged — will apply automatically on next load.',
    installAppBtn: 'Install Application',
    installedAsApp: 'Installed as App',
    installAppHint: 'If no prompt appears, open your browser menu and choose Install App / Add to Home Screen.',
    geminiSection: 'Gemini AI Reflection (Local API Key)',
    geminiKeyLabel: 'Google Gemini API Key (stored locally only)',
    geminiKeyHint: 'Discovers live generateContent models for your key and auto-heals retired models.',
    geminiTestBtn: 'Test Key & Select Latest Model',
    geminiTestingBtn: 'Testing Key…',
    geminiModelLabel: 'Active Model',
    cycleSection: 'Optional Hormonal Cycle Estimator',
    backupSection: '100% Local Data Backup (Zero Cloud)',
  },
  views: {
    todayKicker: 'Daily 5-Minute Grounding Loop',
    todayTitle: 'Steady Today, One Step at a Time',
    todaySub: 'Protect your literal mind, lower household friction, and show touch-free care at $0 cost.',
    radarTitle: 'Dual-Cycle Radar Check-In',
    radarSub: '15-second non-clinical rhythm check to calibrate your words and boundaries today',
    decodeTitle: 'Literal-to-Emotional Decoder',
    careTitle: 'Zero-Cost Affection & “Going Out” Engine',
    careSub: '100% Touch-Free · $0 Cost · 100% Executive Load Carried by You (ages 9–13).',
    energyTitle: 'Autistic Cognitive Battery & Sensory Meter',
    energySub: 'Prevent burnout before shutdown hits.',
    sosTitle: 'SOS De-escalation Shield',
    sosSub: 'You are safe. Pause literal intake for 10 seconds.',
  },
  planner: {
    title: 'Green Zone Conversation Planner',
    subtitle: 'Time heavy topics safely, enforce the 45-second rule, and prepare calm pivot scripts.',
    tabs: {
      blueprints: 'Blueprints (12)',
      builder: '45-Sec Builder',
      queue: 'Queued & Log',
    },
    readinessTitle: 'Dual-Nervous-System Readiness Gate',
    batteryLabel: 'Your Autistic Battery',
    preflightTitle: '3-Item Autistic Pre-Flight Check',
    preflightBattery: 'My sensory/cognitive battery is above 50%',
    preflightKids: 'The 3 kids (9–13) are asleep or safely occupied — no mid-sentence interruptions',
    preflightHardStop: 'I have a hard stop of 10–15 minutes so this stays calm and focused',
    glanceToggle: 'Pocket 3-Bullet Glance Card',
    glanceClose: 'Show Full Script',
    pivotsTitle: 'What If She Pivots? (4 Live Branch Cards)',
    loadInBuilder: 'Customize in 45-Sec Builder',
    openSos: 'Open SOS Shield',
    builderTitle: '45-Second DEAR MAN / GIVE / LEAP Builder',
    draftTitleLabel: 'Topic Title',
    draftLangLabel: 'Draft Language',
    step1: '1. Warm Anchor (1 sentence — team goal, disarms RSD)',
    step2: '2. Concrete Observation — Zero Blame (1–2 sentences — "us vs. constraint")',
    step3: '3. Clear Boundary or Specific Proposal (1–2 sentences)',
    step4: '4. Low-Pressure Check-In (1 collaborative question)',
    timingOk: 'Within 45-Second Rule — concise for ADHD focus',
    timingWarn: 'Over ~45s / 105 words — trim facts so it doesn’t land like a lecture',
    linterTitle: 'RSD & Loyalty Landmine Detector',
    linterClean: 'Clean! Zero family, diagnostic, spreadsheet, or therapy-speak landmines detected.',
    applyRewrite: 'Use Calm Rewrite',
    saveQueueBtn: 'Save & Queue for Next Green Zone',
    saveDraftOnlyBtn: 'Save Draft',
    queuedListTitle: 'Saved & Queued Conversation Drafts',
    noDrafts: 'No saved drafts yet. Pick any blueprint or build a custom 45-second opener.',
    reflectionTitle: 'Post-Talk Reflection (+25 XP — Pausing Early Is a Win)',
    outcomeSmooth: 'Smooth',
    outcomeMixed: 'Mixed',
    outcomePaused: 'Paused Early (Win)',
    logReflectionBtn: 'Log Talk & Award +25 XP',
  },
};
