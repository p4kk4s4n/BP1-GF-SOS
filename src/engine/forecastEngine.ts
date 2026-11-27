import {
  BoundaryAlertLevel,
  CyclePhase,
  DailyForecast,
  LocationContext,
  RadarEntry,
  WeatherState,
} from '../types/domain';

function getRecentDates(anchorIso: string, count: number): string[] {
  const baseMs = Date.parse(`${anchorIso}T00:00:00Z`);
  if (Number.isNaN(baseMs)) return [anchorIso];
  const dates: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const d = new Date(baseMs - i * 86_400_000);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

function getLocationCareAction(
  weather: WeatherState,
  cycle: CyclePhase,
  location: LocationContext
): { title: string; detail: string } {
  if (location === 'long_distance') {
    if (weather === 'elevated_mixed') {
      return {
        title: 'Low-Friction Voice Note + Zero Text Debate',
        detail:
          'Avoid rapid-fire text back-and-forth across time zones. Send one calm 45-second bilingual voice note acknowledging she is carrying the kids in Brazil, and handle one US admin task silently.',
      };
    }
    if (weather === 'depressive') {
      return {
        title: 'Warm Specific Appreciation Voice Note (No Fixing)',
        detail:
          'Record a 60-second voice note naming two specific things she did well this week. Do not offer advice or ask rapid logistical questions.',
      };
    }
    return {
      title: 'Take Over One US/School Admin Burden Completely',
      detail:
        'Check school emails, forms, or logistics from the US and send a single calm summary: "Handled X and Y so you do not have to think about it tonight."',
    };
  }

  if (location === 'brazil_visit') {
    if (weather === 'elevated_mixed' || cycle === 'late_luteal') {
      return {
        title: 'Absorb the 3-Kid Evening Screen & Dinner Bottleneck',
        detail:
          'Step in early before kids (ages 9–13) push back on screens. Handle dinner prep and kitchen cleanup quietly, and set down a fresh cafezinho with zero questions asked.',
      };
    }
    if (weather === 'adhd_overwhelm') {
      return {
        title: 'Plan a $0 Late-Afternoon Praça or SESC Walk (100% Packed by You)',
        detail:
          'Check a free SESC event or nearby praça, handle all kid transitions, pack water and snacks, and invite her with zero prep required from her.',
      };
    }
    return {
      title: 'Thermos Cafezinho + Mirante or Neighborhood Walk',
      detail:
        'Break indoor stagnation without spending money: brew cafezinho at home, organize the kids for a 45-minute sunset walk, and take 100% of the logistics.',
    };
  }

  // us_home
  if (weather === 'elevated_mixed') {
    return {
      title: 'Protective Calm + Silent Household Reset',
      detail:
        'Reduce verbal back-and-forth. Quietly reset the kitchen or handle the 9–13yo evening wind-down so she has room to decompress without feeling judged.',
    };
  }
  if (weather === 'adhd_overwhelm' || cycle === 'late_luteal') {
    return {
      title: 'Zero-Decision Evening Takeover + Fresh Cafezinho',
      detail:
        'Eliminate choices ("What do you want for dinner?"). Decide, prep, manage the kids’ screen transitions, and leave a warm snack or coffee nearby without hovering or physical touch.',
    };
  }
  if (weather === 'depressive') {
    return {
      title: 'Quiet Parallel Presence + Written Appreciation',
      detail:
        'Drop expectations for outings or big talks today. Handle dinner and kids calmly, and leave a short handwritten or text note naming one thing you genuinely appreciate about her.',
    };
  }
  return {
    title: 'Zero-Cost Novelty Outing (100% Planned & Packed by You)',
    detail:
      'Use a free library museum pass, golden-hour park trail with homemade pipoca, or photo challenge with the 3 kids so she gets out of the house feeling cared for—not like the cruise director.',
  };
}

/**
 * Computes Today's Care & Shield Forecast combining Hormonal Cycle, Bipolar/ADHD Weather,
 * recent sleep flags, and US/Brazil/Long-Distance context.
 */
export function computeDailyForecast(
  entry: RadarEntry | null,
  history: Record<string, RadarEntry>,
  location: LocationContext
): DailyForecast {
  if (!entry) {
    return {
      communicationMode: 'Log Today’s 15-Second Radar Check-In',
      modeBadge: 'Awaiting Check-In',
      modeDetail:
        'Select her approximate hormonal phase (or Unknown) and today’s Bipolar/ADHD weather state to calibrate communication scripts and boundary alerts.',
      careActionTitle: 'Start With a Calm Baseline Check',
      careActionDetail:
        'Notice her sleep, speech pace, and energy before engaging in logistical talks or pre-teen screen negotiations.',
      literalMindReminder:
        'Your literal brain looks for objective accuracy; pause first to check whether she is seeking emotional co-regulation rather than data.',
      boundaryAlertLevel: 'steady',
    };
  }

  const recent4Dates = getRecentDates(entry.date, 4);
  const reducedSleepCount = recent4Dates.reduce((count, d) => {
    const item = d === entry.date ? entry : history[d];
    return item && item.signals.includes('sleep_reduced') ? count + 1 : count;
  }, 0);

  const hasSleepLossToday = entry.signals.includes('sleep_reduced');
  const hasRacingSpeed = entry.signals.includes('racing_speed');
  const hasAccusationSpike = entry.signals.includes('accusation_spike');
  const isLateLuteal = entry.cyclePhase === 'late_luteal' || entry.cyclePhase === 'early_luteal';

  let boundaryAlertLevel: BoundaryAlertLevel = 'steady';
  let prodromalWarning: string | undefined;

  if (
    reducedSleepCount >= 2 ||
    (entry.weatherState === 'elevated_mixed' && (hasSleepLossToday || hasRacingSpeed))
  ) {
    boundaryAlertLevel = 'safety_protocol';
    prodromalWarning =
      reducedSleepCount >= 2
        ? `Reduced sleep logged on ${reducedSleepCount} of the last 4 days. Sleep loss is a primary Bipolar I escalation signal—shift from relationship debate to sleep protection and review your Safety & Medical Support Card.`
        : 'Elevated/Mixed state paired with sleep loss or racing speed signals potential prodromal escalation. Keep interactions brief, non-confrontational, and consult your pre-agreed Safety & Medical Support Card.';
  } else if (
    entry.weatherState === 'elevated_mixed' ||
    hasAccusationSpike ||
    (entry.cyclePhase === 'late_luteal' && entry.weatherState === 'adhd_overwhelm')
  ) {
    boundaryAlertLevel = 'elevated_watch';
  }

  const care = getLocationCareAction(entry.weatherState, entry.cyclePhase, location);

  if (entry.weatherState === 'elevated_mixed') {
    return {
      communicationMode: 'Validate Emotion Only — Zero Logic or Debate Today',
      modeBadge: boundaryAlertLevel === 'safety_protocol' ? 'Safety Protocol Active' : 'Storm Shield Mode',
      modeDetail: isLateLuteal
        ? 'Mixed/irritable Bipolar energy is amplified by luteal hormone drop. Arguments over facts, money, or fairness will pour fuel on nervous-system arousal. Use LEAP validation and calm 20-minute timeouts if accusations escalate.'
        : 'High nervous-system velocity and confrontation risk. Do not correct timeline details or defend against sweeping generalizations in the moment.',
      careActionTitle: care.title,
      careActionDetail: care.detail,
      literalMindReminder:
        'Words like "never," "always," or comparisons to other husbands are pressure-release valves for internal agitation—not literal performance reviews of you.',
      boundaryAlertLevel,
      prodromalWarning,
    };
  }

  if (entry.weatherState === 'adhd_overwhelm') {
    return {
      communicationMode: 'Executive Relief Mode — Eliminate Decisions & Questions',
      modeBadge: 'Low-Friction Support',
      modeDetail:
        entry.cyclePhase === 'late_luteal' || entry.cyclePhase === 'menstrual'
          ? 'Estrogen drop sharply lowers ADHD dopamine and executive function. Rapid-fire clarifying questions feel like interrogation right now—make simple decisions unilaterally and state your plan gently.'
          : 'Decision fatigue and sensory/kid overload are high. Offer 1 concrete option instead of open-ended questions.',
      careActionTitle: care.title,
      careActionDetail: care.detail,
      literalMindReminder:
        'When your autistic brain asks 4 clarifying questions to be helpful, her ADHD brain may experience it as extra cognitive load. Keep prompts down to 1 yes/no choice.',
      boundaryAlertLevel,
      prodromalWarning,
    };
  }

  if (entry.weatherState === 'depressive') {
    return {
      communicationMode: 'Quiet Presence — Warm Support Without Toxic Positivity',
      modeBadge: 'Low-Demand Care',
      modeDetail:
        'Low dopamine and self-critical guilt make pep talks or problem-solving feel invalidating. Keep expectations low, handle practical chores quietly, and express steady warmth without pressuring touch or big plans.',
      careActionTitle: care.title,
      careActionDetail: care.detail,
      literalMindReminder:
        'If she says "I am failing at everything," treat it as depressive pain rather than a statement to debate with spreadsheets of evidence.',
      boundaryAlertLevel,
      prodromalWarning,
    };
  }

  // Euthymic
  return {
    communicationMode:
      entry.cyclePhase === 'late_luteal'
        ? 'Warm & Predictable — Gentle Buffer Around Transitions'
        : 'Green Zone — Collaborate, Plan & Share Autistic Needs Calmly',
    modeBadge: boundaryAlertLevel === 'elevated_watch' ? 'Steady With Watch' : 'Green Zone Connection',
    modeDetail:
      entry.cyclePhase === 'late_luteal'
        ? 'Mood baseline is steady, though late luteal fatigue can lower frustration tolerance around pre-teen routines. Keep plans simple and low-cost.'
        : 'Best window for calm teamwork: align on the week’s kid logistics, share one Green-Zone Autistic Needs script so she knows your quietness isn’t rejection, and schedule a $0 outing.',
    careActionTitle: care.title,
    careActionDetail: care.detail,
    literalMindReminder:
      'Use calm Green Zone windows to explain your processing style proactively so misunderstandings don’t compound during harder weeks.',
    boundaryAlertLevel,
    prodromalWarning,
  };
}
