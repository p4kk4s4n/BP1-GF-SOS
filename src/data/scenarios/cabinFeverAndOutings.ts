import { ScenarioDrill } from '../../types/domain';

export const CABIN_FEVER_AND_OUTINGS_SCENARIOS: ScenarioDrill[] = [
  {
    id: 'out-01-four-walls',
    title: '“My Life Ended With 3 Kids—All I See Are Four Walls!”',
    pack: 'cabin_fever',
    sosTag: 'never_go_out',
    category: 'financial_outings',
    likelyState: 'ADHD Dopamine Starvation + Depressive/Mixed Dip',
    frameworks: ['LEAP', 'DBT GIVE'],
    triggerContext:
      'Midweek or rainy stretch inside the house; kids (9–13) are in their rooms on screens and she feels invisible and caged.',
    literalQuote:
      '“My whole life ended after having 3 kids with you! All I ever see are these same four walls day after day!”',
    nervousSystemReality:
      'ADHD under-stimulation + grief over lost adult freedom sounds permanent ("my life ended") in the heat of exhaustion, even though she deeply loves her children.',
    literalTrapWarning:
      'Literal Trap: Taking "my life ended with you" as literal regret over marrying you or having kids—or lecturing "You chose to have 3 kids!"',
    factualRealityCheck:
      'Permanent-sounding statements during ADHD/Bipolar crashes describe *this hour’s* claustrophobia, not permanent life regret.',
    script: {
      en: '“Staring at the same four walls while carrying three kids wears down any human soul. I don’t want your life to feel small. Tonight the kids are settled—come take a 30-minute sunset drive or walk with me, just the two of us.”',
      ptBr: '“Olhar para as mesmas quatro paredes segurando três filhos cansa a alma de qualquer pessoa. Não quero que você se sinta sem vida própria. Hoje as crianças estão tranquilas—vem dar uma volta de 30 minutos no pôr do sol comigo, só nós dois.”',
    },
    boundaryFallback: {
      en: '“I hear how trapped you feel right now. Hearing that ‘life ended with me’ hurts deeply, so I’m going to take 20 minutes to breathe and check back at [TIME].”',
      ptBr: '“Eu entendo o quanto você se sente presa agora. Ouvir que a vida acabou comigo dói muito, então vou tirar 20 minutos para respirar e volto às [HORA].”',
    },
    detoxChecklist: [
      '“My life ended” is acute ADHD/Bipolar claustrophobia—not a literal verdict on our marriage.',
      'Offering a 30-minute couple-only sunset break restores adult identity at $0.',
      'I do not need to lecture her about parenting choices.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“So you regret marrying me and having our kids? Thanks for telling me.”',
        quality: 'trap',
        explanation:
          'Literalizing a distress hyperbole escalates guilt and mutual panic.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the suffocation of four walls without taking it as personal rejection, and offer a $0 adult-only break tonight.',
        quality: 'best',
        explanation:
          'Directly treats the cabin fever while staying anchored.',
      },
      {
        id: 'opt-c',
        label: '“You’re the one who wanted three kids, nobody forced you.”',
        quality: 'trap',
        explanation:
          'Cruel counter-attack that worsens shame and depressive hopelessness.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'out-02-free-park-cheap',
    title: '“Going to the Free Park Doesn’t Count—You’re Just Cheap!”',
    pack: 'cabin_fever',
    sosTag: 'never_go_out',
    category: 'financial_outings',
    likelyState: 'Mixed-Irritable + Novelty Frustration',
    frameworks: ['LEAP', 'DBT FAST', 'Zero-Cost Novelty'],
    triggerContext:
      'You suggest a zero-cost walk at the local park you visited last month, and she snaps.',
    literalQuote:
      '“Stop suggesting the same boring free park! Going to a park doesn’t count as going out—you’re just cheap!”',
    nervousSystemReality:
      'ADHD brains habituate fast—repeating the exact same park loses novelty, so she interprets "free park again" as low effort rather than genuine budget constraints.',
    literalTrapWarning:
      'Literal Trap: Giving up on $0 outings altogether ("Fine, I won’t suggest anything!") OR defending "I’m not cheap, look at the bills!"',
    factualRealityCheck:
      'You aren’t cheap; you’re protecting survival bills. Swapping the *same* park for genuinely novel free places (free library museum passes, new trails, SESC/community events) restores ADHD novelty for $0.',
    script: {
      en: '“Fair point—repeating the same park gets stale fast. You’re wanting real novelty, not just a chore walk. Let me grab a free library museum pass or pick a brand-new spot we’ve never seen for this weekend.”',
      ptBr: '“Você tem razão—repetir o mesmo parque enjoa rápido mesmo. Você quer novidade de verdade, não a mesma volta de sempre. Deixa comigo: vou pegar um passe gratuito de museu na biblioteca ou escolher um lugar novo que nunca fomos.”',
    },
    boundaryFallback: {
      en: '“I want us to do new things, and I’m not going to argue about being called cheap. Taking 20 minutes to cool down—back at [TIME].”',
      ptBr: '“Eu quero que a gente faça coisas novas, e não vou discutir sendo chamado de pão-duro. Vou tirar 20 minutos para acalmar e volto às [HORA].”',
    },
    detoxChecklist: [
      'She rejected a *repetitive* routine, not my effort or character.',
      'Free novelty (library museum passes, new trails, community events) beats repeating the same park.',
      'Holding a $0 budget is responsible care—not being cheap.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“Fine! If free parks aren’t good enough for you, we’ll just stay home!”',
        quality: 'trap',
        explanation:
          'Quitting in resentment confirms her fear of being stuck.',
      },
      {
        id: 'opt-b',
        label:
          'Agree that the same park gets stale, ignore the "cheap" jab, and pivot to a genuinely new $0 destination (library pass / new trail).',
        quality: 'best',
        explanation:
          'Respects ADHD need for real novelty while staying firmly at $0.',
      },
      {
        id: 'opt-c',
        label: 'Argue for 15 minutes proving how much money goes to groceries and family.',
        quality: 'trap',
        explanation:
          'Spreadsheet defense mid-frustration kills connection.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'out-03-always-begging',
    title: '“Why Do I Always Have to Beg to Do Something Different?”',
    pack: 'cabin_fever',
    sosTag: 'never_go_out',
    category: 'comparison',
    likelyState: 'ADHD Executive Fatigue + RSD',
    frameworks: ['LEAP', 'Executive Relief'],
    triggerContext:
      'Weekend arrives with no pre-planned outing because your autistic brain enjoys predictable quiet time at home.',
    literalQuote:
      '“Why do I ALWAYS have to beg and complain before you ever initiate taking us out?! If I don’t fight for it, you’d stay inside forever!”',
    nervousSystemReality:
      'Your autistic love of predictable home quietness accidentally starves her ADHD need for stimulation—making her feel she has to manufacture a fight just to get movement.',
    literalTrapWarning:
      'Literal Trap: Explaining "I work hard all week and like being home" without owning proactive planning.',
    factualRealityCheck:
      'You don’t have to love crowds to proactively schedule one $0 outing per weekend on your own calendar—removing her need to beg.',
    script: {
      en: '“You shouldn’t have to beg for us to get out of the house. My brain naturally defaults to quiet home routines, so I miss that cue. Starting this week, I’ll put one planned $0 outing on the calendar myself every weekend.”',
      ptBr: '“Você não deveria ter que implorar para a gente sair de casa. Meu cérebro busca rotina calma naturalmente e eu acabo deixando passar. A partir desta semana, eu mesmo já deixo um passeio gratuito planejado todo fim de semana.”',
    },
    boundaryFallback: {
      en: '“I hear you clearly, and I’m taking ownership of planning it. Let’s pause the argument for 15 minutes so it stays calm.”',
      ptBr: '“Eu ouvi você com clareza e vou assumir esse planejamento. Vamos pausar a briga por 15 minutos para manter a calma.”',
    },
    detoxChecklist: [
      'My brain defaults to quiet predictability; hers needs proactive novelty.',
      'Putting 1 free outing on my own weekly calendar prevents fights before they start.',
      'Taking ownership calmly is growth—not guilt.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“If you want to go out so badly, just tell me where you want to go and I’ll drive!”',
        quality: 'trap',
        explanation:
          'Puts 100% of the executive planning burden back onto her overloaded ADHD brain.',
      },
      {
        id: 'opt-b',
        label:
          'Validate that she shouldn’t have to beg, own the neurotype blind spot lightly, and commit to initiating 1 pre-planned $0 outing weekly.',
        quality: 'best',
        explanation:
          'Eliminates both her planning exhaustion and future "begging" fights.',
      },
      {
        id: 'opt-c',
        label: '“That’s not true, I suggested a walk last week!”',
        quality: 'trap',
        explanation:
          'Literal scorekeeping misses her exhaustion with carrying the initiative.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'out-04-doorway-sabotage',
    title: 'Doorway Outing Sabotage: “Forget It, Nobody’s Going Anywhere!”',
    pack: 'cabin_fever',
    sosTag: 'never_go_out',
    category: 'kid_overload',
    likelyState: 'ADHD Transition Overwhelm + Luteal',
    frameworks: ['Executive Relief', 'LEAP'],
    triggerContext:
      'Everyone is almost ready for a free park/SESC outing, a 9–13yo kid delays over shoes/screens, and she snaps at the door.',
    literalQuote:
      '“Forget it!! Nobody respects time in this house! Take off your shoes—nobody is going anywhere today!!”',
    nervousSystemReality:
      'Transition bottlenecks (getting 3 pre-teens + herself out the door) spike ADHD cortisol violently. Canceling everything is an overwhelm reflex—not what she actually wants.',
    literalTrapWarning:
      'Literal Trap: Taking "Nobody is going anywhere" literally and immediately unpacking the car, which leaves her stewing in regret 20 minutes later.',
    factualRealityCheck:
      'If you calmly absorb the kids’ transition and buy a quiet 10-minute reset without lecturing her, the outing usually rescues itself.',
    script: {
      en: '“Too much commotion at the door—let’s take 5 quiet minutes. Kids, grab your water and wait calmly in the car with me. Love, take your time, zero rush—we’ll be out front when you’re ready.”',
      ptBr: '“Muita correria na porta—vamos dar 5 minutos de calma. Crianças, peguem a água e esperem comigo no carro. Amor, vai no seu tempo, sem pressa nenhuma—estamos lá fora quando você estiver pronta.”',
    },
    boundaryFallback: {
      en: '“It got too loud at the door. I’m taking the 3 kids out to the backyard/car for 15 minutes so the house gets quiet.”',
      ptBr: '“Ficou agitado demais na porta. Vou levar as 3 crianças para fora por 15 minutos para a casa ficar em silêncio.”',
    },
    detoxChecklist: [
      'Doorway explosions are ADHD transition panic—not genuine desire to stay trapped inside.',
      'Moving the 3 pre-teens to the car lowers acoustic chaos immediately.',
      'Giving her zero-pressure space lets her reset without losing face.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Say “Okay, outing canceled,” unpack the snacks, and go to your room.',
        quality: 'trap',
        explanation:
          'Literal compliance locks everyone into a miserable trapped afternoon.',
      },
      {
        id: 'opt-b',
        label:
          'Calmly shepherd the 3 kids out to the car/porch to drop the noise, and give her 5 zero-pressure minutes to join when ready.',
        quality: 'best',
        explanation:
          'Solves the sensory bottleneck immediately and saves the outing.',
      },
      {
        id: 'opt-c',
        label: 'Tell her: “You’re ruining the whole afternoon because of one missing shoe!”',
        quality: 'trap',
        explanation:
          'Shaming her mid-overwhelm guarantees a multi-hour meltdown.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'sc-03-brazil-homesick',
    title: '“I’m Trapped Here While My Family Is in Brazil”',
    pack: 'cabin_fever',
    sosTag: 'never_go_out',
    category: 'long_distance_reentry',
    likelyState: 'Late Luteal + Cultural Grief',
    frameworks: ['LEAP', 'Luteal Awareness'],
    triggerContext:
      'Late Luteal phase in the US. Grey weather, quiet suburban street, she feels cut off from Brazilian warmth and extended family.',
    literalQuote:
      '“I hate being stuck in this cold, isolated place while my whole family is in Brazil! You don’t understand what I gave up to live here!”',
    nervousSystemReality:
      'Pre-menstrual hormone drop lowers emotional buffering while genuine cultural grief and isolation surface loudly.',
    literalTrapWarning:
      'JADE Trap: Reminding her "We agreed on 3-month trips every year!" invalidates real homesickness.',
    factualRealityCheck:
      'Her grief about missing Brazil is real and does not mean she hates you. You do not have to solve immigration or buy tickets tonight.',
    script: {
      en: '“It really hurts to be far from your family and the warmth of Brazil, especially on weeks like this. You gave up a lot, and I appreciate you being here. Want me to put on a cafezinho and some Brazilian music?”',
      ptBr: '“Dói muito ficar longe da sua família e do calor do Brasil, ainda mais numa semana assim. Você abriu mão de muita coisa, e eu valorizo muito você estar aqui. Quer que eu faça um cafezinho e coloque uma música brasileira?”',
    },
    boundaryFallback: {
      en: '“I know missing Brazil hurts deeply. I’m getting overwhelmed right now, so I’m going to take 20 minutes to breathe and check back at [TIME].”',
      ptBr: '“Eu sei que a saudade do Brasil dói muito. Estou ficando sobrecarregado agora, então vou tirar 20 minutos para respirar e volto às [HORA].”',
    },
    detoxChecklist: [
      'Missing Brazil is real cultural grief—not ingratitude toward me.',
      'I don’t have to buy plane tickets to offer warmth: cafezinho + Brazilian music helps now.',
      'Calendar facts don’t soothe homesickness during Late Luteal.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“We already agreed you go to Brazil for 3 months every year, so you aren’t trapped.”',
        quality: 'trap',
        explanation:
          'Correcting emotional grief with calendar facts invalidates her longing.',
      },
      {
        id: 'opt-b',
        label:
          'Acknowledge the real cultural sacrifice without defending the US, and offer a warm $0 sensory anchor (cafezinho + music).',
        quality: 'best',
        explanation:
          'LEAP empathy meets her cultural heart without touching finances or physical touch.',
      },
      {
        id: 'opt-c',
        label: 'Go silent and leave the room because you feel guilty you can’t afford a trip right now.',
        quality: 'trap',
        explanation:
          'Unannounced withdrawal looks like indifference during loneliness.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'sc-10-reentry-whiplash',
    title: 'Week 1 Back in the US After 3 Months in Brazil',
    pack: 'cabin_fever',
    sosTag: 'never_go_out',
    category: 'long_distance_reentry',
    likelyState: 'Re-Entry Dopamine Cliff + Routine Whiplash',
    frameworks: ['LEAP', 'Executive Relief'],
    triggerContext:
      'First week back in the US. Jet lag, 9–13yo school restart, and sudden loss of lively Brazilian extended-family company.',
    literalQuote:
      '“I feel awful since we got back! Nobody even talked to us today and this house feels dead!”',
    nervousSystemReality:
      'Re-entry crash: going from bustling Brazilian extended-family stimulation to quiet US routines triggers an acute ADHD dopamine drop.',
    literalTrapWarning:
      'Literal Trap: Taking it personally ("She wishes she hadn’t come back to me") OR immediately enforcing strict unpacking/chore schedules on Day 2.',
    factualRealityCheck:
      'Re-entry decompression whiplash usually peaks in Days 2–7. Low-cost outdoor sunlight and gentle structure help her nervous system land.',
    script: {
      en: '“Coming back from three months of constant family energy in Brazil to a quiet US week is real whiplash. Zero big chores tonight—I’ll handle dinner and let’s take a quick sunset walk together.”',
      ptBr: '“Voltar de três meses com a energia da família toda no Brasil para uma semana silenciosa aqui dá um choque mesmo. Hoje sem cobranças—eu cuido do jantar e a gente dá uma volta rápida no pôr do sol.”',
    },
    boundaryFallback: {
      en: '“Re-entry is heavy on all of us. Let’s drop chores tonight—I’m taking 15 quiet minutes and then handling the kids’ dinner.”',
      ptBr: '“Essa volta pesa para todo mundo. Vamos deixar as tarefas para depois—tiro 15 minutos de calma e já assumo o jantar das crianças.”',
    },
    detoxChecklist: [
      'A post-Brazil mood crash is sensory/social whiplash—not rejection of me.',
      'Sunlight + gentle dinner takeover helps more than strict unpacking schedules.',
      'Transition dips settle much faster when I don’t internalize them.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Immediately enforce strict unpacking, laundry, and school-prep schedules on Day 2.',
        quality: 'trap',
        explanation:
          'Rigid optimization right after re-entry crashes into her dopamine cliff.',
      },
      {
        id: 'opt-b',
        label:
          'Name the cultural re-entry whiplash gently, absorb dinner/unpacking load, and offer fresh air + cafezinho.',
        quality: 'best',
        explanation:
          'Normalizes the transition dip while silently carrying executive tasks.',
      },
      {
        id: 'opt-c',
        label: 'Take it personally and assume she wishes she hadn’t come back to be with you.',
        quality: 'trap',
        explanation:
          'Literal catastrophic reading creates unnecessary grief.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'out-07-preteen-refusal-blame',
    title: 'Pre-Teens Resist Screens-Off for Outing & She Blames You',
    pack: 'cabin_fever',
    sosTag: 'never_go_out',
    category: 'kid_overload',
    likelyState: 'ADHD Overwhelm + Pre-Teen Resistance',
    frameworks: ['Executive Relief', 'LEAP'],
    triggerContext:
      'You suggested a free afternoon outing, the 9–13yo kids complain about leaving games/phones, and she blames you.',
    literalQuote:
      '“See?! Now the kids are fighting it too because you wait until the last minute or pick things they think are boring!”',
    nervousSystemReality:
      'She wants an outing badly, feels defeated by pre-teen pushback, and blames your planning to vent frustration.',
    literalTrapWarning:
      'JADE Trap: Arguing with her in front of the 3 pre-teens about whose fault the screen resistance is.',
    factualRealityCheck:
      'Ages 9–13 naturally push back on screen cutoff unless given 45-min notice + an autonomy hook (photo challenge, playlist DJ, or bringing a ball/friend). Handle the kids cleanly yourself.',
    script: {
      en: '“Let me handle the kids’ screen cutoff—no need for you to battle them. I’ll give them a 15-minute wrap-up and pick who gets car DJ today.”',
      ptBr: '“Deixa que eu resolvo a pausa das telas com as crianças—você não precisa brigar com eles. Vou dar 15 minutos para fecharem e deixar eles escolherem as músicas do carro.”',
    },
    boundaryFallback: {
      en: '“I’ve got the kids’ transition covered. Give me 15 minutes to get them sorted calmly without arguing in front of them.”',
      ptBr: '“Eu cuido da saída das crianças. Me dá 15 minutos para organizar tudo com calma sem discutir na frente deles.”',
    },
    detoxChecklist: [
      'Pre-teen (9–13) pushback on screens is developmental—not proof my outing failed.',
      'Giving kids a 30–45 min warning + an autonomy role solves resistance.',
      'Never argue parenting blame in front of the kids.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“I told you they’d complain! Next time you tell them to get off their phones!”',
        quality: 'trap',
        explanation:
          'Dumps executive friction back onto her and escalates family tension.',
      },
      {
        id: 'opt-b',
        label:
          'Take 100% ownership of the 9–13yo screen transition with a brief countdown + autonomy hook so she stays out of the friction.',
        quality: 'best',
        explanation:
          'Protects her from pre-teen negotiation fatigue and rescues the outing.',
      },
      {
        id: 'opt-c',
        label: 'Threaten to take screens away for a month unless everyone gets in the car instantly.',
        quality: 'trap',
        explanation:
          'Punitive escalation guarantees a miserable car ride.',
      },
    ],
    xpReward: 25,
  },
];
