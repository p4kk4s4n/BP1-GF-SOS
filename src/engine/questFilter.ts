import { CareQuest, RadarEntry, SensoryCost, TimeBucket } from '../types/domain';

/**
 * Merges custom user quests and seed quests cleanly by unique `id`
 * so `localStorage` upgrades never duplicate or drop items.
 */
export function mergeCatalogById(
  customQuests: CareQuest[],
  seedQuests: CareQuest[]
): CareQuest[] {
  const seen = new Set<string>();
  const merged: CareQuest[] = [];
  for (const q of [...customQuests, ...seedQuests]) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      merged.push(q);
    }
  }
  return merged;
}

export function getEffectiveSensoryCost(q: CareQuest): SensoryCost {
  return q.sensoryCost ?? q.energy;
}

export function getEffectiveTimeBucket(q: CareQuest): TimeBucket {
  if (q.timeBucket) return q.timeBucket;
  const dur = q.durationLabel.toLowerCase();
  if (dur.includes('hr') || dur.includes('60') || dur.includes('75') || dur.includes('90')) {
    return '1_2h';
  }
  if (dur.includes('3 min') || dur.includes('4 min') || dur.includes('5 min') || dur.includes('10 min')) {
    return '5m';
  }
  return '15_30m';
}

/**
 * Matches an item to today's Radar check-in while protecting against
 * high-sensory overload during Elevated/Mixed states or depleted Autistic Battery (<50%).
 */
export function isRecommendedForToday(
  q: CareQuest,
  todayEntry: RadarEntry | null,
  batteryPct: number
): boolean {
  const sensory = getEffectiveSensoryCost(q);

  if (batteryPct < 50 && sensory === 'high') {
    return false;
  }

  if (!todayEntry) {
    return sensory !== 'high';
  }

  if (todayEntry.weatherState === 'elevated_mixed' && sensory === 'high') {
    return false;
  }

  if (q.avoidWeather?.includes(todayEntry.weatherState)) {
    return false;
  }

  const matchesWeather = Boolean(q.recommendedWeather?.includes(todayEntry.weatherState));
  const matchesCycle =
    todayEntry.cyclePhase !== 'unknown' &&
    Boolean(q.recommendedCycles?.includes(todayEntry.cyclePhase));

  if (q.recommendedWeather || q.recommendedCycles) {
    return matchesWeather || matchesCycle;
  }

  return true;
}
