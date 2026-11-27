import { LintCategory, PhraseLintMatch } from './greenZoneTypes';

export interface SpokenTimingEstimate {
  words: number;
  seconds: number;
  overLimit: boolean;
}

export function estimateSpokenTiming(text: string): SpokenTimingEstimate {
  const words = text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const seconds = Math.round((words / 140) * 60);
  return {
    words,
    seconds,
    overLimit: words > 105 || seconds > 45,
  };
}

interface LintRule {
  id: string;
  category: LintCategory;
  pattern: RegExp;
  reason: string;
  suggestionEn: string;
  suggestionPtBr: string;
}

const LINT_RULES: LintRule[] = [
  {
    id: 'lint-family-en',
    category: 'extended_family',
    pattern:
      /\b(your family takes|sending money to your family|money going to your family|your relatives|support your family)\b/i,
    reason:
      'Direct mentions of her extended family’s financial drain spark intense cultural shame and loyalty rage.',
    suggestionEn:
      'With our fixed monthly commitments already spoken for, our flexible cash bucket is at zero right now.',
    suggestionPtBr:
      'Com os nossos compromissos fixos do mês já fechados, a parte livre do orçamento tá zerada agora.',
  },
  {
    id: 'lint-family-pt',
    category: 'extended_family',
    pattern:
      /\b(sua fam[ií]lia leva|mandando dinheiro.*fam[ií]lia|sustentar sua fam[ií]lia|dinheiro pra sua fam[ií]lia|parentes levam)\b/i,
    reason:
      'Citar a família dela como causa do aperto financeiro aciona vergonha e defesa imediata.',
    suggestionEn:
      'With our fixed monthly commitments already spoken for, our flexible cash bucket is at zero right now.',
    suggestionPtBr:
      'Com os nossos compromissos fixos do mês já fechados, a parte livre do orçamento tá zerada agora.',
  },
  {
    id: 'lint-abs-en',
    category: 'absolute_diagnostic',
    pattern:
      /\b(you always|you never|when you'?re manic|you'?re bipolar|you'?re overreacting|you'?re being dramatic)\b/i,
    reason:
      'Absolute ("always/never") and diagnostic labels trigger immediate RSD defensiveness.',
    suggestionEn:
      'When things get intense late at night, both of our brains run out of fuel—let’s protect sleep first.',
    suggestionPtBr:
      'Quando o cansaço bate forte desse jeito, nós dois ficamos sem fôlego—vamos proteger o descanso primeiro.',
  },
  {
    id: 'lint-abs-pt',
    category: 'absolute_diagnostic',
    pattern:
      /\b(voc[eê] sempre|voc[eê] nunca|voc[eê] t[aá] em crise|voc[eê] [eé] bipolar|man[ií]aca|voc[eê] exagera|nunca t[aá] satisfeita)\b/i,
    reason:
      'Rótulos absolutos (“você sempre/nunca”) ou diagnósticos (“em crise”) acendem defesa e escalada na hora.',
    suggestionEn:
      'When energy runs high or exhaustion hits, let’s pause and protect our calm together.',
    suggestionPtBr:
      'Quando o dia fica puxado assim, vale mais a gente segurar a onda e proteger nossa paz juntos.',
  },
  {
    id: 'lint-math-en',
    category: 'spreadsheet_lecture',
    pattern: /\b(spreadsheet|bank statement|do the math|we have no budget|look at the numbers)\b/i,
    reason:
      'Rigid spreadsheet lecturing feels cold and controlling to an ADHD nervous system.',
    suggestionEn:
      'I need my sleep and non-work hours to stay steady for you and the 3 kids, so let’s pick a $0 outing.',
    suggestionPtBr:
      'Eu preciso guardar energia pra estar inteiro com você e as 3 crianças—vamos escolher um passeio gratuito.',
  },
  {
    id: 'lint-math-pt',
    category: 'spreadsheet_lecture',
    pattern: /\b(planilha|extrato|faz as contas|n[aã]o temos or[çc]amento|olha os n[uú]meros)\b/i,
    reason:
      'Trazer planilha, extrato ou “não temos orçamento” seco soa frio e gera rejeição na mente TDAH.',
    suggestionEn:
      'Our flexible cash bucket is spoken for this week, so let’s plan a zero-cost change of scenery.',
    suggestionPtBr:
      'A parte livre das contas já tá comprometida essa semana, então bora sair pra esparecer sem gastar nada.',
  },
  {
    id: 'lint-therapy-pt',
    category: 'therapy_speak',
    pattern:
      /\b(valido seus sentimentos|ou[çc]o sua frustra[çc][aã]o|limite saud[aá]vel|sistema sensorial|sobrecarga sensorial|me regular|posteriormente)\b/i,
    reason:
      'Frases clínicas de consultório soam robóticas ou distantes no português falado do dia a dia.',
    suggestionEn:
      'My head got scrambled with the noise—I’m taking 20 quiet minutes to clear the dust and come right back.',
    suggestionPtBr:
      'Minha cabeça deu uma travada com tanto barulho—vou tirar 20 minutinhos quieto pra baixar a poeira da mente e já volto, tá?',
  },
];

export function lintConversationDraft(text: string): PhraseLintMatch[] {
  const found: PhraseLintMatch[] = [];
  for (const rule of LINT_RULES) {
    const match = text.match(rule.pattern);
    if (match) {
      found.push({
        id: rule.id,
        category: rule.category,
        matchedPhrase: match[0],
        reason: rule.reason,
        suggestionEn: rule.suggestionEn,
        suggestionPtBr: rule.suggestionPtBr,
      });
    }
  }
  return found;
}
