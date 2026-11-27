import { describe, expect, it } from 'vitest';
import { APP_VERSION, isNewerVersion, parseSemverParts } from '../updateEngine';
import { createDefaultState, exportStateJson, importStateJson } from '../storage';

describe('updateEngine SemVer & update settings', () => {
  it('detects newer SemVer releases including v-prefixed tags', () => {
    expect(isNewerVersion('1.0.0', '1.0.1')).toBe(true);
    expect(isNewerVersion('1.0.0', 'v1.1.0')).toBe(true);
    expect(isNewerVersion('v1.0.0', '2.0.0')).toBe(true);
    expect(isNewerVersion('1.2.3', '1.3.0')).toBe(true);
  });

  it('returns false for equal, older, or malformed versions', () => {
    expect(isNewerVersion('1.0.0', '1.0.0')).toBe(false);
    expect(isNewerVersion('1.0.0', 'v1.0.0')).toBe(false);
    expect(isNewerVersion('1.2.0', '1.1.9')).toBe(false);
    expect(isNewerVersion('2.0.0', '1.9.9')).toBe(false);
    expect(isNewerVersion('1.0.0', 'invalid-tag')).toBe(false);
    expect(parseSemverParts('invalid')).toBeNull();
  });

  it('keeps APP_VERSION synchronized with 1.0.0 and enables autoUpdate by default', () => {
    expect(APP_VERSION).toBe('1.0.0');
    const state = createDefaultState('2026-11-27');
    expect(state.updates.autoUpdateEnabled).toBe(true);
    expect(state.updates.installMode).toBe('idle');
    expect(state.updates.checkIntervalMinutes).toBe(30);

    const roundTrip = importStateJson(exportStateJson(state));
    expect(roundTrip.state?.updates.autoUpdateEnabled).toBe(true);
  });
});
