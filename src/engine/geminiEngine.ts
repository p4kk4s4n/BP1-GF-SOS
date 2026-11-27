import { BilingualText, LanguageMode } from '../types/domain';

export interface RawGeminiModelInfo {
  name?: string;
  supportedGenerationMethods?: string[];
}

export interface GeminiReflectionPayload {
  title: string;
  summary: string;
  nervousSystemInterpretation: string;
  evaluation: string;
  suggestedScript: BilingualText;
  modelUsed: string;
}

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';
const EXCLUDED_MODALITIES = /tts|image|imagen|veo|embedding|aqa|audio|live/i;

function scoreModelRank(id: string): number {
  let score = 0;
  const versionMatch = id.match(/gemini-(\d+)(?:\.(\d+))?/i);
  if (versionMatch) {
    const major = Number(versionMatch[1]) || 0;
    const minor = Number(versionMatch[2]) || 0;
    score += major * 100 + minor * 10;
  }
  if (/flash-lite/i.test(id)) score += 28;
  else if (/flash/i.test(id)) score += 35;
  else if (/pro/i.test(id)) score += 30;

  if (/latest/i.test(id)) score -= 8;
  if (/preview|exp/i.test(id)) score -= 4;
  return score;
}

/**
 * Filters raw `/v1beta/models` entries to active `generateContent` models
 * suitable for multimodal/text JSON reflection and ranks newest/most capable first.
 */
export function filterAndRankGeminiModels(rawModels: RawGeminiModelInfo[]): string[] {
  const seen = new Set<string>();
  const valid: string[] = [];

  for (const m of rawModels) {
    if (!m?.name) continue;
    const methods = m.supportedGenerationMethods ?? [];
    if (!methods.includes('generateContent')) continue;

    const cleanId = m.name.replace(/^models\//, '').trim();
    if (!cleanId || EXCLUDED_MODALITIES.test(cleanId) || seen.has(cleanId)) continue;
    seen.add(cleanId);
    valid.push(cleanId);
  }

  return valid.sort((a, b) => scoreModelRank(b) - scoreModelRank(a) || a.localeCompare(b));
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
  fetchFn: typeof fetch = fetch
): Promise<Response> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchFn(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    globalThis.clearTimeout(timer);
  }
}

export async function discoverGeminiModels(
  apiKey: string,
  timeoutMs = 8000,
  fetchFn: typeof fetch = fetch
): Promise<string[]> {
  const key = apiKey.trim();
  if (!key) throw new Error('Enter a Gemini API key first.');

  const res = await fetchWithTimeout(
    `${GEMINI_BASE_URL}/models?pageSize=100`,
    {
      method: 'GET',
      headers: {
        'x-goog-api-key': key,
      },
    },
    timeoutMs,
    fetchFn
  );

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Model discovery failed (HTTP ${res.status})${errText ? `: ${errText.slice(0, 140)}` : ''}`);
  }

  const data = (await res.json()) as { models?: RawGeminiModelInfo[] };
  const ranked = filterAndRankGeminiModels(data.models ?? []);
  if (ranked.length === 0) {
    throw new Error('No compatible generateContent models were returned for this API key.');
  }
  return ranked;
}

async function probeModel(
  apiKey: string,
  modelId: string,
  timeoutMs = 8000,
  fetchFn: typeof fetch = fetch
): Promise<{ ok: boolean; status: number; error?: string }> {
  const res = await fetchWithTimeout(
    `${GEMINI_BASE_URL}/models/${encodeURIComponent(modelId)}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey.trim(),
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: 'Reply with OK' }] }],
        generationConfig: { maxOutputTokens: 64 },
      }),
    },
    timeoutMs,
    fetchFn
  );

  if (res.ok) return { ok: true, status: res.status };
  const errBody = await res.text().catch(() => '');
  return {
    ok: false,
    status: res.status,
    error: `HTTP ${res.status}${errBody ? `: ${errBody.slice(0, 120)}` : ''}`,
  };
}

/**
 * Discovers live models for the supplied key, probes candidates in ranked order,
 * and returns + verifies a working `modelId`.
 */
export async function verifyGeminiKeyAndSelectModel(
  apiKey: string,
  preferredModel?: string,
  fetchFn: typeof fetch = fetch
): Promise<{ ok: boolean; modelId?: string; availableModels: string[]; error?: string }> {
  try {
    const availableModels = await discoverGeminiModels(apiKey, 8000, fetchFn);
    const orderedCandidates = preferredModel && availableModels.includes(preferredModel)
      ? [preferredModel, ...availableModels.filter((m) => m !== preferredModel)]
      : availableModels;

    let lastError = 'Verification failed.';
    for (const candidate of orderedCandidates.slice(0, 4)) {
      const probe = await probeModel(apiKey, candidate, 8000, fetchFn);
      if (probe.ok) {
        return {
          ok: true,
          modelId: candidate,
          availableModels,
        };
      }
      lastError = probe.error ?? `HTTP ${probe.status}`;
      if (probe.status !== 404 && probe.status !== 400) {
        break;
      }
    }

    return { ok: false, availableModels, error: lastError };
  } catch (err) {
    return {
      ok: false,
      availableModels: [],
      error: err instanceof Error ? err.message : 'Unable to verify Gemini API key.',
    };
  }
}

const REFLECTION_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    title: { type: 'STRING' },
    summary: { type: 'STRING' },
    nervousSystemInterpretation: { type: 'STRING' },
    evaluation: { type: 'STRING' },
    suggestedScript: {
      type: 'OBJECT',
      properties: {
        en: { type: 'STRING' },
        ptBr: { type: 'STRING' },
        toneCue: { type: 'STRING' },
        literalBridgeNote: { type: 'STRING' },
      },
      required: ['en', 'ptBr'],
    },
  },
  required: ['title', 'summary', 'nervousSystemInterpretation', 'evaluation', 'suggestedScript'],
};

function extractResponseText(data: unknown): string {
  const root = data as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const parts = root?.candidates?.[0]?.content?.parts ?? [];
  return parts.map((p) => p.text ?? '').join('\n').trim();
}

export async function analyzeConversationAudio(params: {
  apiKey: string;
  modelId?: string;
  audioBase64: string;
  mimeType: string;
  radarContext?: string;
  languageMode?: LanguageMode;
  onModelHealed?: (newModelId: string, discoveredModels?: string[]) => void;
  fetchFn?: typeof fetch;
}): Promise<GeminiReflectionPayload> {
  const fetchFn = params.fetchFn ?? fetch;
  const key = params.apiKey.trim();
  if (!key) {
    throw new Error('Configure and test your Gemini API key in Settings first.');
  }

  let discoveredModels: string[] = [];
  let candidateModel = params.modelId?.trim() || '';
  if (!candidateModel) {
    discoveredModels = await discoverGeminiModels(key, 8000, fetchFn);
    candidateModel = discoveredModels[0];
    params.onModelHealed?.(candidateModel, discoveredModels);
  }

  const promptText = [
    'You are a calm, objective relationship coach assisting an autistic husband married to a Brazilian wife with Bipolar Disorder Type 1 and ADHD, raising 3 pre-teens (ages 9-13).',
    'Constraints for any suggested script: $0/R$0 budget, 100% touch-free affection, avoid JADE (Justify, Argue, Defend, Explain), avoid diagnosing or attacking her extended family, use LEAP + DBT GIVE/FAST validation + calm personal energy boundary.',
    params.radarContext ? `Current household/radar context: ${params.radarContext}` : '',
    `User interface language preference: ${params.languageMode ?? 'en_coach_pt_speak'}.`,
    'Listen carefully to the attached audio recording and return JSON with:',
    '- title: short descriptive title (3-7 words)',
    '- summary: objective, non-judgmental 2-3 sentence summary of what happened',
    '- nervousSystemInterpretation: clear explanation of likely Bipolar/ADHD/RSD/hormonal vs. autistic literal dynamics in the audio (no blame)',
    '- evaluation: what helped de-escalate or where JADE / shutdown / escalation traps appeared',
    '- suggestedScript: custom recovery/future script with `en` (English conveyance), `ptBr` (warm natural Brazilian Portuguese speech without stiff textbook grammar), `toneCue`, and `literalBridgeNote`.',
  ]
    .filter(Boolean)
    .join('\n');

  const callModel = async (targetModel: string) =>
    fetchWithTimeout(
      `${GEMINI_BASE_URL}/models/${encodeURIComponent(targetModel)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': key,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: promptText },
                {
                  inlineData: {
                    mimeType: params.mimeType || 'audio/webm',
                    data: params.audioBase64,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 1.0,
            maxOutputTokens: 2048,
            responseMimeType: 'application/json',
            responseSchema: REFLECTION_RESPONSE_SCHEMA,
          },
        }),
      },
      45000,
      fetchFn
    );

  const tried = new Set<string>([candidateModel]);
  let activeModel = candidateModel;
  let response = await callModel(activeModel);

  // Automatic 404 model self-healing per gemini-api-key-setup spec
  if (response.status === 404) {
    if (discoveredModels.length === 0) {
      discoveredModels = await discoverGeminiModels(key, 8000, fetchFn);
    }
    const nextCandidates = discoveredModels.filter((m) => !tried.has(m));
    for (const fallbackModel of nextCandidates) {
      tried.add(fallbackModel);
      const retryRes = await callModel(fallbackModel);
      if (retryRes.ok) {
        activeModel = fallbackModel;
        response = retryRes;
        params.onModelHealed?.(fallbackModel, discoveredModels);
        break;
      }
      if (retryRes.status !== 404) {
        response = retryRes;
        break;
      }
    }
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Gemini analysis failed (HTTP ${response.status})${errText ? `: ${errText.slice(0, 160)}` : ''}`);
  }

  const rawJson = await response.json();
  const text = extractResponseText(rawJson);
  const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const parsed = JSON.parse(cleaned) as Partial<GeminiReflectionPayload>;

  return {
    title: parsed.title?.trim() || 'Post-Conversation Reflection Script',
    summary: parsed.summary?.trim() || 'Summary unavailable.',
    nervousSystemInterpretation:
      parsed.nervousSystemInterpretation?.trim() || 'Interpretation unavailable.',
    evaluation: parsed.evaluation?.trim() || 'Evaluation unavailable.',
    suggestedScript: {
      en: parsed.suggestedScript?.en?.trim() || 'I hear how heavy this feels right now. Let’s take 20 minutes to breathe and revisit calmly.',
      ptBr:
        parsed.suggestedScript?.ptBr?.trim() ||
        'Eu entendo que isso tá pesado agora. Vamos respirar 20 minutinhos e conversar com calma depois.',
      toneCue: parsed.suggestedScript?.toneCue?.trim(),
      literalBridgeNote: parsed.suggestedScript?.literalBridgeNote?.trim(),
    },
    modelUsed: activeModel,
  };
}
