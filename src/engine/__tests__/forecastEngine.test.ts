import { describe, expect, it } from 'vitest';
import { computeDailyForecast } from '../forecastEngine';
import { estimateCyclePhase } from '../cycleEstimator';
import { RadarEntry } from '../../types/domain';

describe('estimateCyclePhase', () => {
  it('returns unknown when date is missing or overdue past 45 days', () => {
    expect(estimateCyclePhase(null, 28, '2026-11-26').phase).toBe('unknown');
    expect(estimateCyclePhase('2026-09-01', 28, '2026-11-26').phase).toBe('unknown');
  });

  it('estimates follicular and late luteal accurately', () => {
    expect(estimateCyclePhase('2026-11-18', 28, '2026-11-26').phase).toBe('follicular');
    expect(estimateCyclePhase('2026-11-02', 28, '2026-11-26').phase).toBe('late_luteal');
  });
});

describe('computeDailyForecast', () => {
  it('returns Green Zone mode for euthymic + follicular', () => {
    const today: RadarEntry = {
      date: '2026-11-26',
      cyclePhase: 'follicular',
      weatherState: 'euthymic',
      signals: [],
    };
    const forecast = computeDailyForecast(today, { [today.date]: today }, 'us_home');
    expect(forecast.boundaryAlertLevel).toBe('steady');
    expect(forecast.modeBadge).toContain('Green Zone');
    expect(forecast.prodromalWarning).toBeUndefined();
  });

  it('uses Executive Relief mode for Late Luteal + ADHD Overwhelm without false safety crisis', () => {
    const today: RadarEntry = {
      date: '2026-11-26',
      cyclePhase: 'late_luteal',
      weatherState: 'adhd_overwhelm',
      signals: ['preteen_screen_clash'],
    };
    const forecast = computeDailyForecast(today, { [today.date]: today }, 'us_home');
    expect(forecast.boundaryAlertLevel).toBe('elevated_watch');
    expect(forecast.communicationMode).toContain('Executive Relief');
    expect(forecast.careActionTitle).toContain('Zero-Decision');
  });

  it('escalates to safety_protocol when sleep_reduced is logged >= 2 times in last 4 days', () => {
    const history: Record<string, RadarEntry> = {
      '2026-11-24': {
        date: '2026-11-24',
        cyclePhase: 'follicular',
        weatherState: 'euthymic',
        signals: ['sleep_reduced'],
      },
      '2026-11-26': {
        date: '2026-11-26',
        cyclePhase: 'follicular',
        weatherState: 'elevated_mixed',
        signals: ['sleep_reduced'],
      },
    };
    const forecast = computeDailyForecast(history['2026-11-26'], history, 'us_home');
    expect(forecast.boundaryAlertLevel).toBe('safety_protocol');
    expect(forecast.prodromalWarning).toBeTruthy();
  });

  it('handles unknown cycle phase cleanly and adapts care to Brazil & Long-Distance', () => {
    const today: RadarEntry = {
      date: '2026-11-26',
      cyclePhase: 'unknown',
      weatherState: 'euthymic',
      signals: [],
    };
    const br = computeDailyForecast(today, {}, 'brazil_visit');
    const ld = computeDailyForecast(today, {}, 'long_distance');
    expect(br.careActionTitle).toContain('Mirante');
    expect(ld.careActionTitle).toContain('US/School Admin');
  });
});
