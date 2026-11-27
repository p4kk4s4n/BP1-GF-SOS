import { BatteryState, RadarEntry } from '../types/domain';
import { ReadinessAssessment } from './greenZoneTypes';

export function computeBatteryPct(battery: BatteryState): number {
  const avgDrain = Math.round(
    (battery.sensoryLoad + battery.maskingFatigue + battery.ruminationLoop) / 3
  );
  return Math.max(0, Math.min(100, 100 - avgDrain));
}

export function assessGreenZoneReadiness(
  todayEntry: RadarEntry | null,
  battery: BatteryState
): ReadinessAssessment {
  const batteryPct = computeBatteryPct(battery);
  const isBatteryReady = batteryPct >= 50;

  if (!todayEntry) {
    return {
      herStatus: 'amber_hold',
      canDeliverNow: false,
      headlineEn: 'Draft Only — Log Today’s Radar First',
      headlinePtBr: 'Só Rascunho — Faça o Check-In do Radar Primeiro',
      detailEn:
        'Check today’s hormonal phase and Bipolar/ADHD weather in Radar before initiating any heavy topic. You can build and queue your script right now.',
      detailPtBr:
        'Registre a fase do ciclo e o clima TDAH/Bipolar no Radar de hoje antes de puxar qualquer assunto sério. Você pode montar e deixar na fila agora.',
      batteryPct,
      isBatteryReady,
    };
  }

  const hasSleepLoss = todayEntry.signals.includes('sleep_reduced');
  const hasRacingSpeed = todayEntry.signals.includes('racing_speed');
  const hasAccusationSpike = todayEntry.signals.includes('accusation_spike');
  const isLateLuteal = todayEntry.cyclePhase === 'late_luteal';

  if (
    todayEntry.weatherState === 'elevated_mixed' ||
    todayEntry.weatherState === 'depressive' ||
    hasSleepLoss ||
    hasRacingSpeed ||
    (isLateLuteal && todayEntry.weatherState === 'adhd_overwhelm')
  ) {
    return {
      herStatus: 'red_hold',
      canDeliverNow: false,
      headlineEn: 'Draft Only — Hold Delivery Today',
      headlinePtBr: 'Só Rascunho — Segure a Entrega Hoje',
      detailEn:
        'Today’s Radar shows high vulnerability (mixed/elevated, depressive, sleep drop, or Late Luteal ADHD overwhelm). Structural talks fail in this biological window—build and queue your script for a calm Green Zone day.',
      detailPtBr:
        'O Radar de hoje mostra alta vulnerabilidade (estado misto/acelerado, depressivo, pouco sono ou TDAH + fase lútea tardia). Conversas estruturais falham nessa janela—monte e deixe na fila para um dia tranquilo.',
      batteryPct,
      isBatteryReady,
    };
  }

  if (
    todayEntry.weatherState === 'adhd_overwhelm' ||
    isLateLuteal ||
    hasAccusationSpike
  ) {
    return {
      herStatus: 'amber_hold',
      canDeliverNow: false,
      headlineEn: 'Draft Only — Caution Window',
      headlinePtBr: 'Só Rascunho — Janela de Cautela',
      detailEn:
        'Executive fatigue or pre-menstrual sensitivity is active. Keep today focused on validation and relief, and queue heavy planning talks for a steady Euthymic day.',
      detailPtBr:
        'Cansaço executivo ou sensibilidade pré-menstrual ativos hoje. Foque em acolhimento e alívio agora, e deixe conversas de alinhamento na fila para a próxima Zona Verde.',
      batteryPct,
      isBatteryReady,
    };
  }

  return {
    herStatus: 'green',
    canDeliverNow: isBatteryReady,
    headlineEn: isBatteryReady
      ? 'Green Light — Both Nervous Systems Ready'
      : 'Her Weather Is Green — Recharge Your Battery First',
    headlinePtBr: isBatteryReady
      ? 'Sinal Verde — Os Dois Lados Estão Calmos'
      : 'Ela Está na Zona Verde — Recarregue Sua Bateria Antes',
    detailEn: isBatteryReady
      ? 'Today’s Radar shows a steady Euthymic window and your cognitive battery is above 50%. Great time for a calm 45-second opener.'
      : 'Her Radar is steady, but your autistic battery is below 50%. Take a 15-minute quiet reset before opening a sensitive topic.',
    detailPtBr: isBatteryReady
      ? 'O Radar mostra um dia estável e sua bateria está acima de 50%. Ótima janela para uma abertura calma de 45 segundos.'
      : 'Ela está calma no Radar, mas sua bateria autista está abaixo de 50%. Tire 15 minutinhos de silêncio antes de puxar o assunto.',
    batteryPct,
    isBatteryReady,
  };
}
