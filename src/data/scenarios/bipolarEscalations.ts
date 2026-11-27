import { ScenarioDrill } from '../../types/domain';

export const BIPOLAR_ESCALATIONS_SCENARIOS: ScenarioDrill[] = [
  {
    id: 'bip-01-history-erasure',
    title: 'Total History Erasure: “You Have NEVER Loved Me!”',
    pack: 'bipolar_escalations',
    sosTag: 'late_night',
    category: 'prodromal_safety',
    likelyState: 'Bipolar I Mixed-Irritable / State-Dependent Memory',
    frameworks: ['LEAP', 'DBT FAST'],
    triggerContext:
      'Mid-conflict during a mixed-irritable or late-luteal peak, she rewrites your entire multi-year marriage as a lie.',
    literalQuote:
      '“You have NEVER loved me, you have NEVER supported me, all these years with you were a complete lie!”',
    nervousSystemReality:
      'In Bipolar I mixed states, mood dictates memory access (state-dependent memory): her brain literally cannot feel past warmth right now, so pain feels timeless.',
    literalTrapWarning:
      'JADE Trap: Listing 15 historical examples of sacrifices you made ("Remember in 2022 when I...") is 100% immune to logic during state-dependent memory and extends the fight by hours.',
    factualRealityCheck:
      'Her temporary inability to feel your love does not erase years of real devotion, sacrifice, and daily presence. Hold your truth silently.',
    script: {
      en: '“It breaks my heart that things feel so painful right now that all the good feels invisible. I know I love you and I’ve stood by us—let’s pause the argument so we don’t tear each other down tonight.”',
      ptBr: '“Parte meu coração ver você sentindo tanta dor agora a ponto de nada bom parecer real. Eu sei que te amo e que sempre estive ao nosso lado—vamos pausar essa discussão para não nos machucarmos ainda mais hoje.”',
    },
    boundaryFallback: {
      en: '“I love you, and I won’t debate our entire marriage history while we’re both hurting. I’m taking 20 quiet minutes to clear the dust and checking back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu te amo e não vou discutir toda a história do nosso casamento no meio dessa dor. Vou ficar 20 minutinhos quieto pra baixar a poeira da mente e volto às [HORA], tá?”',
    },
    detoxChecklist: [
      'Bipolar state-dependent memory temporarily hides good history—it cannot erase objective truth.',
      'Proving past sacrifices with timelines never works mid-storm.',
      'I know the years of real care I’ve given this marriage and our 3 kids.',
    ],
    options: [
      {
        id: 'opt-a',
        label:
          'Pull out old photos and recite a 10-minute timeline of every sacrifice you made over the years.',
        quality: 'trap',
        explanation:
          'State-dependent memory rejects factual evidence mid-episode and fuels circular debate.',
      },
      {
        id: 'opt-b',
        label:
          'Acknowledge how painful the present moment feels without accepting the rewrite, hold calm truth, and pause the fight.',
        quality: 'best',
        explanation:
          'Honors LEAP empathy while refusing to enter an unwinnable history trial.',
      },
      {
        id: 'opt-c',
        label: 'Believe her literally and spiral into despair thinking the marriage failed.',
        quality: 'trap',
        explanation:
          'Absorbing mixed-state hyperbole as objective reality causes severe emotional injury.',
      },
    ],
    xpReward: 35,
  },
  {
    id: 'bip-02-late-night-debate',
    title: '11:30 PM Circular Argument Trap (Sleep Defense)',
    pack: 'bipolar_escalations',
    sosTag: 'late_night',
    category: 'prodromal_safety',
    likelyState: 'Elevated / Racing Thoughts + Sleep Risk',
    frameworks: ['DBT FAST', 'Safety Protocol', 'LEAP'],
    triggerContext:
      '11:30 PM on a work night. Her thoughts are racing and she insists on "finishing this whole relationship conversation right now."',
    literalQuote:
      '“Don’t you dare go to sleep! We are NOT sleeping until we solve every single problem in this marriage tonight!”',
    nervousSystemReality:
      'Racing Bipolar thoughts create urgent dread that feels like everything must be solved before midnight—yet staying up destroys the very sleep that stabilizes Bipolar I.',
    literalTrapWarning:
      'Fawning Trap: Staying up until 2:30 AM trying to resolve an unsolvable circular debate triggers mania/mixed worsening for her AND autistic burnout for you.',
    factualRealityCheck:
      'Nothing in human psychology gets resolved at midnight under adrenaline. Protecting sleep IS protecting the marriage—no permission required.',
    script: {
      en: '“This matters to us—I don’t want to pretend nothing happened. But it’s past 11:30, we’re both at the edge of exhaustion, and talking now will only hurt us. Let’s rest our bodies tonight, and tomorrow with a fresh head I’ll listen calmly.”',
      ptBr: '“{VOC_START}esse assunto é importante pra gente, não quero fingir que nada aconteceu. Mas já passa das onze e meia, nós dois estamos no limite do cansaço e conversar agora só vai machucar a gente. Vamos descansar o corpo hoje, e amanhã com a cabeça fresca eu te escuto com calma, tá?”',
      toneCue: 'Dim lights • Gentle low voice • Stop after the last sentence and go rest calmly.',
      literalBridgeNote:
        '“Não quero fingir que nada aconteceu” reassures her it’s not dismissal, while “cabeça fresca” softens the midnight boundary.',
    },
    boundaryFallback: {
      en: '“I will not argue past 11 PM—protecting sleep keeps our home safe. Goodnight, I love you, and I’ll see you in the morning.”',
      ptBr: '“Não vou discutir depois das 23h—proteger o sono mantém nossa casa segura. Boa noite, eu te amo, e nos falamos amanhã de manhã.”',
    },
    detoxChecklist: [
      'Sleep loss is the #1 fuel for Bipolar I mania and mixed episodes.',
      'Holding a midnight sleep boundary protects her brain, my brain, and the 3 kids.',
      'Walking away to sleep at 11:30 PM with a promised morning check-in is responsible love.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Stay awake until 3 AM debating point after point hoping she’ll finally feel satisfied.',
        quality: 'trap',
        explanation:
          'Circular late-night debates never reach closure and destabilize both nervous systems.',
      },
      {
        id: 'opt-b',
        label:
          'Express care warmly, hold a firm unilateral sleep boundary, and promise a specific daytime window tomorrow.',
        quality: 'best',
        explanation:
          'Defends Bipolar sleep stability and prevents autistic exhaustion.',
      },
      {
        id: 'opt-c',
        label: 'Tell her bluntly: “You’re acting crazy and manic, go take your meds and shut up!”',
        quality: 'trap',
        explanation:
          'Hostile clinical labeling escalates rage and destroys safety.',
      },
    ],
    xpReward: 35,
  },
  {
    id: 'bip-03-suspicious-misread',
    title: 'Suspicious Misreading of Neutral Sigh or Phone Check',
    pack: 'bipolar_escalations',
    sosTag: 'late_night',
    category: 'prodromal_safety',
    likelyState: 'Mixed-Irritable / Hypervigilant Threat Scan',
    frameworks: ['LEAP', 'DBT GIVE', 'Autistic Bridge'],
    triggerContext:
      'You check a work/school notification or let out a tired physical sigh while sitting quietly, and she accuses you of hiding something or judging her.',
    literalQuote:
      '“Why did you sigh like that and tilt your phone?! Who are you complaining about me to?! Stop lying!”',
    nervousSystemReality:
      'Elevated/mixed Bipolar hypervigilance scans neutral cues as secret threats or betrayal.',
    literalTrapWarning:
      'Literal Trap: Getting defensive ("That’s paranoid, I was just breathing!") OR spiraling into panic trying to prove innocence for an hour.',
    factualRealityCheck:
      'A calm, transparent 1-sentence clarification ("Just checking the kids’ school app and taking a breath—nothing hidden") plus calm refusal to enter an interrogation works best.',
    script: {
      en: '“Nothing hidden at all—I was just checking the school/work alert and letting out a tired breath. I’m not talking about you to anyone, and I care about you.”',
      ptBr: '“Não tem nada escondido—eu só estava olhando um aviso da escola/trabalho e soltei um suspiro cansado. Não estou falando de você para ninguém, e eu me importo com você.”',
    },
    boundaryFallback: {
      en: '“I’ve told you honestly what I was doing. I won’t stay in an interrogation—taking 20 quiet minutes to clear my head and checking back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu já te falei a verdade do que tava fazendo. Não vou ficar num interrogatório—vou tirar 20 minutinhos em silêncio pra baixar a poeira e volto às [HORA], tá?”',
    },
    detoxChecklist: [
      'Hypervigilant misreading of sighs or phone posture is a Bipolar/RSD threat flare.',
      'One calm honest clarification is enough—I don’t owe endless cross-examination.',
      'Keep an eye on Radar signals if suspiciousness plus low sleep persists.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“You’re being completely paranoid right now, get help!”',
        quality: 'trap',
        explanation:
          'Calling someone paranoid mid-hypervigilance locks them into threat mode.',
      },
      {
        id: 'opt-b',
        label:
          'Give one calm, matter-of-fact transparent answer without defensiveness, and step away for 20 min if interrogation continues.',
        quality: 'best',
        explanation:
          'Reassures cleanly without rewarding endless suspicion loops.',
      },
      {
        id: 'opt-c',
        label: 'Hide your phone awkwardly and refuse to say anything.',
        quality: 'trap',
        explanation:
          'Unexplained secrecy intensifies threat perception.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'bip-04-euphoria-to-rage',
    title: 'Sudden Flip From Euphoric Plan to Rage Over Practical Reality',
    pack: 'bipolar_escalations',
    sosTag: 'late_night',
    category: 'prodromal_safety',
    likelyState: 'Elevated / Rapid-Cycling Bipolar Shift',
    frameworks: ['LEAP', 'DBT FAST'],
    triggerContext:
      'She excitedly proposes an urgent major move, trip, or remodel today; when logistics pause it, euphoria flips instantaneously into fury.',
    literalQuote:
      '“You kill every single spark of joy in me!! Five minutes ago I was excited and you ALWAYS crush everything!”',
    nervousSystemReality:
      'In Bipolar activation, high dopamine crashes violently into irritability the second reality introduces friction—like hitting a brick wall at 90 mph.',
    literalTrapWarning:
      'Literal Trap: Rapid-firing practical obstacles ("First, permits take 6 months; second, we have no cash...").',
    factualRealityCheck:
      'Join the *emotion* of her vision ("I love seeing your spark") before gently parking logistics for later—and never blame yourself for the sudden mood flip.',
    script: {
      en: '“I didn’t mean to crush your spark—I actually love seeing you excited about things. Let’s keep the dream alive on paper tonight without worrying about steps yet, and let me grab us some water.”',
      ptBr: '“Eu não quis apagar o seu entusiasmo—eu gosto muito de ver você animada com ideias. Vamos só guardar esse sonho no papel hoje sem pensar em obstáculos agora, deixa eu pegar uma água para nós.”',
    },
    boundaryFallback: {
      en: '“I love your excitement, and I can’t stay in the room while voices are yelling. Taking 20 minutes to cool down—back at [TIME].”',
      ptBr: '“Eu admiro seu entusiasmo, mas não consigo ficar aqui enquanto houver gritos. Vou tirar 20 minutos e volto às [HORA].”',
    },
    detoxChecklist: [
      'The 0-to-100 flip from euphoria to rage is Bipolar neurochemistry—not my fault.',
      'Joining the positive feeling first avoids triggering the brick-wall crash.',
      'I don’t need to agree to unsafe plans to stay warm.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'List all 8 practical reasons her plan is impossible right now.',
        quality: 'trap',
        explanation:
          'Logically dismantling an elevated dream sparks intense rage.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the joy/spark first, park logistics gently on paper without committing, and pause if yelling starts.',
        quality: 'best',
        explanation:
          'Uses LEAP Agree/Empathize cleanly while guarding practical boundaries.',
      },
      {
        id: 'opt-c',
        label: 'Promise to start the impossible remodel tonight to bring back her smile.',
        quality: 'trap',
        explanation:
          'Unsustainable fawning deepens later crisis.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'sc-07-prodromal-sleep',
    title: '3 AM Rapid Plans + Sharp Irritability (2 Nights Low Sleep)',
    pack: 'bipolar_escalations',
    sosTag: 'late_night',
    category: 'prodromal_safety',
    likelyState: 'Prodromal / Mixed-Elevated Bipolar Alert',
    frameworks: ['Safety Protocol', 'LEAP', 'DBT FAST'],
    triggerContext:
      'She slept <4.5 hours for two nights straight. At 11:30 PM she is rearranging furniture, speaking rapidly, and snapping when you yawn.',
    literalQuote:
      '“Why are you standing there yawning?! You ALWAYS drag me down when I finally have energy to fix this house!”',
    nervousSystemReality:
      'Classic Bipolar I prodromal signal: reduced need for sleep + motor/speech acceleration + hair-trigger irritability.',
    literalTrapWarning:
      'Literal Trap: Confronting her bluntly ("You’re getting manic!") OR staying up until 2 AM rearranging rooms to keep peace.',
    factualRealityCheck:
      'This is neurobiology, not a marital debate. Zero debate, protect your sleep, log `sleep_reduced` in Radar, and prepare to activate your Safety & Medical Support Card.',
    script: {
      en: '“I love you and can see your mind has tons of energy tonight. My brain is exhausted and I need sleep so I stay steady tomorrow. I’m heading to bed now, and we can look at it calmly tomorrow afternoon.”',
      ptBr: '“Eu te amo e vejo que sua mente está cheia de energia hoje. Meu cérebro está exausto e preciso dormir para ficar firme amanhã. Vou me deitar agora e olhamos isso com calma amanhã à tarde.”',
    },
    boundaryFallback: {
      en: '“I’m going to sleep now to protect tomorrow. Goodnight—I love you.”',
      ptBr: '“Vou dormir agora para cuidar do nosso amanhã. Boa noite—eu te amo.”',
    },
    detoxChecklist: [
      '2+ nights under 5h sleep + high velocity is a clinical prodromal signal.',
      'I logged sleep loss in Radar and opened my Safety & Medical Support Card for tomorrow.',
      'I protected my own sleep instead of joining late-night stimulation.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Point out firmly: “You’re getting manic because you haven’t slept, stop!”',
        quality: 'trap',
        explanation:
          'Calling out mania bluntly mid-activation triggers confrontation.',
      },
      {
        id: 'opt-b',
        label:
          'Use calm LEAP warmth + non-negotiable sleep boundary, dim lights, log sleep loss in Radar, and review Safety Card tomorrow.',
        quality: 'best',
        explanation:
          'Protects your nervous system, avoids fueling activation, and cues clinical support.',
      },
      {
        id: 'opt-c',
        label: 'Stay up until 2 AM helping rearrange rooms to keep the peace.',
        quality: 'trap',
        explanation:
          'Worsens your overload while reinforcing nocturnal stimulation.',
      },
    ],
    xpReward: 35,
  },
  {
    id: 'bip-06-clinical-boundary',
    title: 'When De-Escalation Stops Working (Clinical / Safety Boundary)',
    pack: 'bipolar_escalations',
    sosTag: 'late_night',
    category: 'prodromal_safety',
    likelyState: 'Severe Manic / Mixed Escalation',
    frameworks: ['Safety Protocol', 'DBT FAST'],
    triggerContext:
      'Verbal intensity escalates into relentless following through doors, throwing objects, or unsafe agitation despite calm validation.',
    literalQuote:
      '“You don’t get to walk away from me! Stand right there and listen until I’m done!!”',
    nervousSystemReality:
      'Reasoning and LEAP communication are temporarily offline when Bipolar arousal crosses into acute behavioral escalation.',
    literalTrapWarning:
      'Trap: Believing "If I just find the right magic script, she will calm down." No script works once physical/safety boundaries are crossed.',
    factualRealityCheck:
      'Protecting physical/emotional safety for yourself and the 3 pre-teens overrides communication exercises. Leave the room/house safely and use your Safety Plan (Prescriber / Ally / US 988 or BR 188/192).',
    script: {
      en: '“I love you, and I will not stay where yelling or blocking doors is happening. I’m taking the kids to a calm space/stepping outside for safety now, and I’ll reach out when things are safe.”',
      ptBr: '“Eu te amo, mas não posso ficar onde há gritos ou portas bloqueadas. Estou indo para um lugar calmo/seguro com as crianças agora e falo com você quando tudo estiver seguro.”',
    },
    boundaryFallback: {
      en: '“Safety comes first right now. Contacting our trusted ally / medical support as agreed in our Green-Zone Safety Plan.”',
      ptBr: '“A segurança vem em primeiro lugar agora. Vou acionar nosso contato de confiança / suporte médico conforme combinamos.”',
    },
    detoxChecklist: [
      'When safety or physical space is violated, communication scripts stop and safety boundaries begin.',
      'Calling our trusted ally, psychiatrist, or 988 / CVV 188 is protective care—not betrayal.',
      'My 3 kids and I deserve physical and neurological safety at all times.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Keep standing in the doorway testing different validation phrases while getting cornered.',
        quality: 'trap',
        explanation:
          'Communication skills cannot override acute mania or unsafe escalation.',
      },
      {
        id: 'opt-b',
        label:
          'Exit calmly with the 3 kids to a safe room/space, avoid arguing back, and activate the Safety & Medical Support Card.',
        quality: 'best',
        explanation:
          'Puts safety and clinical support first cleanly.',
      },
      {
        id: 'opt-c',
        label: 'Shout louder than her to force her to back down.',
        quality: 'trap',
        explanation:
          'Dangerous escalation around the children.',
      },
    ],
    xpReward: 35,
  },
  {
    id: 'sc-12-depressive-trough',
    title: 'Depressive Trough: “I’m a Terrible Mom & Wife—Leave Me Alone”',
    pack: 'bipolar_escalations',
    sosTag: 'late_night',
    category: 'depressive_trough',
    likelyState: 'Bipolar Depressive Phase + Menstrual Day 2',
    frameworks: ['LEAP', 'DBT GIVE', 'Touch-Free Care'],
    triggerContext:
      'She hasn’t left the bedroom much and speaks quietly with heavy self-blame and hopelessness.',
    literalQuote:
      '“I’m useless. The kids deserve a better mom and you’d all be happier without having to deal with me.”',
    nervousSystemReality:
      'Bipolar depressive neurochemistry creates intense guilt and negative distortion. Neither high-energy pep talks nor physical touch helps right now.',
    literalTrapWarning:
      'Trap: Delivering a 10-minute pep talk proving her wrong OR forcing hugs when she dislikes touch. Also watch carefully for any explicit self-harm signals.',
    factualRealityCheck:
      'Quiet, low-demand practical presence (handling dinner/kids, warm water/snack nearby, gentle check-in without pressure) steadies the room.',
    script: {
      en: '“I’m really sorry today feels this heavy. You are not useless—you’re depleted, and I’m not going anywhere. I’ve got the kids and dinner covered; I left warm water and snacks by the kitchen whenever you want them.”',
      ptBr: '“Sinto muito que hoje esteja tão pesado assim. Você não é inútil—você está esgotada, e eu não vou a lugar nenhum. Já assumi as crianças e o jantar; deixei água e um lanche na cozinha para quando quiser.”',
    },
    boundaryFallback: {
      en: '“I’m staying close in the house while giving you quiet rest. If these dark thoughts feel unsafe at all, please tell me so we can call your doctor or 988/188 together.”',
      ptBr: '“Estou por perto em casa te dando descanso em silêncio. Se esses pensamentos pesados parecerem inseguros, me avisa para chamarmos seu médico ou apoio juntos.”',
    },
    detoxChecklist: [
      'Depressive self-blame is Bipolar chemistry—not objective reality about her or our marriage.',
      'Touch-free practical support (handling kids/dinner + quiet warmth) heals more than pep talks.',
      'Watch gently for any self-harm warning signs and keep the Safety Card handy.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Deliver a 10-minute pep talk listing 12 accomplishments to prove her wrong.',
        quality: 'partial',
        explanation:
          'High-energy logic pep talks feel exhausting during clinical depression.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the heaviness gently, state steady commitment without pressuring touch or talk, and quietly absorb household duties.',
        quality: 'best',
        explanation:
          'Provides safety, removes kid-logistics guilt, and respects touch-free comfort.',
      },
      {
        id: 'opt-c',
        label: 'Walk up and insist on holding or hugging her until she feels better.',
        quality: 'trap',
        explanation:
          'Violates her touch-free preference and adds sensory claustrophobia.',
      },
    ],
    xpReward: 30,
  },
];
