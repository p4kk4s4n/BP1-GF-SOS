import { EN_LOCALE, LocaleDict } from '../locales/en';
import { PT_BR_LOCALE } from '../locales/pt-BR';
import { LanguageMode, VocativeMode } from '../types/domain';

export function getUiLocale(mode: LanguageMode): LocaleDict {
  return mode === 'pt_all' ? PT_BR_LOCALE : EN_LOCALE;
}

export function getPrimaryScriptLang(mode: LanguageMode): 'ptBr' | 'en' {
  return mode === 'en_all' ? 'en' : 'ptBr';
}

export function resolveVocative(mode: VocativeMode, customVocative: string): string {
  switch (mode) {
    case 'amor':
      return 'Amor';
    case 'vida':
      return 'Vida';
    case 'bem':
      return 'Bem';
    case 'custom':
      return customVocative.trim();
    case 'none':
    default:
      return '';
  }
}

function capitalizeLeading(s: string): string {
  const match = s.match(/^([“"'\[\s]*)(.)(.*)$/s);
  if (!match) return s;
  return `${match[1]}${match[2].toUpperCase()}${match[3]}`;
}

/**
 * Injects the user's preferred vocative ({VOC_START}, {VOC_MID}) or strips pet names cleanly when set to 'none'.
 */
export function applyVocative(
  text: string,
  mode: VocativeMode,
  customVocative: string,
  lang: 'en' | 'ptBr'
): string {
  const voc = resolveVocative(mode, customVocative);
  let out = text;

  if (voc) {
    out = out.replace(/\{VOC_START\}/g, `${voc}, `);
    out = out.replace(/\{VOC_MID\}/g, `, ${voc.toLowerCase() === voc ? voc : voc}`);
    out = out.replace(/\bamor\b(?=[,!])/gi, (m) => (m[0] === 'A' ? voc : voc.toLowerCase()));
  } else {
    // Strip placeholders cleanly and capitalize the following letter
    out = out.replace(/\{VOC_START\}([a-zà-ú])/gi, (_, c: string) => c.toUpperCase());
    out = out.replace(/\{VOC_START\}/g, '');
    out = out.replace(/\{VOC_MID\}/g, '');

    if (lang === 'ptBr') {
      out = out
        .replace(/^([“"'\s]*)(Oi\s+)?(amor|vida|bem),\s*/i, '$1')
        .replace(/,\s*(amor|vida|bem)([,.!?])/gi, '$2');
      out = capitalizeLeading(out);
    } else {
      out = out
        .replace(/^([“"'\s]*)(Hey\s+)?(love|amor|vida),\s*/i, '$1')
        .replace(/,\s*(love|amor|vida)([,.!?])/gi, '$2');
      out = capitalizeLeading(out);
    }
  }

  return out;
}
