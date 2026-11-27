import { ScenarioDrill } from '../../types/domain';

export const AUTISTIC_MISUNDERSTANDINGS_SCENARIOS: ScenarioDrill[] = [
  {
    id: 'aut-01-literal-rhetorical',
    title: 'Literal Answer Trap: “Do You Even Want to Be Married?”',
    pack: 'autistic_comms',
    sosTag: 'cold_robotic',
    category: 'rsd_affect',
    likelyState: 'RSD Flare + Autistic Literal Processing',
    frameworks: ['Autistic Bridge', 'LEAP', 'DBT GIVE'],
    triggerContext:
      'She asks an emotionally loaded rhetorical question (“Do you even want to be married?” or “Don’t you think I look exhausted?”), and your 3-second analytical pause triggers an explosion.',
    literalQuote:
      '“Why did you hesitate for three seconds when I asked if you want to be married?! You actually had to THINK about it?!”',
    nervousSystemReality:
      'RSD expects instant emotional reassurance; your autistic brain treats every question as a real data query requiring an accurate scan before speaking—turning a 2-second processing pause into perceived rejection.',
    literalTrapWarning:
      'Literal Trap: Explaining "I was analyzing the nuances of our recent week before answering accurately." Never analyze a rhetorical reassurance question mid-storm.',
    factualRealityCheck:
      'A processing pause is neurotype latency—not secret doubt. When you recognize a rhetorical reassurance bid, answer the emotional core first ("Yes, I love you and want our marriage") cleanly.',
    script: {
      en: '“Yes—100% I want to be married to you. When I pause a second, my brain just buffers before speaking, not because I doubt us. I’m committed to you.”',
      ptBr: '“Sim—100% eu quero estar casado com você. Quando eu fico um segundo em silêncio, meu cérebro só trava um pouco para organizar as palavras, nunca por dúvida sobre nós. Eu escolho você.”',
    },
    boundaryFallback: {
      en: '“I’ve answered clearly: I choose our marriage. I’m taking 15 minutes to let my head clear so we don’t keep spiraling—back at [TIME].”',
      ptBr: '“Eu já respondi com clareza: eu escolho o nosso casamento. Vou tirar 15 minutos para esfriar a cabeça e volto às [HORA].”',
    },
    detoxChecklist: [
      'My 2-second autistic speech pause is processing latency—not hidden marital doubt.',
      'Rhetorical emotional questions ask for connection, not literal courtroom precision.',
      'Once I state my commitment clearly, I don’t need to re-prove it for hours.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“Well, if you define marriage over the past three tough weeks, it’s complicated…”',
        quality: 'trap',
        explanation:
          'Literal nuance mid-RSD triggers panic and hurts deeply.',
      },
      {
        id: 'opt-b',
        label:
          'Lead immediately with clear commitment ("Yes, 100%"), explain the brief speech buffer in one light line, and stop over-analyzing.',
        quality: 'best',
        explanation:
          'Soothes RSD instantly while normalizing autistic processing delay.',
      },
      {
        id: 'opt-c',
        label: 'Stay silent longer because you’re overwhelmed by how fast she reacted.',
        quality: 'trap',
        explanation:
          'Extended silence confirms her fear of rejection.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'sc-02-flat-affect',
    title: 'Flat Affect / Tone Police: “Sitting There Like a Robot”',
    pack: 'autistic_comms',
    sosTag: 'cold_robotic',
    category: 'rsd_affect',
    likelyState: 'RSD + Expressive Cultural Mismatch',
    frameworks: ['Autistic Bridge', 'DBT GIVE', 'LEAP'],
    triggerContext:
      'She is venting animatedly or crying about a stressful call. You are listening intently with a calm face and quiet posture.',
    literalQuote:
      '“Look at your face! You’re just sitting there like a robot! You don’t care at all that I’m hurting!”',
    nervousSystemReality:
      'Brazilian cultural expressiveness expects vocal/facial mirroring to signal empathy. Paired with RSD, your neutral autistic listening face gets misread as cold apathy.',
    literalTrapWarning:
      'Literal Trap: Defending "Look at my posture, I haven’t interrupted once!" OR burning out performing exaggerated theatrical faces.',
    factualRealityCheck:
      'Your quiet face means intense concentration and respect. A single verbal bridge during the storm (saving longer autism psychoeducation for Green Zone) defuses the misread.',
    script: {
      en: '“I hear how heavy this is for you. When my face goes still, it means I’m concentrating hard because I care—I’m right here with you.”',
      ptBr: '“{VOC_START}eu tô vendo como isso tá pesado pra você. Quando meu rosto fica quieto, não é frieza não, juro—é que eu tô concentrado no que você tá falando porque me importo muito.”',
      toneCue: 'Lower vocal pace • Gentle nod • Keep hands uncrossed.',
      literalBridgeNote:
        'Saying “não é frieza não, juro” directly reassures a Brazilian partner experiencing RSD.',
    },
    boundaryFallback: {
      en: '“I do care, and I can’t change my resting facial muscles under stress. I’m taking 15 minutes to reset so I don’t shut down—back at [TIME].”',
      ptBr: '“Eu me importo sim, e não consigo mudar minha expressão no meio do estresse. Vou tirar 15 minutos para não travar e volto às [HORA].”',
    },
    detoxChecklist: [
      'Autistic flat affect is deep listening—never coldness or apathy.',
      'A 1-sentence verbal marker bridges more safely than tiring fake expressions.',
      'Deeper explanations about autistic facial expression belong in calm Green Zones.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“I am listening. Look at my posture, I haven’t interrupted once.”',
        quality: 'trap',
        explanation:
          'Sounds clinical to someone in RSD, confirming her fear of detachment.',
      },
      {
        id: 'opt-b',
        label:
          'Reflect one emotion she expressed and state in one brief sentence that quiet focus is how you show attention.',
        quality: 'best',
        explanation:
          'Bridges autistic processing with RSD reassurance cleanly—touch-free and low-energy.',
      },
      {
        id: 'opt-c',
        label: 'Force exaggerated facial expressions and nod rapidly while panicking inside.',
        quality: 'partial',
        explanation:
          'Heavy masking burns your cognitive battery fast.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'aut-03-touch-double-bind',
    title: 'Touch-Aversion Double Bind: Distance Misread as Coldness',
    pack: 'autistic_comms',
    sosTag: 'cold_robotic',
    category: 'rsd_affect',
    likelyState: 'RSD + Touch-Free Boundary Tension',
    frameworks: ['Touch-Free Care', 'Autistic Bridge', 'LEAP'],
    triggerContext:
      'She dislikes physical touch during distress (and generally), so you sit calmly across the room—yet she accuses you of being distant.',
    literalQuote:
      '“You don’t even move or say anything when I’m upset! You just stay across the room like a stranger!”',
    nervousSystemReality:
      'Because you rightly respect her no-touch boundary, staying physically back PLUS staying quiet creates a sensory vacuum she reads as abandonment.',
    literalTrapWarning:
      'Literal Trap: Reaching out to hug/touch anyway (which violates her boundary and spikes sensory distress) OR pointing out "You told me you hate touch!"',
    factualRealityCheck:
      'Respecting no-touch does NOT mean going silent. Warm verbal presence, eye-level sitting nearby without touching, or bringing warm water/cafezinho bridges warmth cleanly.',
    script: {
      en: '“I’m staying across the room to give your body breathing space, not because I’m pulling away from you. I’m right here—do you want me to just listen, or bring you some water?”',
      ptBr: '“Estou ficando um pouco mais afastado para dar espaço ao seu corpo, nunca por frieza ou distância emocional. Estou bem aqui com você—quer que eu só te ouça agora, ou que eu traga uma água?”',
    },
    boundaryFallback: {
      en: '“I respect your space and I care about you. The volume got too loud for my head, so I’m stepping out for 20 quiet minutes and coming back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu respeito seu espaço e me importo com você. Minha cabeça deu uma travada com o volume alto aqui, então vou dar 20 minutinhos pra baixar a poeira e já volto às [HORA], tá?”',
    },
    detoxChecklist: [
      'Respecting her no-touch boundary + offering warm words solves the double bind.',
      'I never force hugs or touch when she dislikes it, even when confused.',
      'Non-touch presence (warm voice, water/cafezinho, staying engaged) shows love cleanly.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Walk up and hug her anyway so she stops calling you distant.',
        quality: 'trap',
        explanation:
          'Violates her touch-free boundary and triggers physical claustrophobia.',
      },
      {
        id: 'opt-b',
        label:
          'Clarify warmly that physical space respects her comfort while your voice/attention stays present, and offer listen or water.',
        quality: 'best',
        explanation:
          'Honors her no-touch preference while erasing the emotional distance illusion.',
      },
      {
        id: 'opt-c',
        label: '“You told me never to touch you, so what am I supposed to do?!”',
        quality: 'trap',
        explanation:
          'Literal frustration sounds sarcastic during distress.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'sc-08-sensory-withdrawal',
    title: 'Sensory Overload Shutdown: “You Always Hide in Your Office!”',
    pack: 'autistic_comms',
    sosTag: 'cold_robotic',
    category: 'rsd_affect',
    likelyState: 'Autistic Acoustic Overload + Bipolar/ADHD Escalation',
    frameworks: ['DBT FAST', 'Autistic Bridge'],
    triggerContext:
      'Kids are loud and she has been venting loudly for 35 minutes. Your brain starts freezing/going nonverbal so you step toward a quiet room.',
    literalQuote:
      '“Great, walk away again! You ALWAYS hide in your office when things get hard and leave me alone!”',
    nervousSystemReality:
      'Unannounced stepping away looks like stonewalling or abandonment—even though staying guarantees an autistic shutdown or meltdown.',
    literalTrapWarning:
      'Literal Trap: Closing the door silently without a return time (triggers panic) OR forcing yourself to endure until you go completely nonverbal.',
    factualRealityCheck:
      'Predictable, time-boxed timeouts protect both your neurological safety and her attachment security.',
    script: {
      en: '“I care deeply about what you’re saying and I’m not ignoring you, I swear. My head got scrambled with all the noise and if I answer now I’ll say something foolish. I’m taking 20 quiet minutes in the room to let the dust settle, and I’ll be right back to talk properly at [TIME], okay?”',
      ptBr: '“{VOC_START}eu me importo muito com o que você tá falando e não tô te ignorando, juro. É que minha cabeça embaralhou com o barulho e se eu responder agora vou falar besteira. Vou ficar 20 minutinhos quieto ali no quarto só pra baixar a poeira da mente e já volto às [HORA] pra gente conversar direito, tá?”',
      toneCue: 'Speak softly and steadily • Avoid sounding rushed or annoyed • Return on the exact promised minute.',
      literalBridgeNote:
        '“Falar besteira” + “baixar a poeira da mente” + “tá?” replaces clinical autism jargon with warm, relatable Brazilian speech.',
    },
    boundaryFallback: {
      en: '“Taking my 20 quiet minutes in the room now to clear my head. Back at [TIME], okay?”',
      ptBr: '“{VOC_START}tô indo pro quarto tirar esses 20 minutinhos em silêncio pra clarear a mente. Volto às [HORA], tá?”',
    },
    detoxChecklist: [
      'Stepping out with an exact return time is responsible regulation—not abandonment.',
      'My brain going quiet under noise is neurological overload, not stubbornness.',
      'Keeping my promised check-in minute builds long-term trust.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Close the office door silently without saying when you’ll return.',
        quality: 'trap',
        explanation:
          'Ambiguity triggers abandonment panic and often causes her to follow you.',
      },
      {
        id: 'opt-b',
        label:
          'State care + name sensory overload + give an exact clock time for checking back in (e.g., 20 minutes).',
        quality: 'best',
        explanation:
          'Protects your brain from shutdown while removing abandonment ambiguity.',
      },
      {
        id: 'opt-c',
        label: 'Stay in the loud room until you shut down completely or snap.',
        quality: 'trap',
        explanation:
          'Causes autistic burnout and guarantees escalation.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'sc-11-fact-correcting',
    title: 'Fact-Correcting Reflex: “You Correct Details Instead of Listening!”',
    pack: 'autistic_comms',
    sosTag: 'cold_robotic',
    category: 'rsd_affect',
    likelyState: 'Emotional Venting vs. Autistic Accuracy Reflex',
    frameworks: ['Autistic Bridge', 'LEAP'],
    triggerContext:
      'She says "The school waited a whole week to reply!" when your calendar knows it was 3 days, and you correct the number.',
    literalQuote:
      '“Why do you ALWAYS correct every tiny detail instead of just being on my side?!”',
    nervousSystemReality:
      'In emotional storytelling, "a whole week" means "it felt agonizingly slow." Correcting the day count feels like cross-examining her.',
    literalTrapWarning:
      'Literal Trap: Arguing "Accuracy matters if we email them back!" before her emotional wave has even landed.',
    factualRealityCheck:
      'Letting imprecise hyperbole pass during venting costs you zero integrity and saves huge emotional energy.',
    script: {
      en: '“You’re right—the exact day count doesn’t matter, what matters is how frustrating it felt waiting on them. I’m on your team.”',
      ptBr: '“Você tem razão—o número exato de dias não importa, o que importa é como foi frustrante ficar esperando eles. Estou do seu lado.”',
    },
    boundaryFallback: {
      en: '“Sorry for jumping into details—I’m listening to how frustrating it was, not grading timelines. Let’s take a quick breath.”',
      ptBr: '“Desculpa por focar no detalhe—estou ouvindo a sua frustração, não corrigindo você. Vamos respirar um segundo.”',
    },
    detoxChecklist: [
      'In emotional stories, exaggerated timelines signal frustration—not dishonesty.',
      'Dropping minor corrections preserves connection and saves my battery.',
      'Exact dates only matter later when actually drafting an email.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“Well, accuracy matters if we’re going to email the school back.”',
        quality: 'trap',
        explanation:
          'Right facts, wrong moment—wait until venting ends.',
      },
      {
        id: 'opt-b',
        label:
          'Drop the minor correction immediately, validate the frustration, and save exact details only for later action.',
        quality: 'best',
        explanation:
          'Separates emotional venting from technical problem-solving cleanly.',
      },
      {
        id: 'opt-c',
        label: 'Suppress every thought indefinitely so you never speak.',
        quality: 'partial',
        explanation:
          'Breeds over-masking resentment.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'aut-06-blunt-tone-rsd',
    title: 'Direct Autistic Phrasing Misread via RSD as Harshness',
    pack: 'autistic_comms',
    sosTag: 'cold_robotic',
    category: 'rsd_affect',
    likelyState: 'ADHD RSD + Direct Speech Style',
    frameworks: ['Autistic Bridge', 'DBT GIVE'],
    triggerContext:
      'You state a logistical fact concisely ("The stove is still on" or "That won’t fit in the car") without vocal softening.',
    literalQuote:
      '“Why do you have to talk to me like I’m an idiot?! Your tone is so harsh and superior!”',
    nervousSystemReality:
      'ADHD RSD fills in missing vocal padding ("Hey, quick heads-up...") as anger or condescension.',
    literalTrapWarning:
      'JADE Trap: Debating "I wasn’t using a harsh tone, listen to my decibels!"',
    factualRealityCheck:
      'You meant efficiency, not superiority. Clarifying intent in 6 words ("No criticism meant—just practical info") repairs fast without groveling.',
    script: {
      en: '“Zero criticism meant—my words come out overly blunt when I’m focused. I definitely don’t think you’re wrong; I was just flagging the stove.”',
      ptBr: '“Não foi crítica nenhuma—às vezes minhas palavras saem diretas demais quando estou focado. Eu não acho nada disso de você; só avisei do fogão mesmo.”',
    },
    boundaryFallback: {
      en: '“My intent wasn’t harsh, and I hear it landed hard. I’m going to take 15 minutes so this doesn’t escalate.”',
      ptBr: '“Minha intenção não foi ser grosso, e sei que soou pesado. Vou dar 15 minutos para isso não escalar.”',
    },
    detoxChecklist: [
      'Direct autistic phrasing means efficiency—not condescension.',
      'Clarifying "no criticism meant" repairs RSD without apologizing for existing.',
      'Adding a tiny warm opener ("Quick note") helps in calm moments, without heavy masking.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“I literally just stated a fact! Stop reading hostility into neutral sentences!”',
        quality: 'trap',
        explanation:
          'Commands like "stop reading hostility" spike RSD shame.',
      },
      {
        id: 'opt-b',
        label:
          'State your benign intent clearly ("Zero criticism meant, my phrasing came out blunt") without arguing decibels.',
        quality: 'best',
        explanation:
          'Disarms RSD instantly while keeping your dignity.',
      },
      {
        id: 'opt-c',
        label: 'Apologize profusely for ten minutes as if you committed a cruel offense.',
        quality: 'partial',
        explanation:
          'Over-apologizing drains energy and reinforces walking on eggshells.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'sc-09-long-distance-whatsapp',
    title: 'Sharp WhatsApp Text Storm (While She’s in Brazil)',
    pack: 'autistic_comms',
    sosTag: 'cold_robotic',
    category: 'long_distance_reentry',
    likelyState: 'Long-Distance Tone Ambiguity + Solo-Parenting Stress',
    frameworks: ['LEAP', 'DBT FAST'],
    triggerContext:
      'During a 3-month stay in Brazil with the 3 kids, a short logistical text from you triggers 8 rapid sharp WhatsApp messages.',
    literalQuote:
      '“Must be nice having a quiet house in the US while I deal with everything here by myself!!”',
    nervousSystemReality:
      'Flat text strips warmth and invites RSD distortion across miles when she is carrying 3 pre-teens in another country.',
    literalTrapWarning:
      'Literal Trap: Typing a 5-paragraph rebuttal listing your US workday hours OR replying "Ok." / thumbs-up.',
    factualRealityCheck:
      'Never fight over WhatsApp text. A calm 45-second voice note conveys tone and care better than 50 text messages.',
    script: {
      en: '[45-sec Voice Note]: “I hear how exhausting it is carrying the kids all day there without me beside you. I miss you guys and appreciate everything you’re holding down. Let me wrap this work block and call you at 7 PM your time.”',
      ptBr: '[Áudio de 45s]: “Eu sinto como está exaustivo segurar tudo com as crianças aí sem eu estar por perto. Estou com saudade e sou muito grato por tudo que você está dando conta. Vou terminar essa demanda aqui e te ligo às 19h daí.”',
    },
    boundaryFallback: {
      en: '[Voice Note]: “I care about you and don’t want us fighting over text. I’m stepping back from WhatsApp for an hour so I can finish work and call you calmly at 7 PM.”',
      ptBr: '[Áudio]: “Eu me importo com você e não quero que a gente brigue por mensagem. Vou pausar o WhatsApp por uma hora para terminar o trabalho e te ligo com calma às 19h.”',
    },
    detoxChecklist: [
      'WhatsApp text strips human warmth and magnifies RSD across time zones.',
      'One calm 45-second voice note beats 20 defensive text messages.',
      'Competing over who is more tired across countries helps neither partner.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Type a 5-paragraph bullet list detailing how busy your US workday and chores are.',
        quality: 'trap',
        explanation:
          'Competing over exhaustion via text never resolves loneliness.',
      },
      {
        id: 'opt-b',
        label:
          'Stop rapid texting, send one warm 45-second voice note validating her load, and name a specific call time.',
        quality: 'best',
        explanation:
          'Voice tone calms RSD while protecting your workday focus.',
      },
      {
        id: 'opt-c',
        label: 'Reply with a single thumbs-up emoji or “Ok.”',
        quality: 'trap',
        explanation:
          'Terse replies read as icy sarcasm during conflict.',
      },
    ],
    xpReward: 25,
  },
];
