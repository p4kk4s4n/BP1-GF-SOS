export interface PragmaticsTip {
  toneCue: string;
  literalBridgeNote: string;
}

export function getDefaultPragmatics(label = ''): PragmaticsTip {
  const low = label.toLowerCase();

  if (low.includes('timeout') || low.includes('exit') || low.includes('fallback') || low.includes('boundary')) {
    return {
      toneCue:
        'Speak 15% slower than hers • Warm, low chest voice • Uncross arms • Stop talking immediately after the last word—do not add facts.',
      literalBridgeNote:
        'Ending with a soft check like “tá?” turns a hard limit into attachment reassurance instead of a cold ultimatum.',
    };
  }

  if (low.includes('return') || low.includes('check-in')) {
    return {
      toneCue:
        'Calm steady pace • Neutral open posture • Keep it under 15 seconds without rehashing the argument.',
      literalBridgeNote:
        'Offering two simple concrete options (“só te ouvir” or “assumir o jantar”) removes ADHD decision pressure.',
    };
  }

  if (low.includes('outing') || low.includes('invite') || low.includes('cafezinho')) {
    return {
      toneCue:
        'Light, relaxed tone • Set items down gently or speak casually without hovering for applause.',
      literalBridgeNote:
        'Phrases like “esparecer a cabeça” and “zero trabalho pra você” frame care as pure relief rather than another obligation.',
    };
  }

  if (low.includes('green-zone') || low.includes('calm')) {
    return {
      toneCue:
        'Warm conversational pace • Sit side-by-side if easier • Pause briefly after the final question.',
      literalBridgeNote:
        'Everyday words like “minha cabeça deu uma travada” sound human and relatable—never clinical or lecturing.',
    };
  }

  return {
    toneCue:
      'Speak 15% slower than hers • Warm, low chest voice • Keep shoulders relaxed • Stop after the last sentence.',
    literalBridgeNote:
      'Warm Brazilian softeners (“olha só”, “juro”, “tá?”) lower Rejection Sensitive Dysphoria (RSD) without giving up your boundary.',
  };
}
