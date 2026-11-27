export const APP_VERSION = '1.1.0';
export const GITHUB_REPO = 'p4kk4s4n/BP1-GF-SOS';

export interface VersionManifest {
  version: string;
  releasedAt?: string;
  commit?: string;
  repo?: string;
}

export interface UpdateCheckResult {
  status: 'up_to_date' | 'update_available' | 'error';
  installedVersion: string;
  latestVersion: string | null;
  checkedAt: string;
  error?: string;
  releaseUrl?: string;
}

export interface AppUpdateStatus {
  checking: boolean;
  installedVersion: string;
  latestVersion: string | null;
  updateAvailable: boolean;
  pendingNextLoad: boolean;
  lastCheckedAt: string | null;
  error: string | null;
  releaseUrl?: string;
}

/**
 * Parses a SemVer string (with optional leading "v" and pre-release/build suffixes)
 * into a 3-element numeric tuple [major, minor, patch]. Returns null when invalid.
 */
export function parseSemverParts(raw: string): [number, number, number] | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().replace(/^v/i, '').split(/[-+]/)[0];
  if (!/^\d+(\.\d+){0,2}$/.test(cleaned)) return null;
  const parts = cleaned.split('.').map((n) => Number(n));
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0];
}

/**
 * Returns true strictly when `latest` represents a newer SemVer release than `current`.
 */
export function isNewerVersion(current: string, latest: string): boolean {
  const currParts = parseSemverParts(current);
  const nextParts = parseSemverParts(latest);
  if (!currParts || !nextParts) return false;

  for (let i = 0; i < 3; i += 1) {
    if (nextParts[i] > currParts[i]) return true;
    if (nextParts[i] < currParts[i]) return false;
  }
  return false;
}

/**
 * Checks whether the user currently has focus inside an editable field or
 * unsaved text inside a non-empty textarea so background auto-reloads stay non-disruptive.
 */
export function hasActiveUnsavedInput(): boolean {
  if (typeof document === 'undefined') return false;
  const active = document.activeElement as HTMLElement | null;
  if (active) {
    const tag = active.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable) {
      return true;
    }
  }
  const textareas = Array.from(document.querySelectorAll('textarea'));
  return textareas.some((ta) => ta.value.trim().length > 0);
}

async function fetchJsonWithTimeout<T>(url: string, timeoutMs: number, headers?: Record<string, string>): Promise<T> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      cache: 'no-store',
      headers,
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return (await response.json()) as T;
  } finally {
    globalThis.clearTimeout(timer);
  }
}

/**
 * Queries deployed `./version.json` (cache-busted) first, then falls back to
 * GitHub Releases API if the local manifest check fails.
 */
export async function checkForAppUpdate(options?: { timeoutMs?: number }): Promise<UpdateCheckResult> {
  const timeoutMs = options?.timeoutMs ?? 8000;
  const checkedAt = new Date().toISOString();

  try {
    const manifest = await fetchJsonWithTimeout<VersionManifest>(
      `./version.json?t=${Date.now()}`,
      timeoutMs
    );
    if (manifest && typeof manifest.version === 'string' && parseSemverParts(manifest.version)) {
      const latest = manifest.version.replace(/^v/i, '');
      const updateAvailable = isNewerVersion(APP_VERSION, latest);
      return {
        status: updateAvailable ? 'update_available' : 'up_to_date',
        installedVersion: APP_VERSION,
        latestVersion: latest,
        checkedAt,
        releaseUrl: `https://github.com/${GITHUB_REPO}/releases`,
      };
    }
  } catch {
    // Fall through to GitHub Releases lookup
  }

  try {
    const release = await fetchJsonWithTimeout<{ tag_name?: string; html_url?: string }>(
      `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`,
      timeoutMs,
      { Accept: 'application/vnd.github+json' }
    );
    if (release?.tag_name && parseSemverParts(release.tag_name)) {
      const latest = release.tag_name.replace(/^v/i, '');
      const updateAvailable = isNewerVersion(APP_VERSION, latest);
      return {
        status: updateAvailable ? 'update_available' : 'up_to_date',
        installedVersion: APP_VERSION,
        latestVersion: latest,
        checkedAt,
        releaseUrl: release.html_url || `https://github.com/${GITHUB_REPO}/releases/latest`,
      };
    }
  } catch (err) {
    return {
      status: 'error',
      installedVersion: APP_VERSION,
      latestVersion: null,
      checkedAt,
      error: err instanceof Error ? err.message : 'Unable to reach update server.',
    };
  }

  return {
    status: 'error',
    installedVersion: APP_VERSION,
    latestVersion: null,
    checkedAt,
    error: 'No valid version manifest found.',
  };
}

/**
 * Applies a pending Service Worker update or clears browser caches and reloads the app.
 */
export async function applyAppUpdate(): Promise<void> {
  if (typeof window === 'undefined') return;

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.update().catch(() => undefined);
        if (reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
          await new Promise((resolve) => window.setTimeout(resolve, 350));
          window.location.reload();
          return;
        }
      }
    }

    if (typeof caches !== 'undefined') {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    }
  } catch {
    // Proceed cleanly to reload
  }

  window.location.reload();
}
