import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Volume2 } from 'lucide-react';
import { getDefaultPragmatics } from '../../data/ptBrPragmatics';
import {
  applyVocative,
  getPrimaryScriptLang,
  getUiLocale,
} from '../../engine/bilingualEngine';
import { useAppState } from '../../state/store';
import { BilingualText } from '../../types/domain';

interface BilingualScriptCardProps {
  label?: string;
  script: BilingualText;
  className?: string;
}

export const BilingualScriptCard: React.FC<BilingualScriptCardProps> = ({
  label = 'Suggested Script',
  script,
  className = '',
}) => {
  const { state } = useAppState();
  const locale = getUiLocale(state.languageMode);
  const defaultLang = getPrimaryScriptLang(state.languageMode);
  const [lang, setLang] = useState<'en' | 'ptBr'>(defaultLang);
  const [showPragmatics, setShowPragmatics] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLang(getPrimaryScriptLang(state.languageMode));
  }, [state.languageMode]);

  const ptText = applyVocative(script.ptBr, state.vocativeMode, state.customVocative, 'ptBr');
  const enText = applyVocative(script.en, state.vocativeMode, state.customVocative, 'en');
  const activeText = lang === 'ptBr' ? ptText : enText;

  const fallbackPragmatics = getDefaultPragmatics(label);
  const toneCue = script.toneCue ?? fallbackPragmatics.toneCue;
  const literalBridgeNote = script.literalBridgeNote ?? fallbackPragmatics.literalBridgeNote;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const isSplitBrain = state.languageMode === 'en_coach_pt_speak';

  return (
    <div
      className={`rounded-xl border border-sand-border bg-sand-subtle/60 p-3.5 dark:border-dusk-border dark:bg-dusk-subtle/70 ${className}`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wide text-sage dark:text-sage-dark">
            {label}
          </span>
          {isSplitBrain && lang === 'ptBr' && (
            <span className="rounded-md bg-sage-soft px-1.5 py-0.5 text-[10px] font-semibold text-sage dark:bg-sage-darkSoft dark:text-sage-dark">
              {locale.scriptCard.speakPtBrBadge}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex rounded-lg border border-sand-border bg-sand-card p-0.5 text-xs dark:border-dusk-border dark:bg-dusk-card">
            <button
              type="button"
              onClick={() => setLang('ptBr')}
              className={`rounded-md px-2 py-0.5 font-medium transition-colors ${
                lang === 'ptBr'
                  ? 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
                  : 'text-sand-muted hover:text-sand-text dark:text-dusk-muted dark:hover:text-dusk-text'
              }`}
            >
              PT-BR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-md px-2 py-0.5 font-medium transition-colors ${
                lang === 'en'
                  ? 'bg-sage text-white dark:bg-sage-dark dark:text-dusk-bg'
                  : 'text-sand-muted hover:text-sand-text dark:text-dusk-muted dark:hover:text-dusk-text'
              }`}
            >
              EN
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg border border-sand-border bg-sand-card px-2 py-1 text-xs font-medium text-sand-muted hover:text-sand-text dark:border-dusk-border dark:bg-dusk-card dark:text-dusk-muted dark:hover:text-dusk-text"
            aria-label="Copy script"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-sage dark:text-sage-dark" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? locale.scriptCard.copied : locale.scriptCard.copy}</span>
          </button>
        </div>
      </div>

      <p className="text-sm font-medium leading-relaxed text-sand-text dark:text-dusk-text">
        {activeText}
      </p>

      {/* Split-Brain English Conveyance Sub-caption */}
      {isSplitBrain && lang === 'ptBr' && (
        <p className="mt-2 rounded-lg bg-sand-card/75 px-2.5 py-1.5 text-xs text-sand-muted dark:bg-dusk-card/75 dark:text-dusk-muted">
          <strong className="text-sand-text dark:text-dusk-text">
            {locale.scriptCard.conveysInEn}{' '}
          </strong>
          {enText}
        </p>
      )}

      {/* Vocal Delivery & Prosody Cue + Why Natives Say It This Way */}
      {lang === 'ptBr' && (
        <div className="mt-2.5 space-y-1.5 border-t border-sand-border/60 pt-2 dark:border-dusk-border/60">
          <p className="flex items-start gap-1.5 text-[11px] text-sand-muted dark:text-dusk-muted">
            <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slatecalm dark:text-slatecalm-dark" />
            <span>
              <strong className="text-sand-text dark:text-dusk-text">
                {locale.scriptCard.deliveryCue}{' '}
              </strong>
              {toneCue}
            </span>
          </p>

          <button
            type="button"
            onClick={() => setShowPragmatics((v) => !v)}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-slatecalm hover:underline dark:text-slatecalm-dark"
          >
            <span>
              {showPragmatics ? locale.scriptCard.hidePragmatics : locale.scriptCard.whyNatives}
            </span>
            {showPragmatics ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>

          {showPragmatics && (
            <p className="rounded-lg bg-slatecalm-soft/50 px-2.5 py-1.5 text-[11px] leading-relaxed text-sand-text dark:bg-slatecalm-darkSoft/50 dark:text-dusk-text">
              {literalBridgeNote}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
