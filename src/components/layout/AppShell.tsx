import React from 'react';
import {
  Activity,
  BatteryCharging,
  CalendarCheck2,
  Compass,
  EyeOff,
  HeartHandshake,
  Home,
  Languages,
  MessageSquareHeart,
  Moon,
  Plane,
  Settings,
  ShieldAlert,
  Sun,
  Wifi,
} from 'lucide-react';
import { getUiLocale } from '../../engine/bilingualEngine';
import { getTodayIso } from '../../engine/storage';
import { assessGreenZoneReadiness } from '../../greenZone/readinessGate';
import { ActiveTab, useAppState } from '../../state/store';
import { LanguageMode, LocationContext } from '../../types/domain';

const LOCATION_CYCLE: { id: LocationContext; icon: React.FC<{ className?: string }> }[] = [
  { id: 'us_home', icon: Home },
  { id: 'brazil_visit', icon: Plane },
  { id: 'long_distance', icon: Wifi },
];

const LANG_MODE_CYCLE: LanguageMode[] = ['en_coach_pt_speak', 'pt_all', 'en_all'];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    state,
    dispatch,
    activeTab,
    setActiveTab,
    setIsSosOpen,
    setIsSettingsOpen,
    enterNeutralView,
  } = useAppState();

  const locale = getUiLocale(state.languageMode);
  const todayIso = getTodayIso();
  const readiness = assessGreenZoneReadiness(state.radarHistory[todayIso] ?? null, state.battery);
  const hasQueuedGreenZone =
    readiness.herStatus === 'green' &&
    state.greenZoneDrafts.some((d) => d.queuedForGreenZone);

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'today', label: locale.nav.today, icon: Compass },
    { id: 'radar', label: locale.nav.radar, icon: Activity },
    { id: 'decode', label: locale.nav.decode, icon: MessageSquareHeart },
    { id: 'planner', label: locale.nav.planner, icon: CalendarCheck2 },
    { id: 'care', label: locale.nav.care, icon: HeartHandshake },
    { id: 'energy', label: locale.nav.energy, icon: BatteryCharging },
  ];

  const cycleLocation = () => {
    const idx = LOCATION_CYCLE.findIndex((l) => l.id === state.locationContext);
    const next = LOCATION_CYCLE[(idx + 1) % LOCATION_CYCLE.length];
    dispatch({ type: 'SET_LOCATION', location: next.id });
  };

  const cycleLanguageMode = () => {
    const idx = LANG_MODE_CYCLE.indexOf(state.languageMode);
    const next = LANG_MODE_CYCLE[(idx + 1) % LANG_MODE_CYCLE.length];
    dispatch({ type: 'SET_LANGUAGE_MODE', mode: next });
  };

  const activeLoc = LOCATION_CYCLE.find((l) => l.id === state.locationContext) ?? LOCATION_CYCLE[0];
  const LocIcon = activeLoc.icon;

  return (
    <div className="min-h-screen bg-sand-bg text-sand-text dark:bg-dusk-bg dark:text-dusk-text">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-sand-border bg-sand-card/95 backdrop-blur-sm dark:border-dusk-border dark:bg-dusk-card/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-1 px-2.5 py-2.5 sm:gap-2 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg">
              <Compass className="h-4 w-4" />
            </div>
            <div className="hidden min-w-0 sm:block">
              <span className="block truncate text-base font-semibold tracking-tight">
                SteadyGround
              </span>
              <span className="block text-[11px] text-sand-muted dark:text-dusk-muted">
                {locale.appTagline}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            {/* 1-Click Split-Brain Language Mode Toggle */}
            <button
              type="button"
              onClick={cycleLanguageMode}
              title={locale.langModes[state.languageMode].label}
              aria-label="Switch language mode"
              className="inline-flex items-center gap-1 rounded-xl border border-sand-border bg-sand-card px-2 py-1.5 text-[11px] font-semibold text-slatecalm hover:border-sage dark:border-dusk-border dark:bg-dusk-card dark:text-slatecalm-dark"
            >
              <Languages className="h-3.5 w-3.5 shrink-0" />
              <span>{locale.topBar.langPill[state.languageMode]}</span>
            </button>

            {/* Location Context Switcher */}
            <button
              type="button"
              onClick={cycleLocation}
              title="Switch household context: US Home / Brazil Visit / Long-Distance"
              className="inline-flex items-center gap-1 rounded-xl border border-sand-border bg-sand-subtle/70 px-2 py-1.5 text-[11px] font-medium hover:bg-sand-subtle dark:border-dusk-border dark:bg-dusk-subtle dark:hover:bg-dusk-border sm:gap-1.5 sm:px-2.5 sm:text-xs"
            >
              <LocIcon className="h-3.5 w-3.5 shrink-0 text-sage dark:text-sage-dark" />
              <span>{locale.location[activeLoc.id]}</span>
            </button>

            {/* Persistent 1-Tap SOS Shield */}
            <button
              type="button"
              onClick={() => setIsSosOpen(true)}
              className="inline-flex items-center gap-1 rounded-xl bg-clay px-2 py-1.5 text-[11px] font-semibold text-white hover:opacity-95 dark:bg-clay-dark dark:text-dusk-bg sm:gap-1.5 sm:px-2.5 sm:text-xs"
              aria-label="Open SOS De-escalation Shield"
            >
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">{locale.topBar.sosShort}</span>
              <span className="hidden sm:inline">{locale.topBar.sosFull}</span>
            </button>

            {/* 1-Tap Neutral View */}
            <button
              type="button"
              onClick={enterNeutralView}
              title="Neutral View (or press Esc twice)"
              className="inline-flex items-center gap-1.5 rounded-xl border border-sand-border bg-sand-card p-1.5 text-xs font-medium text-sand-muted hover:text-sand-text dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted dark:hover:text-dusk-text sm:px-2.5"
              aria-label="Switch to Neutral View"
            >
              <EyeOff className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              <span className="hidden md:inline">{locale.topBar.neutralView}</span>
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={() =>
                dispatch({ type: 'SET_THEME', theme: state.theme === 'sand' ? 'dusk' : 'sand' })
              }
              title={state.theme === 'sand' ? 'Calm Dusk' : 'Warm Sand'}
              className="rounded-xl border border-sand-border bg-sand-card p-1.5 text-sand-muted hover:text-sand-text dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted dark:hover:text-dusk-text"
              aria-label="Toggle theme"
            >
              {state.theme === 'sand' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            {/* Settings */}
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              title="Settings, PIN & Backup"
              className="rounded-xl border border-sand-border bg-sand-card p-1.5 text-sand-muted hover:text-sand-text dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted dark:hover:text-dusk-text"
              aria-label="Open Settings"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-5xl gap-6 px-3 pb-24 pt-4 sm:px-5 md:pb-10 md:pt-6">
        {/* Desktop Left Navigation Rail */}
        <aside className="hidden w-48 shrink-0 md:block">
          <nav className="sticky top-20 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              const showBadge = item.id === 'planner' && hasQueuedGreenZone;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
                      : 'text-sand-muted hover:bg-sand-subtle/70 hover:text-sand-text dark:text-dusk-muted dark:hover:bg-dusk-subtle dark:hover:text-dusk-text'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {showBadge && (
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active ? 'bg-white dark:bg-dusk-bg' : 'bg-sage dark:bg-sage-dark'
                      }`}
                      title="Active Green Zone + Queued Draft"
                    />
                  )}
                </button>
              );
            })}
            <div className="mt-6 rounded-xl border border-sand-border bg-sand-card p-3 text-xs text-sand-muted dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted">
              <p className="font-medium text-sand-text dark:text-dusk-text">
                {locale.topBar.quickDiscretion}
              </p>
              <p className="mt-1">
                {locale.topBar.escHintPrefix}{' '}
                <kbd className="rounded border border-sand-border px-1 dark:border-dusk-border">Esc</kbd>{' '}
                {locale.topBar.escHintSuffix}
              </p>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-sand-border bg-sand-card/95 backdrop-blur-sm dark:border-dusk-border dark:bg-dusk-card/95 md:hidden">
        <div className="grid grid-cols-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            const showBadge = item.id === 'planner' && hasQueuedGreenZone;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-medium ${
                  active
                    ? 'text-sage dark:text-sage-dark'
                    : 'text-sand-muted dark:text-dusk-muted'
                }`}
              >
                <span className="relative">
                  <Icon className="h-4 w-4" />
                  {showBadge && (
                    <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-sage dark:bg-sage-dark" />
                  )}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
