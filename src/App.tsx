import React from 'react';
import { AppShell } from './components/layout/AppShell';
import { NeutralView } from './components/layout/NeutralView';
import { TodayView } from './components/today/TodayView';
import { RadarView } from './components/radar/RadarView';
import { DecodeView } from './components/decode/DecodeView';
import { CareView } from './components/care/CareView';
import { EnergyView } from './components/energy/EnergyView';
import { GreenZonePlannerView } from './greenZone/GreenZonePlannerView';
import { SosOverlay } from './components/sos/SosOverlay';
import { SettingsModal } from './components/settings/SettingsModal';
import { AppStateProvider, useAppState } from './state/store';

const SteadyGroundApp: React.FC = () => {
  const { activeTab, isNeutralView } = useAppState();

  if (isNeutralView) {
    return <NeutralView />;
  }

  return (
    <>
      <AppShell>
        {activeTab === 'today' && <TodayView />}
        {activeTab === 'radar' && <RadarView />}
        {activeTab === 'decode' && <DecodeView />}
        {activeTab === 'planner' && <GreenZonePlannerView />}
        {activeTab === 'care' && <CareView />}
        {activeTab === 'energy' && <EnergyView />}
      </AppShell>
      <SosOverlay />
      <SettingsModal />
    </>
  );
};

export function App() {
  return (
    <AppStateProvider>
      <SteadyGroundApp />
    </AppStateProvider>
  );
}

export default App;
