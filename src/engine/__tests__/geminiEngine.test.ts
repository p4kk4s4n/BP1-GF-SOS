import { describe, expect, it, vi } from 'vitest';
import {
  analyzeConversationAudio,
  filterAndRankGeminiModels,
  verifyGeminiKeyAndSelectModel,
} from '../geminiEngine';

describe('geminiEngine live model discovery & 404 self-healing', () => {
  it('filters incompatible modalities and ranks active generateContent models cleanly', () => {
    const ranked = filterAndRankGeminiModels([
      { name: 'models/gemini-2.0-flash-exp', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/imagen-3.0-generate-002', supportedGenerationMethods: ['predict'] },
      { name: 'models/gemini-2.5-flash-preview-tts', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-2.5-pro', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/gemini-3-flash-preview', supportedGenerationMethods: ['generateContent'] },
      { name: 'models/text-embedding-004', supportedGenerationMethods: ['embedContent'] },
      { name: 'models/gemini-2.0-flash-live-001', supportedGenerationMethods: ['bidiGenerateContent', 'generateContent'] },
    ]);

    expect(ranked).toEqual([
      'gemini-3-flash-preview',
      'gemini-2.5-pro',
      'gemini-2.0-flash-exp',
    ]);
  });

  it('self-heals on HTTP 404 by discovering live models and persisting the working fallback', async () => {
    const healed: string[] = [];
    const mockFetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/v1beta/models?')) {
        return new Response(
          JSON.stringify({
            models: [
              { name: 'models/gemini-3-flash', supportedGenerationMethods: ['generateContent'] },
              { name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] },
            ],
          }),
          { status: 200 }
        );
      }
      if (url.includes('gemini-1.5-flash')) {
        return new Response('Not found', { status: 404 });
      }
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      title: 'Late-Night Overload Boundary',
                      summary: 'Both partners were exhausted after 11 PM.',
                      nervousSystemInterpretation: 'Elevated irritation meeting literal defensiveness.',
                      evaluation: 'Pause worked once tone stayed low.',
                      suggestedScript: {
                        en: 'Let us pause tonight and revisit tomorrow morning.',
                        ptBr: 'Vamos pausar agora e conversar amanhã cedo com calma.',
                      },
                    }),
                  },
                ],
              },
            },
          ],
        }),
        { status: 200 }
      );
    }) as unknown as typeof fetch;

    const result = await analyzeConversationAudio({
      apiKey: 'AIza-test-key',
      modelId: 'gemini-1.5-flash',
      audioBase64: 'AAAA',
      mimeType: 'audio/webm',
      onModelHealed: (next) => healed.push(next),
      fetchFn: mockFetch,
    });

    expect(result.modelUsed).toBe('gemini-3-flash');
    expect(healed).toEqual(['gemini-3-flash']);
    expect(result.suggestedScript.ptBr).toContain('amanhã');
  });

  it('verifies key and skips 404 candidate to select working model', async () => {
    const mockFetch = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/v1beta/models?')) {
        return new Response(
          JSON.stringify({
            models: [
              { name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] },
              { name: 'models/gemini-3-flash', supportedGenerationMethods: ['generateContent'] },
            ],
          }),
          { status: 200 }
        );
      }
      if (url.includes('gemini-3-flash:generateContent')) {
        return new Response('Retired', { status: 404 });
      }
      return new Response(JSON.stringify({ candidates: [] }), { status: 200 });
    }) as unknown as typeof fetch;

    const res = await verifyGeminiKeyAndSelectModel('AIza-test-key', undefined, mockFetch);
    expect(res.ok).toBe(true);
    expect(res.modelId).toBe('gemini-2.5-flash');
  });
});
