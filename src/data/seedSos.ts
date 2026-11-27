import { SosFlow } from '../types/domain';

export const SEED_SOS_FLOWS: SosFlow[] = [
  {
    id: 'sos-money-job',
    sosTag: 'money_job',
    title: 'Money / "Get Another Job"',
    subtitle: '“Drive Uber/99 at night… We have no budget…”',
    likelyState: 'Mixed-Irritable + Scarcity / Loyalty Stress',
    literalVsNervousSystem:
      'Her nervous system feels financially caged and panicked. Demanding night Uber or extra jobs is a distress flare—NOT a safe plan for a full-time working, autistic father of three.',
    anchorFact:
      'Anchor Fact: NEVER mention her extended family’s financial drain during an outburst (it sparks shame & loyalty rage). Hold a calm unilateral sleep/health boundary instead.',
    leapScript: {
      en: '“I also hate seeing the budget squeezed like this—it’s exhausting. But if I try to drive Uber at night without sleeping, I’ll crash completely and won’t be able to work or help with the kids. I’d rather protect my energy to stay steady here at home—and this weekend let’s get out for a zero-cost breather.”',
      ptBr: '“{VOC_START}eu também odeio ver o orçamento apertado desse jeito, dá uma angústia horrível mesmo. Só que se eu inventar de rodar Uber à noite sem dormir, eu pifo de vez e não dou conta nem do trabalho nem de cuidar das crianças com você. Prefiro guardar minha energia pra estar inteiro aqui em casa—e no fim de semana a gente dá um jeito de sair pra espairecer sem gastar nada.”',
      toneCue:
        'Speak 15% slower than hers • Warm low chest tone • Uncross arms • Stop after the final sentence without pulling up any bank app.',
      literalBridgeNote:
        '“Dá uma angústia horrível” & “pifo de vez” sound like real Brazilian teamwork and human limits—never cold spreadsheet excuses.',
    },
    timeoutScript: {
      en: '“I care about what you’re saying and I’m not brushing you off, I swear. My head is starting to spin with all this stress and I don’t want to snap back. I’m taking 20 quiet minutes in the bedroom to clear the dust and I’ll be right back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu me importo com o que você tá falando e não tô fugindo de você, juro. É que minha cabeça começou a embaralhar com tanto estresse e eu não quero falar besteira. Vou ficar 20 minutinhos quieto ali no quarto só pra baixar a poeira da mente e já volto às [HORA], tá?”',
      toneCue: 'Calm warm voice • Gentle eye contact or soft nod • Leave immediately without slamming doors.',
      literalBridgeNote:
        'Ending with “juro” and “tá?” turns a hard timeout into attachment reassurance rather than an icy walkout.',
    },
    returnScript: {
      en: '“I’m back at [TIME] like I promised. I’m calmer now—I’m not bringing up spreadsheets tonight. Want me to make a fresh cafezinho or handle the kids’ evening routine?”',
      ptBr: '“{VOC_START}voltei às [HORA] como prometi. Tô mais calmo agora—não vou abrir conta nenhuma hoje à noite. Quer que eu passe um cafezinho fresco ou já assuma a rotina das crianças?”',
    },
    detoxChecklist: [
      'I protected the Green Zone by NOT bringing up her extended family’s financial needs mid-fight.',
      'Not driving Uber at midnight protects my health, safety, and our 3 pre-teens.',
      'Unilateral personal energy boundaries require zero agreement from her to enforce.',
    ],
  },
  {
    id: 'sos-comparison',
    sosTag: 'compared',
    title: 'Compared to Others',
    subtitle: '“Other husbands do X… Brazilian men have blood…”',
    likelyState: 'ADHD Dopamine Crash + RSD / Cultural Envy',
    literalVsNervousSystem:
      'Literal words sound like a factual indictment. Her nervous system is venting acute distress, Instagram envy, or mixed irritability—she is NOT running an objective performance review.',
    anchorFact:
      'Anchor Fact: Comparisons to cousins’ husbands or neighbors are emotional pressure valves. Do NOT debate facts, criticize her relatives, or defend your spreadsheet right now.',
    leapScript: {
      en: '“I know how worn out and cooped up you’re feeling right now, and you really do carry a lot. Let’s take a breath first instead of tearing each other up.”',
      ptBr: '“{VOC_START}olha só, eu sei o quanto você tá exausta e sufocada com essa rotina pesada, e você carrega muita coisa nas costas mesmo. Vamos respirar um pouquinho antes de a gente se machucar à toa, tá?”',
      toneCue: 'Lower vocal pitch slightly • Keep face relaxed • Resist defending your track record.',
      literalBridgeNote:
        '“Olha só” opens gently in spoken Brazilian Portuguese, and “se machucar à toa” frames you both as allies against the fight.',
    },
    timeoutScript: {
      en: '“I love you and I’m not ignoring you, I promise. My head got scrambled with all the noise and if I answer now I’ll say the wrong thing. Taking 20 quiet minutes in the room to clear my mind—right back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu te amo e não tô te ignorando, juro. É que minha cabeça embaralhou com tanto barulho e se eu responder agora vou falar besteira. Vou ficar 20 minutinhos quieto ali no quarto só pra baixar a poeira da mente e já volto às [HORA], tá?”',
    },
    returnScript: {
      en: '“Back like I promised. Head’s clearer now—do you want me to just listen for five minutes, or take over dinner and the kids?”',
      ptBr: '“{VOC_START}voltei como prometi. Tô com a cabeça mais tranquila—você prefere que eu só te escute por cinco minutinhos, ou quer que eu assuma o jantar e as crianças?”',
    },
    detoxChecklist: [
      'Social media and comparisons to other husbands are distress flares—not reality.',
      'My autistic steadiness is genuine care, not coldness.',
      'I resisted counter-attacking her relatives or defending myself with JADE.',
    ],
  },
  {
    id: 'sos-trapped',
    sosTag: 'never_go_out',
    title: '"Never Go Out"',
    subtitle: '“Four walls… free park doesn’t count… Brazil homesick…”',
    likelyState: 'ADHD Dopamine Starvation + Late Luteal',
    literalVsNervousSystem:
      'She feels caged by routine and dopamine-starved. Mentioning money, past outings, or her 3-month Brazil trips will feel like slamming a door on her.',
    anchorFact:
      'Anchor Fact: Zero disposable income does not prevent relief. She needs empathy for feeling cooped up + one novel, zero-prep change of scenery.',
    leapScript: {
      en: '“Staying stuck inside drives anyone crazy, and it sucks feeling caged in. I’m with you—tonight I’ve got the kids covered, and tomorrow let’s get out somewhere fresh with zero prep for you.”',
      ptBr: '“{VOC_START}ficar trancada dentro de casa dá um sufoco danado mesmo, cansa qualquer pessoa. Tô do seu lado—hoje eu seguro as pontas com as crianças e amanhã a gente sai pra esparecer a cabeça num lugar diferente, sem você precisar arrumar nada.”',
      toneCue: 'Warm steady voice • Avoid citing budgets or past park trips • Offer concrete zero-prep relief.',
      literalBridgeNote:
        '“Segurar as pontas” and “esparecer a cabeça” are natural everyday Brazilian idioms for taking over load and getting mental fresh air.',
    },
    timeoutScript: {
      en: '“I know how heavy this feels. My head is getting overwhelmed and I don’t want to get defensive—taking 20 quiet minutes to clear the dust and back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu sei que isso tá pesando muito. Minha cabeça deu uma travada agora e não quero responder na defensiva—vou ficar 20 minutinhos quieto ali no quarto e volto às [HORA], tá?”',
    },
    returnScript: {
      en: '“Back at [TIME] as promised. I’m brewing a fresh cafezinho and taking over the kids’ evening so you can breathe.”',
      ptBr: '“{VOC_START}voltei às [HORA] como combinado. Já tô passando um cafezinho fresco e assumo as crianças hoje pra você descansar a cabeça.”',
    },
    detoxChecklist: [
      '“My life ended” or “we never go out” describes today’s cabin fever—not permanent truth.',
      'I can offer genuine free novelty (library pass, new trail, SESC) with 100% prep done by me.',
      'I did not weaponize Brazil travel costs or past park trips.',
    ],
  },
  {
    id: 'sos-cold-robotic',
    sosTag: 'cold_robotic',
    title: '"You\'re Cold/Robotic"',
    subtitle: '“Look at your face… you paused… hiding in office…”',
    likelyState: 'ADHD RSD + Autistic Processing Mismatch',
    literalVsNervousSystem:
      'Flat affect, a 2-second speech pause, or respecting her no-touch preference creates a quiet vacuum that RSD interprets as apathy or rejection.',
    anchorFact:
      'Anchor Fact: Do NOT lecture about autism theory mid-storm and do NOT force unwanted touch. State internal warmth in 1 short sentence.',
    leapScript: {
      en: '“When my face goes still or I pause, I’m paying close attention because I care—never shutting you out. I’m giving your body breathing room, and I’m right here with you.”',
      ptBr: '“{VOC_START}olha só, quando meu rosto fica quieto ou eu paro um segundo, não é frieza nem desinteresse não, juro—é só minha cabeça concentrada em você porque eu me importo muito. Tô respeitando seu espaço físico, mas tô bem aqui com você.”',
      toneCue: 'Soften chest tone • Keep hands visible and relaxed • Do not force hugs.',
      literalBridgeNote:
        'Using “não é frieza... juro” disarms Rejection Sensitive Dysphoria quickly without sounding like a textbook.',
    },
    timeoutScript: {
      en: '“I really care about what you’re saying and I’m not walking out on you, I swear. The noise got too loud for my head and if I keep talking I’ll freeze up. Taking 20 quiet minutes to clear my head—back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu me importo muito com o que você tá falando e não tô te abandonando, juro. É que minha cabeça embaralhou com o barulho e se eu continuar agora eu travo de vez. Vou ficar 20 minutinhos quieto ali no quarto só pra baixar a poeira da mente e já volto às [HORA], tá?”',
    },
    returnScript: {
      en: '“Back at [TIME] like I promised. My head is calmer now—do you want me to just listen for a few minutes?”',
      ptBr: '“{VOC_START}voltei às [HORA] como prometi. A cabeça já deu uma aliviada—quer que eu só te escute um pouquinho agora?”',
    },
    detoxChecklist: [
      'Autistic flat affect and speech latency are how my brain processes deeply—not coldness.',
      'Respecting her no-touch boundary while staying verbally warm resolves the double bind.',
      'Predictable, timed pauses protect both of us from autistic shutdown.',
    ],
  },
  {
    id: 'sos-late-night',
    sosTag: 'late_night',
    title: 'Late-Night Fight',
    subtitle: '11:30 PM debate, low sleep, history erasure, safety exit',
    likelyState: 'Bipolar I Mixed / Prodromal Activation Risk',
    literalVsNervousSystem:
      'Racing thoughts and state-dependent memory erase good history and demand midnight resolution—yet losing sleep destabilizes Bipolar I rapidly.',
    anchorFact:
      'Anchor Fact: Reasoning is offline after 11 PM or during low-sleep escalation. Protect sleep unilaterally, log sleep loss in Radar, and use the Safety Card if space is blocked.',
    leapScript: {
      en: '“This matters to us—I don’t want to pretend nothing happened. But it’s past 11:30, we’re both dead tired, and talking now will only hurt both of us. Let’s rest tonight, and tomorrow with a fresh head I’ll listen calmly.”',
      ptBr: '“{VOC_START}esse assunto é importante pra gente, não quero fingir que nada aconteceu. Mas já passa das onze e meia, nós dois estamos no limite do cansaço e conversar agora só vai machucar a gente. Vamos descansar o corpo hoje, e amanhã com a cabeça fresca eu te escuto com calma, tá?”',
      toneCue: 'Dim lights • Very quiet, unhurried voice • Do not engage with circular accusations.',
      literalBridgeNote:
        '“Não quero fingir que nada aconteceu” removes her fear of rug-sweeping while firmly defending Bipolar sleep.',
    },
    timeoutScript: {
      en: '“I’m not abandoning you, and I won’t argue past 11 PM or absorb yelling. I’m going to rest now and check in calmly tomorrow morning.”',
      ptBr: '“{VOC_START}eu não tô te abandonando, mas não dá pra discutir de madrugada nem ouvir gritos. Vou deitar agora pra gente descansar e amanhã cedo conversamos com calma, tá?”',
    },
    returnScript: {
      en: '“Checking in like I promised. If today still feels intense after short sleep, let’s keep noise low and check our Green-Zone plan.”',
      ptBr: '“{VOC_START}passando aqui como combinei. Se hoje ainda estiver pesado por causa do pouco sono, vamos deixar o dia bem leve e cuidar do descanso, tá?”',
    },
    detoxChecklist: [
      'Defending sleep after 11 PM protects her Bipolar stability and prevents my burnout.',
      'State-dependent memory (“you NEVER loved me”) cannot be argued with timelines.',
      'I will log any reduced sleep (<5–6h) in Radar and check the Safety Card if needed.',
    ],
  },
  {
    id: 'sos-overload',
    sosTag: 'kids_chaos',
    title: 'Kids / House Chaos',
    subtitle: '9–13yo screen battles, minor cup/shoe blowup, 20 questions',
    likelyState: 'ADHD Executive Paralysis + Acoustic Overload',
    literalVsNervousSystem:
      'Her ADHD executive battery hit zero amid 3 pre-teens. Clarifying questions or debating a single unwashed cup feels like unbearable friction.',
    anchorFact:
      'Anchor Fact: Stop asking questions immediately. Make one calm unilateral decision on kids/dinner and absorb the transition.',
    leapScript: {
      en: '“You’re carrying way too much noise right now—today was brutal. Step off-duty; I’ve got the kids’ screens and dinner handled, zero questions needed.”',
      ptBr: '“{VOC_START}você tem toda razão de estar exausta, hoje foi puxado demais com essa barulheira toda. Fica tranquila com as crianças que hoje eu assumo tudo—telas, jantar e bagunça, sem te fazer nenhuma pergunta.”',
      toneCue: 'Warm, decisive, reassuring • Move calmly straight into kid/kitchen action.',
      literalBridgeNote:
        '“Fica tranquila com as crianças que hoje eu assumo tudo” instantly lifts ADHD executive paralysis.',
    },
    timeoutScript: {
      en: '“The kids are safe with me, and my head needs 15 quiet minutes to clear the noise. Back at [TIME], okay?”',
      ptBr: '“{VOC_START}as crianças tão seguras comigo, e minha cabeça só precisa de 15 minutinhos de silêncio pra baixar a poeira. Volto às [HORA], tá?”',
    },
    returnScript: {
      en: '“Kids are settled and dinner/kitchen is handled. No heavy talk needed tonight.”',
      ptBr: '“{VOC_START}as crianças já estão encaminhadas e o jantar e a cozinha tão resolvidos. Hoje não precisa resolver nada pesado, viu?”',
    },
    detoxChecklist: [
      'A blowup over a cup or missing shoe is an ADHD/Luteal full-bucket spill—not about me.',
      'Stopping clarifying questions and taking 1–2 concrete tasks relieves her fastest.',
      'Managing 9–13yo transitions calmly protects everyone’s sensory bandwidth.',
    ],
  },
];
