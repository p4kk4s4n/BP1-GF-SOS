import { ScenarioDrill } from '../../types/domain';

export const PARENTING_AND_OVERWHELM_SCENARIOS: ScenarioDrill[] = [
  {
    id: 'par-01-monotropic-clash',
    title: '“I Think of EVERYTHING While You Do Only One Thing!”',
    pack: 'parenting_overwhelm',
    sosTag: 'kids_chaos',
    category: 'kid_overload',
    likelyState: 'ADHD Mental Overload vs. Autistic Monotropism',
    frameworks: ['Executive Relief', 'Autistic Bridge', 'LEAP'],
    triggerContext:
      'Weekday evening juggling 3 pre-teens (homework, sports bags, dinner). Your monotropic autistic brain is deeply absorbed in finishing one chore sequentially.',
    literalQuote:
      '“I have to think of EVERYTHING in this house while you just tunnel-vision on one single thing at a time!”',
    nervousSystemReality:
      'Her ADHD mind sees 14 unfinished fragments simultaneously and panics; seeing you calmly focused on just 1 task feels like you don’t see the other 13.',
    literalTrapWarning:
      'JADE Trap: Explaining "Sequential focus is literally how autistic brains work!" mid-dinner rush.',
    factualRealityCheck:
      'Autistic monotropic depth gets things finished cleanly, while explicit handoffs bridge the 13 invisible items without turning it into a character battle.',
    script: {
      en: '“Your brain is holding ten things at once and that’s exhausting. Give me two seconds to finish putting this pan down—then tell me the top two kid things and I’ll take them completely.”',
      ptBr: '“Sua mente está segurando dez coisas ao mesmo tempo e isso esgota mesmo. Só dois segundos para eu terminar essa panela—me fala as duas coisas mais urgentes das crianças que eu assumo inteiro.”',
    },
    boundaryFallback: {
      en: '“I want to carry my half cleanly. Give me 10 minutes to finish the kids’ dinner setup and step out for a breath so we don’t clash.”',
      ptBr: '“Eu quero dividir o peso direito. Me dá 10 minutos para terminar o jantar das crianças e respirarmos um pouco.”',
    },
    detoxChecklist: [
      'Monotropic focus isn’t selfishness—it’s how my autistic brain works reliably.',
      'Asking "give me the top two" converts chaotic panic into concrete action.',
      'I carry huge household weight even when I execute sequentially.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“I’m literally cleaning the kitchen right now! Do you want me to stop halfway and do three things badly?”',
        quality: 'trap',
        explanation:
          'Sarcasm mid-overload spikes tension immediately.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the exhausting mental juggling, finish your 10-second step, and immediately take the top 1–2 kid bottlenecks.',
        quality: 'best',
        explanation:
          'Honors both monotropic completion and rapid ADHD relief.',
      },
      {
        id: 'opt-c',
        label: 'Drop what you’re doing frantically and bounce between 5 tasks at once until you burn out.',
        quality: 'trap',
        explanation:
          'Destroys autistic executive stability.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'par-02-luteal-cup-explosion',
    title: 'Exploding Over a Minor Detail (Unwashed Cup / Lost Shoe)',
    pack: 'parenting_overwhelm',
    sosTag: 'kids_chaos',
    category: 'kid_overload',
    likelyState: 'Late Luteal Hormonal Drop + Sensory Last Straw',
    frameworks: ['LEAP', 'DBT GIVE'],
    triggerContext:
      'Late Luteal Day 25. You’ve handled major chores, yet one stray unwashed cup or kid’s missing shoe triggers an explosion.',
    literalQuote:
      '“Nobody in this house cares about anything I ask! Look at this cup sitting here again—I’m done!”',
    nervousSystemReality:
      'It is never about the cup. During Late Luteal estrogen drop, one tiny visual friction item acts as the "last drop" overflowing an already full stress bucket.',
    literalTrapWarning:
      'Literal Trap: Debating "I washed 14 dishes and left ONE cup for 10 minutes!"—arguing proportionality never works on a full stress bucket.',
    factualRealityCheck:
      'Fix the tiny visual trigger silently if quick, validate the overall exhaustion, and never take disproportionate rage over a cup as a literal assessment of your care.',
    script: {
      en: '“It’s not even about that cup—you’re completely maxed out today. I’ve got the sink and I’m checking the kids’ shoes right now; go sit down for 15 minutes.”',
      ptBr: '“Eu sei que nem é por causa desse copo—você está no limite hoje. Eu já resolvo a pia e vejo o tênis das crianças agora; vai sentar e descansar 15 minutos.”',
    },
    boundaryFallback: {
      en: '“I hear how maxed out you are. I’ll clear the counter, and I’m taking 15 quiet minutes so we don’t yell over a cup.”',
      ptBr: '“Eu sei que você está no limite. Vou limpar a bancada e tirar 15 minutos em silêncio para a gente não brigar por causa de um copo.”',
    },
    detoxChecklist: [
      'A disproportionate explosion over a cup is a Late Luteal "full bucket" spill—not reality.',
      'Arguing proportionality ("I washed 14 dishes!") wastes energy.',
      'I am not careless because one minor detail slipped.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“I washed 14 dishes this morning and you’re screaming over ONE cup? That’s absurd!”',
        quality: 'trap',
        explanation:
          'Calling her reaction absurd mid-Luteal spike escalates into an hour-long war.',
      },
      {
        id: 'opt-b',
        label:
          'Name the broader exhaustion ("not even about the cup"), clear it smoothly, and give her a quick break.',
        quality: 'best',
        explanation:
          'Empties the sensory bucket fast without sacrificing self-worth.',
      },
      {
        id: 'opt-c',
        label: 'Spend 20 minutes apologizing for the cup while feeling like a failure.',
        quality: 'trap',
        explanation:
          'Over-internalizes a minor household friction point.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'par-03-loud-kids-blame',
    title: 'Blaming You When the 3 Pre-Teens Are Loud & Dysregulated',
    pack: 'parenting_overwhelm',
    sosTag: 'kids_chaos',
    category: 'kid_overload',
    likelyState: 'ADHD Acoustic Overload + Mixed Irritability',
    frameworks: ['Executive Relief', 'DBT FAST'],
    triggerContext:
      'All three kids (9–13) are roughhousing or arguing loudly in the living room while you are nearby.',
    literalQuote:
      '“Why are you letting them scream like animals?! You just tune everything out while my head is splitting open!”',
    nervousSystemReality:
      'Acoustic pain triggers her fight-or-flight instantly; because autistic sensory filtering can look calm from the outside, she thinks you’re ignoring the noise.',
    literalTrapWarning:
      'Literal Trap: Defending "They were just talking loudly, not screaming" while the kids keep yelling.',
    factualRealityCheck:
      'Step in calmly with clear pre-teen redirection first to restore quiet, then hold a boundary if blame keeps flying afterward.',
    script: {
      en: '“You’re right, the volume spiked fast. Kids—pause the roughhousing and bring voices down now. Take a quiet breather in the bedroom; I’ve got the living room settled.”',
      ptBr: '“Tem razão, o barulho subiu muito rápido. Crianças—pausa na bagunça e abaixem o tom agora. Pode ir respirar um pouco no quarto que eu já acalmo a sala.”',
    },
    boundaryFallback: {
      en: '“Kids are quiet now. I’m going to take 15 minutes with my ear filters so my own head settles too.”',
      ptBr: '“As crianças já acalmaram. Vou tirar 15 minutos com meus protetores de ouvido para minha cabeça também descansar.”',
    },
    detoxChecklist: [
      'Lower the kids’ room volume first—debating volume levels while noise continues never works.',
      'My own ears need quiet protection too after managing loud pre-teens.',
      'Pre-teen noise spikes happen in every 3-kid home—not because I failed.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“They aren’t screaming, you’re just oversensitive today!”',
        quality: 'trap',
        explanation:
          'Invalidating acoustic overload spikes fury.',
      },
      {
        id: 'opt-b',
        label:
          'Redirect the 3 kids calmly first to drop the room volume immediately, then offer her quiet breathing room.',
        quality: 'best',
        explanation:
          'Protects both her ADHD ears and your autistic sensory system.',
      },
      {
        id: 'opt-c',
        label: 'Yell at the kids harshly to prove to her you’re in control.',
        quality: 'trap',
        explanation:
          'Adds more yelling to an already overstimulated home.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'sc-04-preteen-screens',
    title: '“You NEVER Help With the Kids Unless I Scream!”',
    pack: 'parenting_overwhelm',
    sosTag: 'kids_chaos',
    category: 'kid_overload',
    likelyState: 'ADHD Sensory Max-Out + Pre-Teen Screen Clash',
    frameworks: ['DBT GIVE', 'Executive Relief'],
    triggerContext:
      'Three kids (ages 9, 11, 13) are arguing over video games/phones before dinner. Her tolerance is maxed out.',
    literalQuote:
      '“I’m losing my mind with these kids and you NEVER step in until I start screaming at everybody!”',
    nervousSystemReality:
      '"NEVER" is an alarm bell for acute sensory and executive overload—not a historical court transcript of your parenting.',
    literalTrapWarning:
      'JADE Trap: Debating "That’s literally untrue, I drove them yesterday!" while the 3 pre-teens are still fighting.',
    factualRealityCheck:
      'You help regularly, even if autistic focus misses implicit cues sometimes. Stepping directly into kid screen cutoff drops the temperature fast.',
    script: {
      en: '“You’re carrying way too much noise right now—I’ve got the kids and dinner. Take 20 minutes off-duty; I’ll call the screen cutoff and handle them.”',
      ptBr: '“Tem barulho demais nas suas costas agora—eu assumo as crianças e o jantar. Tira 20 minutos para descansar; eu cuido das telas e resolvo com eles.”',
    },
    boundaryFallback: {
      en: '“I’ve stepped in with the kids now. I won’t keep debating past chores while handling dinner—let’s talk calmly after everyone eats.”',
      ptBr: '“Já assumi com as crianças agora. Não vou debater tarefas passadas enquanto faço o jantar—conversamos com calma depois.”',
    },
    detoxChecklist: [
      '“NEVER” means acute overload right now—not an accurate record of my parenting.',
      'Stepping straight into 9–13yo screen cutoff calms the house faster than defending yesterday.',
      'Adding proactive evening transition reminders prevents future scream-triggers.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“That’s literally untrue—I drove everyone to practice yesterday and did the dishes.”',
        quality: 'trap',
        explanation:
          'Debating "NEVER" while three pre-teens are still loud prolongs the storm.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the noise overload, take immediate ownership of the 9–13yo screen transition, and give her a clear off-duty window.',
        quality: 'best',
        explanation:
          'Solves the acute bottleneck immediately without absorbing "NEVER" literally.',
      },
      {
        id: 'opt-c',
        label: 'Ask her: “Okay, tell me step-by-step what you want me to say to each kid right now.”',
        quality: 'partial',
        explanation:
          'Handing her executive delegation when overloaded adds friction.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'sc-05-literal-questions',
    title: '“Stop Interrogating Me With 20 Literal Questions!”',
    pack: 'parenting_overwhelm',
    sosTag: 'kids_chaos',
    category: 'kid_overload',
    likelyState: 'ADHD Executive Paralysis + Autistic Detail-Seeking',
    frameworks: ['Autistic Bridge', 'Executive Relief'],
    triggerContext:
      'She mentions feeling stressed about tomorrow’s school/activity schedule. You ask 4 clarifying questions to build a precise mental map.',
    literalQuote:
      '“Why are you interrogating me?! Just figure it out instead of putting twenty more questions on my plate!”',
    nervousSystemReality:
      'Her ADHD working memory is full. Rapid-fire questions force exhausting task-switching, which feels like a demand or quiz.',
    literalTrapWarning:
      'Literal Trap: Insisting "I can’t help if you won’t give me the exact parameters and times!"',
    factualRealityCheck:
      'Your questions come from wanting to get details right. Switching from open questions to looking it up yourself + proposing 1 yes/no plan honors both brains.',
    script: {
      en: '“My bad—I didn’t mean to overload you with questions. I’ll check the school portal myself and handle morning drop-off at 7:45. Does that work?”',
      ptBr: '“Desculpa—não quis te sobrecarregar com perguntas. Eu mesmo olho o portal da escola e assumo a saída às 7h45. Tudo bem assim?”',
    },
    boundaryFallback: {
      en: '“Pausing questions now—I’ll check the calendar myself and send you one simple plan in 10 minutes.”',
      ptBr: '“Parei com as perguntas agora—eu mesmo vejo o calendário e te passo um plano simples em 10 minutos.”',
    },
    detoxChecklist: [
      'My clarifying questions came from care—not interrogation.',
      'Offering 1 yes/no proposal ("I’ll handle 7:45, okay?") spares ADHD working memory.',
      'Checking the school portal myself turns autistic precision into pure relief.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“I can’t help if you won’t give me the exact parameters and times.”',
        quality: 'trap',
        explanation:
          'Rigid insistence on full data mid-overwhelm spikes conflict.',
      },
      {
        id: 'opt-b',
        label:
          'Pause the questions, look up what you can independently, and offer one simple yes/no proposal.',
        quality: 'best',
        explanation:
          'Converts autistic precision into executive load relief.',
      },
      {
        id: 'opt-c',
        label: 'Guess silently without telling her the plan, leading to double-booking later.',
        quality: 'partial',
        explanation:
          'Silent guessing creates avoidable anxiety later.',
      },
    ],
    xpReward: 25,
  },
];
