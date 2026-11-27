import { ScenarioDrill } from '../../types/domain';

export const COMPARISONS_TO_OTHERS_SCENARIOS: ScenarioDrill[] = [
  {
    id: 'sc-01-comparisons',
    title: 'Social Media Mirage: “My Friends’ Husbands Take Them Out”',
    pack: 'comparisons',
    sosTag: 'compared',
    category: 'comparison',
    likelyState: 'ADHD Dopamine Crash + Late Luteal',
    frameworks: ['LEAP', 'DBT GIVE', 'ADHD Novelty'],
    triggerContext:
      'Saturday afternoon after scrolling Instagram/WhatsApp status showing friends at beaches or restaurants, while your 3 kids (9–13) are home on $0 budget.',
    literalQuote:
      '“Look at my cousin’s and friends’ husbands! Taking them to the beach and restaurants—meanwhile I live in a prison and we NEVER do anything!”',
    nervousSystemReality:
      'Curated social-media highlights hit an under-stimulated ADHD brain like an acute hunger pang. The comparison is an envy/loneliness flare—not an accurate comparison of real marriages.',
    literalTrapWarning:
      'JADE Trap: Pointing out "Instagram is fake" or "We went to the park two Sundays ago" feels dismissive. Never mention extended-family finances mid-storm.',
    factualRealityCheck:
      'Social media hides other couples’ debt and private conflict. Having $0 disposable income does not make your home a prison, and you can deliver free novelty right now.',
    script: {
      en: '“You’re right that being stuck indoors feels suffocating, and scrolling those photos stings when we’re home. I want us to get out too. I’ve already packed water and snacks—let’s head to the park trail at 4:30 with zero prep for you.”',
      ptBr: '“{VOC_START}você tem razão, ficar trancada em casa dá um sufoco danado, e ver essas fotos dói mesmo. Eu também quero sair com você. Já separei água gelada, fiz pipoca e arrumei as crianças—vamos ali no parque às 16h30 pra esparecer a cabeça, sem você precisar carregar nada.”',
      toneCue: 'Warm relaxed tone • Do not mention Instagram or family finances • Keep it light.',
      literalBridgeNote:
        '“Esparecer a cabeça” and “dá um sufoco danado” sound warm and natural in Brazil—showing you already absorbed 100% of the prep.',
    },
    boundaryFallback: {
      en: '“I hear how cooped up you feel. I can’t keep absorbing comparisons to other men right now, so I’m taking 20 quiet minutes to clear my head and will be back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu sei como você tá se sentindo sufocada. Só que comparações com outros homens me machucam muito agora, então vou ficar 20 minutinhos quieto ali no quarto pra baixar a poeira e já volto às [HORA], tá?”',
    },
    detoxChecklist: [
      'Instagram photos are curated highlights—not a factual audit of my marriage.',
      'Her words expressed hunger for novelty and escape, not objective truth.',
      'Zero disposable budget doesn’t erase my daily care for our 5-person household.',
    ],
    options: [
      {
        id: 'opt-a',
        label:
          '“Instagram is fake, we went out two Sundays ago, and we have no budget because of transfers!”',
        quality: 'trap',
        explanation:
          'Literal fact-checking + bringing up transfers triggers immediate escalation.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the suffocating cabin-fever feeling first, ignore the Instagram comparison, and offer a pre-packed $0 outing.',
        quality: 'best',
        explanation:
          'LEAP + Executive Relief: meets the underlying craving without debating social media.',
      },
      {
        id: 'opt-c',
        label: 'Put an expensive restaurant dinner on a credit card to match her friends.',
        quality: 'partial',
        explanation:
          'Buys temporary calm at the cost of financial stress and self-abandonment.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'cmp-02-brazilian-blood',
    title: '“Brazilian Men Have Blood in Their Veins—You’re a Wall!”',
    pack: 'comparisons',
    sosTag: 'compared',
    category: 'comparison',
    likelyState: 'Elevated/Mixed + Cultural Expressiveness Clash',
    frameworks: ['Autistic Bridge', 'DBT FAST', 'LEAP'],
    triggerContext:
      'High-volume emotional argument where your autistic tendency to stay quiet and regulated clashes with Brazilian expressive heat.',
    literalQuote:
      '“Brazilian men actually have blood in their veins! Talking to you is like talking to a cold wall or a computer!”',
    nervousSystemReality:
      'In Brazilian emotional culture, raised voice and big gestures mean "I care enough to fight." When she doesn’t see visible sparks from you, her nervous system reads calm restraint as icy indifference.',
    literalTrapWarning:
      'Literal Trap: Taking "wall/computer" as a true verdict on your humanity, or forcing loud theatrical yelling to match her volume (which destroys your sensory regulation).',
    factualRealityCheck:
      'Your calm voice is neurological self-regulation and respect—not lack of love or blood. You are allowed to be autistic and steady.',
    script: {
      en: '“I know my calm tone looks cold when you’re feeling everything intensely. I do care deeply—staying steady is how I protect us from saying things we’ll regret.”',
      ptBr: '“Eu sei que meu jeito calmo parece frio quando você está sentindo tudo tão forte. Eu me importo muito—ficar firme assim é o meu jeito de proteger a gente para não falar coisas que machuquem.”',
    },
    boundaryFallback: {
      en: '“I hear how intense this feels. I won’t shout, and I won’t stand here being called a machine—I’m pausing 20 minutes and checking back at [TIME].”',
      ptBr: '“Eu sei que está intenso. Não vou gritar e não vou ficar ouvindo insultos—vou dar uma pausa de 20 minutos e volto às [HORA].”',
    },
    detoxChecklist: [
      'Calm regulation is strength and care—not being a cold wall or computer.',
      'Cultural style mismatch + Bipolar/ADHD intensity does not invalidate my autistic love.',
      'I don’t need to yell to prove I have a heart.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“Maybe you should have married a Brazilian guy who yells back at you then!”',
        quality: 'trap',
        explanation:
          'Sarcastic counter-attack pours gasoline on abandonment fear and cultural grief.',
      },
      {
        id: 'opt-b',
        label:
          'Acknowledge the cultural contrast in one calm line ("my steady tone is how I protect us") and hold a respectful boundary.',
        quality: 'best',
        explanation:
          'Bridges the cultural gap without sacrificing your autistic nervous system.',
      },
      {
        id: 'opt-c',
        label: 'Start shouting loudly against your nature to look "passionate."',
        quality: 'trap',
        explanation:
          'Causes severe sensory dysregulation and escalates the home environment for the 3 kids.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'cmp-03-brother-in-law',
    title: 'Provider & Competence Comparison to Relative / Neighbor',
    pack: 'comparisons',
    sosTag: 'compared',
    category: 'comparison',
    likelyState: 'Late Luteal + Mixed-Irritable',
    frameworks: ['LEAP', 'DBT FAST'],
    triggerContext:
      'After talking with family or seeing a neighbor fix/buy something, she compares your pace or handiness unfavorably.',
    literalQuote:
      '“Look at my brother-in-law / the neighbor—he fixes everything in five minutes and handles everything for his wife! Why do I have to explain things to you?!”',
    nervousSystemReality:
      'When her ADHD executive load spikes, she fantasizes about an effortless magical rescuer. The comparison vents exhaustion, not an actual desire to trade lives.',
    literalTrapWarning:
      'JADE Trap: Listing 10 things you fixed last month or pointing out her brother-in-law’s flaws triggers pettiness and escalation.',
    factualRealityCheck:
      'Different brains work differently—you solve complex problems methodically and carry deep daily responsibilities. Her brother-in-law’s highlight reel isn’t your measure.',
    script: {
      en: '“You’re exhausted from feeling like things take too many steps right now. Tell me the one task stressing you most today and I’ll take it off your plate completely.”',
      ptBr: '“Você está exausta sentindo que tudo dá trabalho demais agora. Me diz qual é a única tarefa que mais pesa hoje que eu tiro ela inteira das suas costas.”',
    },
    boundaryFallback: {
      en: '“I’m happy to help with the task, and I’m stepping back from comparisons for 20 minutes so we stay respectful.”',
      ptBr: '“Eu quero ajudar na tarefa, e vou dar 20 minutos de pausa nas comparações para mantermos o respeito.”',
    },
    detoxChecklist: [
      'Comparison to a neighbor or relative is an exhaustion flare—not a fair scorecard.',
      'My methodical autistic problem-solving keeps our family reliable.',
      'I can take over one concrete task without accepting an insult.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“Your brother-in-law doesn’t even handle half the things I do around here!”',
        quality: 'trap',
        explanation:
          'Attacking her relative triggers defensive loyalty instantly.',
      },
      {
        id: 'opt-b',
        label:
          'Skip defending yourself against her relative, validate exhaustion, and offer to take over one specific task completely.',
        quality: 'best',
        explanation:
          'Directly lowers her executive load while refusing to take the comparison bait.',
      },
      {
        id: 'opt-c',
        label: 'Ruminate for days wondering why you aren’t handier.',
        quality: 'trap',
        explanation:
          'Literal internalization drains your battery unnecessarily.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'cmp-04-other-fathers-noise',
    title: '“Other Fathers Don’t Need Checklists or Get Overwhelmed!”',
    pack: 'comparisons',
    sosTag: 'compared',
    category: 'comparison',
    likelyState: 'ADHD Kid Chaos + RSD',
    frameworks: ['Autistic Bridge', 'DBT FAST'],
    triggerContext:
      'Before leaving with the 3 kids (9–13), you use a checklist or put in ear filters because noise is loud.',
    literalQuote:
      '“Other dads just grab the kids and go! Why do you always need lists and earplugs and get stressed by normal kid noise?!”',
    nervousSystemReality:
      'Under pre-outing urgency, her ADHD brain feels slowed down by your preparation steps and misreads your sensory accommodations as fragile complaint.',
    literalTrapWarning:
      'Literal Trap: Defending the neurology of checklists for 10 minutes in the hallway while the 3 kids wait.',
    factualRealityCheck:
      'Your checklists and earplugs are the exact tools that allow you to carry 100% of the outing logistics so she doesn’t have to! Accommodations make you capable, not weak.',
    script: {
      en: '“My lists and ear filters are actually how I stay calm and handle everything so you don’t have to carry it. Bags are by the door—we’re ready whenever you are.”',
      ptBr: '“Minhas listas e protetores são justamente o que me mantêm calmo para cuidar de tudo sem pesar para você. As mochilas já estão na porta—quando quiser, podemos ir.”',
    },
    boundaryFallback: {
      en: '“I use tools that keep me steady with the kids, and that isn’t up for debate right now. Let’s take 10 minutes to breathe before heading out.”',
      ptBr: '“Eu uso ferramentas que me ajudam a ficar firme com as crianças, e isso não precisa virar discussão agora. Vamos respirar 10 minutos antes de sair.”',
    },
    detoxChecklist: [
      'Using checklists and ear filters is smart neurodivergent engineering—not weakness.',
      'My preparation actually removes executive load from her ADHD brain.',
      'Other fathers’ sensory tolerances are irrelevant to how I care well for my 3 kids.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Throw your checklist away and skip earplugs to prove you’re "normal."',
        quality: 'trap',
        explanation:
          'Guarantees sensory overload and forgotten items mid-outing.',
      },
      {
        id: 'opt-b',
        label:
          'Reframe briefly ("my lists let me carry the load for you") and keep moving forward calmly.',
        quality: 'best',
        explanation:
          'Owns your autistic tools with quiet pride and keeps the outing smooth.',
      },
      {
        id: 'opt-c',
        label: 'Cancel the outing angrily because she criticized your list.',
        quality: 'trap',
        explanation:
          'Punishes everyone and proves her fear that outings always blow up.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'cmp-05-romantic-surprises',
    title: '“Other Husbands Surprise Their Wives With Flowers & Trips!”',
    pack: 'comparisons',
    sosTag: 'compared',
    category: 'comparison',
    likelyState: 'ADHD Under-Stimulation + Luteal',
    frameworks: ['LEAP', 'Touch-Free Care'],
    triggerContext:
      'A friend posted a surprise bouquet or weekend getaway. She feels unseen and under-stimulated.',
    literalQuote:
      '“My friend’s husband surprises her with gifts and romantic trips! You never plan surprises or treat me like a woman!”',
    nervousSystemReality:
      'She wants to feel actively thought-of and pursued—especially since physical touch isn’t her love language and money is $0.',
    literalTrapWarning:
      'JADE Trap: Saying "You don’t even like touch and we have $0 for flowers!" sounds cold and blaming.',
    factualRealityCheck:
      'Romantic surprises don’t require money or touch: a surprise fresh cafezinho, a heartfelt bilingual note, or a 100%-planned sunset drive delivers real thoughtfulness for $0.',
    script: {
      en: '“I hear that you want to feel surprised and thought-of, not just stuck in logistics. You deserve that. Let me plan a $0 surprise for us this week—no prep needed from you.”',
      ptBr: '“Eu entendo que você quer se sentir lembrada e surpreendida, não só presa na rotina. Você merece isso. Deixa comigo: vou preparar uma surpresa sem custo esta semana—zero trabalho para você.”',
    },
    boundaryFallback: {
      en: '“I want you to feel valued, and I’m not going to argue over what other couples buy. Let’s pause 20 minutes and talk when it’s calmer.”',
      ptBr: '“Eu quero que você se sinta valorizada, e não vou competir com o que outros casais compram. Vamos dar 20 minutos e conversamos com mais calma.”',
    },
    detoxChecklist: [
      'She is asking to feel remembered and pursued—not demanding debt.',
      'Touch-free, $0 surprises (cafezinho, sunset drive, specific note) count deeply.',
      'Comparison to gift-buying husbands is an emotional signal, not a factual verdict.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“You hate hugs and flowers cost $50 we don’t have, so what do you expect?”',
        quality: 'trap',
        explanation:
          'Blames her boundaries and budget literally, deepening hurt.',
      },
      {
        id: 'opt-b',
        label:
          'Validate her wish to feel pursued and thoughtfully surprised, and initiate a $0 touch-free surprise this week.',
        quality: 'best',
        explanation:
          'Meets the emotional core directly without touching budget or physical touch.',
      },
      {
        id: 'opt-c',
        label: 'Ignore the remark completely because you feel unappreciated.',
        quality: 'partial',
        explanation:
          'Silence confirms her fear of being invisible.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'cmp-06-holiday-travel-envy',
    title: '“Every Other Family Travels on Holidays While We Sit Here!”',
    pack: 'comparisons',
    sosTag: 'compared',
    category: 'comparison',
    likelyState: 'ADHD Novelty Hunger + Holiday Stress',
    frameworks: ['LEAP', 'Zero-Cost Novelty'],
    triggerContext:
      'Long holiday weekend in the US; school is out and neighbors are packing cars for trips.',
    literalQuote:
      '“Every single family on this street goes somewhere on holidays while we just sit staring at the driveway!”',
    nervousSystemReality:
      'Disrupted holiday routine + neighbors leaving magnifies boredom for her ADHD brain and the 3 pre-teens.',
    literalTrapWarning:
      'JADE Trap: Counting up the cost of her 3-month Brazil trips or hotel prices mid-argument.',
    factualRealityCheck:
      'Zero-cost day adventures (library museum passes, state/city trails, outdoor community concerts) break holiday stagnation without hotel bills.',
    script: {
      en: '“Watching everyone pack up makes staying home feel heavy—I get it. We’re not stuck inside all weekend: I’ll look up two free day spots tonight and handle all snacks and packing.”',
      ptBr: '“Ver todo mundo viajando faz ficar em casa pesar mesmo—eu entendo. Não precisamos ficar trancados: hoje à noite eu escolho dois passeios gratuitos e preparo toda a mochila e lanches.”',
    },
    boundaryFallback: {
      en: '“I hear the holiday frustration. I’m going to take 15 minutes to cool off, and then I’ll put together a free outing plan for tomorrow.”',
      ptBr: '“Eu entendo a frustração do feriado. Vou tirar 15 minutos para esfriar a cabeça e depois organizo um passeio gratuito para amanhã.”',
    },
    detoxChecklist: [
      'Holiday envy is a normal ADHD novelty spike when neighbors travel.',
      'Free day trips where I carry 100% of prep give real relief at $0.',
      'I never weaponize her 3-month Brazil trips during a US holiday frustration.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“You literally spend 3 months a year in Brazil, you travel way more than the neighbors!”',
        quality: 'trap',
        explanation:
          'Weaponizing Brazil stays triggers massive defensiveness and resentment.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the holiday sting and step into action planning a free local day adventure with zero prep on her.',
        quality: 'best',
        explanation:
          'Delivers novelty and relief without mentioning Brazil trip costs.',
      },
      {
        id: 'opt-c',
        label: 'Agree gloomily that life is hopeless until you earn double.',
        quality: 'trap',
        explanation:
          'Feeds shared helplessness.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'cmp-07-emotional-mirror-envy',
    title: '“Why Can’t You React Like a Normal Emotional Husband?”',
    pack: 'comparisons',
    sosTag: 'compared',
    category: 'rsd_affect',
    likelyState: 'RSD + Bipolar Intensity',
    frameworks: ['Autistic Bridge', 'DBT FAST'],
    triggerContext:
      'She shares dramatic news or frustration and wants instant matching excitement or outrage; your autistic response is measured.',
    literalQuote:
      '“Why can’t you just react like a normal partner?! Everyone else’s husband gets excited or mad with them—you’re always flat!”',
    nervousSystemReality:
      'Her nervous system equates mirrored vocal pitch with emotional solidarity. Differences in neurotype feel like rejection in the heat of the moment.',
    literalTrapWarning:
      'Harmful Masking Trap: Performing exhausting fake enthusiasm constantly, or internalizing "not normal" as brokenness.',
    factualRealityCheck:
      'Autistic steadiness is a legitimate, valuable way of loving. A short explicit verbal affirmation bridges the gap without faking a different personality.',
    script: {
      en: '“I feel things strongly inside even when my voice stays even. I really am on your team—tell me what feels biggest about this for you right now.”',
      ptBr: '“Eu sinto as coisas forte por dentro mesmo quando minha voz fica calma. Eu estou mesmo do seu lado—me conta o que mais está pesando para você nisso agora.”',
    },
    boundaryFallback: {
      en: '“My nervous system expresses care calmly, and I won’t apologize for how my brain is wired. Let’s pause 15 minutes and talk gently.”',
      ptBr: '“Meu jeito de demonstrar cuidado é mais calmo, e não posso mudar quem eu sou na força. Vamos pausar 15 minutos e conversar com calma.”',
    },
    detoxChecklist: [
      'My autistic calm expression is not defective—it is simply a different wiring.',
      'One explicit verbal statement ("I’m on your team") bridges more than fake theatrics.',
      'I protect my right to unmask and be steady in my own home.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“Emotionally overreacting doesn’t solve anything—staying flat is objectively better.”',
        quality: 'trap',
        explanation:
          'Framing her Brazilian/ADHD expressiveness as inferior guarantees an explosion.',
      },
      {
        id: 'opt-b',
        label:
          'Name your internal care explicitly in one warm sentence while inviting her to share what matters most.',
        quality: 'best',
        explanation:
          'Bridges autistic affect and RSD safely with zero harmful masking.',
      },
      {
        id: 'opt-c',
        label: 'Feel ashamed of your autism and withdraw into total silence.',
        quality: 'trap',
        explanation:
          'Hurts your self-esteem and deepens her sense of disconnection.',
      },
    ],
    xpReward: 25,
  },
];
