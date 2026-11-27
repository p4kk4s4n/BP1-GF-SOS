import { ScenarioDrill } from '../../types/domain';

export const FINANCIAL_AND_WORK_SCENARIOS: ScenarioDrill[] = [
  {
    id: 'fin-01-uber-nights',
    title: '“Why Don’t You Drive Uber / 99 at Night?”',
    pack: 'financial_work',
    sosTag: 'money_job',
    category: 'financial_outings',
    likelyState: 'Mixed-Irritable + Late Luteal / Scarcity Spike',
    frameworks: ['LEAP', 'DBT FAST', 'Green-Zone Finance Boundary'],
    triggerContext:
      'Evening after a long workday. A surprise bill arrived and household cash is at $0 because income already goes to essentials and extended-family commitments.',
    literalQuote:
      '“Why don’t you drive Uber or 99 at night and on weekends?! Any real man would find a way to make extra money instead of leaving us stuck!”',
    nervousSystemReality:
      'She is experiencing acute financial claustrophobia and ADHD dopamine frustration. Pushing you to work nights is an impulsive panic-escape fantasy—not a realistic safety assessment of your body or 3-kid parenting.',
    literalTrapWarning:
      'JADE Trap: Pulling out the budget spreadsheet or mentioning money sent to her family mid-fight triggers intense shame and loyalty rage, guaranteeing escalation. Fawning Trap: Promising to drive exhausted risks driving accidents and severe autistic burnout.',
    factualRealityCheck:
      'Full-time work + parenting 3 pre-teens + managing an autistic nervous system requires sleep. Holding a calm personal energy boundary requires zero agreement from her to enforce.',
    script: {
      en: '“I also hate seeing the budget squeezed like this—it’s exhausting. But if I try to drive Uber at night without sleeping, I’ll crash completely and won’t be able to work or help with the kids. I’d rather protect my energy to stay steady here at home—and this weekend let’s get out for a zero-cost breather.”',
      ptBr: '“{VOC_START}eu também odeio ver o orçamento apertado desse jeito, dá uma angústia horrível mesmo. Só que se eu inventar de rodar Uber à noite sem dormir, eu pifo de vez e não dou conta nem do trabalho nem de cuidar das crianças com você. Prefiro guardar minha energia pra estar inteiro aqui em casa—e no fim de semana a gente dá um jeito de sair pra espairecer sem gastar nada.”',
      toneCue:
        'Speak 15% slower than hers • Warm, low chest tone • Uncross arms • Stop talking immediately after the last word.',
      literalBridgeNote:
        '“Dá uma angústia horrível” & “pifo de vez” sound like genuine Brazilian warmth and human limits—never cold budget lecturing.',
    },
    boundaryFallback: {
      en: '“I hear how stressed you are about money, and I care about you. I’m starting to overload and won’t argue about extra shifts tonight—taking 20 quiet minutes to clear my head, right back at [TIME], okay?”',
      ptBr: '“{VOC_START}eu entendo o quanto você tá estressada com dinheiro, e eu me importo com você. Minha cabeça começou a embaralhar e não quero discutir trabalho extra hoje—vou ficar 20 minutinhos quieto ali no quarto só pra baixar a poeira da mente e já volto às [HORA], tá?”',
    },
    detoxChecklist: [
      'Her brain was venting financial claustrophobia and dopamine crash—not giving a fair review of my work ethic.',
      'Refusing to drive exhausted at midnight protects my health, my safety, and our 3 kids.',
      'I do not need to mention her extended family or solve the household budget tonight.',
    ],
    options: [
      {
        id: 'opt-a',
        label:
          '“Look at the bank app! We’d have plenty for weekends if we weren’t sending so much money to your family!”',
        quality: 'trap',
        explanation:
          'Trap A (JADE / Family Trigger): Bringing up her extended family during Bipolar/ADHD dysregulation sparks intense shame and loyalty rage.',
      },
      {
        id: 'opt-b',
        label:
          'Validate how exhausting the tight budget feels, hold a unilateral sleep/health boundary without mentioning her family, and defer budget talks to a rested Green Zone.',
        quality: 'best',
        explanation:
          'LEAP + DBT FAST: Protects your sleep and self-respect without needing her agreement or lighting a family-loyalty fire.',
      },
      {
        id: 'opt-c',
        label:
          'Agree quietly to sign up for night Uber shifts starting tomorrow so she stops yelling.',
        quality: 'trap',
        explanation:
          'Trap B (Burnout Compliance): Sacrificing sleep guarantees autistic burnout, unsafe driving, and worse household collapse within weeks.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'fin-02-fulano-two-jobs',
    title: '“Fulano Works Two Jobs AND Does Bico on Saturdays!”',
    pack: 'financial_work',
    sosTag: 'money_job',
    category: 'financial_outings',
    likelyState: 'ADHD Dopamine Crash + Elevated Comparison',
    frameworks: ['LEAP', 'DBT FAST', 'Autistic Energy'],
    triggerContext:
      'Sunday afternoon. You are taking 20 minutes in a quiet room to recover sensory bandwidth after a busy week and loud kid morning.',
    literalQuote:
      '“You have ONE job and already act exhausted! Fulano works two jobs AND does bico on Saturdays! You’re just lazy!”',
    nervousSystemReality:
      'In high-intensity hustle culture, quiet sensory recovery looks invisible—so her dysregulated mind mislabels autistic nervous-system maintenance as laziness.',
    literalTrapWarning:
      'JADE Trap: Listing every hour you worked or lecturing about autistic sensory processing mid-storm feels like making excuses. Internalizing "lazy" fuels depressive autistic rumination.',
    factualRealityCheck:
      'Neurodivergent brains expend massive unseen energy masking, working full-time, and parenting 3 pre-teens. Protecting recovery prevents total collapse—it is responsible stewardship, not laziness.',
    script: {
      en: '“I hear how badly you wish we had more financial breathing room. I work hard for our family, and taking a brief quiet reset keeps me steady enough to show up for you and the kids all week.”',
      ptBr: '“Eu entendo o quanto você queria mais folga financeira. Eu trabalho duro pela nossa família, e tirar uma pausa curta em silêncio me mantém firme para estar presente por você e pelas crianças a semana inteira.”',
    },
    boundaryFallback: {
      en: '“I love you and I’m not going to debate whether I’m lazy while voices are high. I’m finishing my 15-minute reset so I can help with dinner calmly.”',
      ptBr: '“Eu te amo e não vou debater se sou preguiçoso com a voz alterada. Vou terminar meus 15 minutos de pausa para ajudar no jantar com calma.”',
    },
    detoxChecklist: [
      'Autistic sensory recovery is maintenance for the family engine—not laziness.',
      'Comparing my nervous system to Fulano’s ignores our invisible workload and neurotype.',
      'I can take recovery breaks without apologizing for having human limits.',
    ],
    options: [
      {
        id: 'opt-a',
        label:
          '“Fulano doesn’t have autism or three kids plus extended-family bills—let me show you my weekly hour log!”',
        quality: 'trap',
        explanation:
          'JADE counter-attack: arguing about Fulano and household remittances escalates defensiveness.',
      },
      {
        id: 'opt-b',
        label:
          'Acknowledge her wish for financial relief, state calmly that your reset keeps you steady for the kids, and decline the "lazy" debate.',
        quality: 'best',
        explanation:
          'Holds dignity cleanly without attacking Fulano or sacrificing your recovery.',
      },
      {
        id: 'opt-c',
        label:
          'Abandon your quiet break immediately, feeling ashamed, and push through severe sensory pain.',
        quality: 'trap',
        explanation:
          'Self-abandonment leads straight to shutdown or snapping later in the evening.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'fin-03-decent-life',
    title: '“You Don’t Make Enough for a Decent Life!”',
    pack: 'financial_work',
    sosTag: 'money_job',
    category: 'financial_outings',
    likelyState: 'Late Luteal + Financial Anxiety Flare',
    frameworks: ['LEAP', 'DBT GIVE', 'DBT FAST'],
    triggerContext:
      'Kids need school/sports gear or clothes and the checking balance is tight right after monthly transfers.',
    literalQuote:
      '“You don’t even make enough money to give me and these 3 kids a decent life! Everything is a struggle in this house!”',
    nervousSystemReality:
      'Parental helplessness plus hormonal drop turns routine bill stress into an apocalyptic sweeping verdict.',
    literalTrapWarning:
      'JADE Trap: Pulling out W-2s or reciting how much money leaves the household each month for her family turns a temporary storm into a multi-day marital crisis.',
    factualRealityCheck:
      'Your 3 kids are fed, housed, loved, and cared for—and supporting extended family is a shared reality that squeezes margin, not proof that you fail as a provider.',
    script: {
      en: '“It feels awful when everything feels tight and you just want good things for our kids. We’re carrying a lot of responsibilities right now. Let’s pause the heavy money stress tonight and sort out what the kids actually need most tomorrow.”',
      ptBr: '“É horrível sentir tudo tão apertado quando você só quer o melhor para os nossos filhos. A gente carrega muitas responsabilidades agora. Vamos pausar esse peso hoje à noite e ver com calma o que as crianças mais precisam amanhã.”',
    },
    boundaryFallback: {
      en: '“I care deeply about our kids and you. I can’t keep absorbing personal attacks about my worth while we’re both tense—let’s take 20 minutes and revisit the kids’ list when it’s calm.”',
      ptBr: '“Eu me importo muito com você e com nossos filhos. Não posso continuar ouvindo ataques sobre o meu valor no calor da hora—vamos dar 20 minutos e ver a lista das crianças quando estiver calmo.”',
    },
    detoxChecklist: [
      'A tight bank account from shared commitments is not a moral failure on my part.',
      'Our 3 kids have a roof, food, stability, and a present father.',
      'I resisted pulling out bank statements mid-scream and protected the Green Zone.',
    ],
    options: [
      {
        id: 'opt-a',
        label:
          'Grab your phone and read aloud every transfer sent abroad this year to prove why money is gone.',
        quality: 'trap',
        explanation:
          'Shaming her with family transfer totals during dysregulation triggers explosive loyalty panic.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the ache of wanting more for the kids, keep family finances out of the storm, and defer practical prioritizing to tomorrow.',
        quality: 'best',
        explanation:
          'Protects both her attachment security and your self-worth.',
      },
      {
        id: 'opt-c',
        label: 'Withdraw silently for the rest of the night believing you are an inadequate provider.',
        quality: 'trap',
        explanation:
          'Literal internalization feeds prolonged autistic rumination.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'fin-04-renda-extra-room',
    title: '“Figure Out Renda Extra Instead of Sitting in That Room!”',
    pack: 'financial_work',
    sosTag: 'money_job',
    category: 'financial_outings',
    likelyState: 'Elevated/Mixed Irritability + RSD',
    frameworks: ['DBT FAST', 'Autistic Bridge'],
    triggerContext:
      'After work you are decompressing quietly at your desk or in a dim room before dinner.',
    literalQuote:
      '“If you actually cared about my happiness, you’d be figuring out renda extra instead of hiding in that room on your computer!”',
    nervousSystemReality:
      'She equates closed-door quiet time with selfish avoidance rather than neurological recovery—and wraps loneliness inside a demand for extra income.',
    literalTrapWarning:
      'Literal Trap: Debating "I’m not hiding, I’m regulating" for 20 minutes in the hallway fuels the fight. Over-working to prove love destroys your health.',
    factualRealityCheck:
      'Your closed-door recovery is what prevents autistic meltdowns around the 3 kids. Caring for her does not require working 70 hours a week.',
    script: {
      en: '“I do care about your happiness, and I wasn’t ignoring you—I was taking 15 quiet minutes so I don’t burn out after work. I’m coming out now to help with dinner; let’s talk calmly later tonight.”',
      ptBr: '“Eu me importo com a sua felicidade, e não estava te ignorando—estava tirando 15 minutos de silêncio para não entrar em exaustão depois do trabalho. Estou saindo agora para ajudar no jantar; conversamos com calma mais tarde.”',
    },
    boundaryFallback: {
      en: '“I hear you’re stressed. I’m going to take 15 quiet minutes to clear my head, and I’ll be in the kitchen at [TIME] to handle the kids.”',
      ptBr: '“{VOC_START}eu sei que você tá estressada. Vou tirar 15 minutinhos de silêncio pra esfriar a cabeça e entro na cozinha às [HORA] pra assumir as crianças, tá?”',
    },
    detoxChecklist: [
      'Taking 15–20 minutes after work prevents burnout and keeps me patient with 3 pre-teens.',
      'My quiet room time is nervous-system care—not proof that I don’t care.',
      'I don’t have to sacrifice my off-hours to prove my love.',
    ],
    options: [
      {
        id: 'opt-a',
        label:
          '“I’ve been on Zoom calls all day, you have no idea how fried my brain is—leave me alone!”',
        quality: 'trap',
        explanation:
          'Defensive snapping escalates her RSD and turns transition friction into an all-evening fight.',
      },
      {
        id: 'opt-b',
        label:
          'Give a 1-sentence bridge ("15 minutes so I don’t burn out after work") + predictable transition to dinner/kids.',
        quality: 'best',
        explanation:
          'Affirms care, protects your boundary cleanly, and gives a clear clock cue.',
      },
      {
        id: 'opt-c',
        label: 'Force yourself to skip all decompression forever and mask nonstop.',
        quality: 'trap',
        explanation:
          'Chronic masking collapses into severe autistic burnout.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'fin-05-no-budget-reflex',
    title: '“Everything With You Is ‘We Have No Budget’!”',
    pack: 'financial_work',
    sosTag: 'money_job',
    category: 'financial_outings',
    likelyState: 'ADHD Executive Drop + Pre-Menstrual Sensitivity',
    frameworks: ['LEAP', 'ADHD Novelty'],
    triggerContext:
      'She suggests an unplanned takeout meal or shopping trip to lift her mood. Your literal brain immediately answers "We don’t have budget for that."',
    literalQuote:
      '“Stop! Every single thing I mention, all I ever hear from you is ‘we have no budget, we can’t afford it’! I can’t even dream in my own house!”',
    nervousSystemReality:
      'Hearing an instant flat "No budget" hits ADHD rejection sensitivity like a cold slammed door when she was reaching for relief or daydreaming.',
    literalTrapWarning:
      'Autistic Literal Trap: Answering a wishful dopamine bid with blunt financial math feels punitive, even when the math is 100% true.',
    factualRealityCheck:
      'You don’t have to spend money to avoid sounding harsh. Validate the wish first ("That sounds delicious/fun—I wish we had extra margin this week too"), then pivot gently to a $0 alternative.',
    script: {
      en: '“That actually sounds really nice—I wish we had extra margin for it this week too. Tonight our cash is spoken for, so let me make homemade snacks/cafezinho and we can plan a free change of scenery tomorrow.”',
      ptBr: '“Isso seria muito gostoso mesmo—eu também queria ter uma folga para fazer isso esta semana. Hoje o dinheiro já está comprometido, então deixa eu preparar um lanche e um cafezinho em casa, e amanhã a gente sai para respirar sem gastar.”',
    },
    boundaryFallback: {
      en: '“I’m not trying to crush your day—I’m just holding the spending limit we agreed on when calm. Let’s pause this for 20 minutes so it doesn’t turn into a fight.”',
      ptBr: '“Não quero cortar seu astral—só estou mantendo o limite de gastos que combinamos com calma. Vamos dar 20 minutos para isso não virar briga.”',
    },
    detoxChecklist: [
      'Validating a wish ("I wish we could too") costs $0 and softens ADHD rejection pain.',
      'Holding a spending limit is responsible protection—not being cruel.',
      'Offering a zero-cost novelty pivot keeps the door open without breaking the budget.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“We literally have $42 until Friday, so no, obviously we can’t go.”',
        quality: 'trap',
        explanation:
          'Factually accurate, but blunt literal phrasing triggers instant RSD shame and resentment.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the wish warmly first ("I wish we had margin for it too"), hold the limit calmly, and offer a $0 comfort or outing pivot.',
        quality: 'best',
        explanation:
          'Separates emotional warmth from financial reality—zero spending, zero coldness.',
      },
      {
        id: 'opt-c',
        label: 'Put the dinner on a credit card to avoid conflict.',
        quality: 'trap',
        explanation:
          'Creates debt anxiety for you and rewards impulsive spending during dysregulation.',
      },
    ],
    xpReward: 25,
  },
  {
    id: 'fin-06-other-husbands-hustle',
    title: '“Other Husbands Hustle—You Do the Bare Minimum!”',
    pack: 'financial_work',
    sosTag: 'money_job',
    category: 'financial_outings',
    likelyState: 'Elevated / Prodromal Bipolar Velocity',
    frameworks: ['DBT FAST', 'LEAP'],
    triggerContext:
      'She is speaking rapidly, pacing, and listing ambitious side-hustle ideas while criticizing your steady 9-to-5 routine.',
    literalQuote:
      '“Other husbands hustle and build empires! You’re way too comfortable doing the bare minimum while life passes us by!”',
    nervousSystemReality:
      'Bipolar elevated energy creates an artificial sense of limitless urgency—making steady, sustainable pace look like stagnation to her activated brain.',
    literalTrapWarning:
      'Literal Trap: Debating your career performance against manic hustle fantasies or absorbing "bare minimum" literally.',
    factualRealityCheck:
      'Steady, predictable employment is the financial backbone keeping 3 kids and extended family afloat. Sustainable consistency beats reckless hustle.',
    script: {
      en: '“I see you have huge energy and big hopes for our family right now. My steady job and keeping our home grounded are how I protect us. Let’s sleep on big work ideas and talk when we’re rested.”',
      ptBr: '“Eu vejo que você está com muita energia e planos grandes para a nossa família agora. Meu trabalho estável e manter a casa firme são o jeito que eu protejo a gente. Vamos dormir sobre ideias grandes e conversar descansados.”',
    },
    boundaryFallback: {
      en: '“I respect your drive, and I’m not going to debate my work ethic right now. I’m stepping back for 20 minutes so things stay respectful.”',
      ptBr: '“Eu respeito sua garra, e não vou debater meu esforço no trabalho agora. Vou dar 20 minutos para manter o respeito entre nós.”',
    },
    detoxChecklist: [
      'Her sudden "hustle urgency" reflects Bipolar elevated velocity—not reality.',
      'My steady job and daily parenting keep 3 kids secure.',
      'Protecting my sleep and pace is strength, not complacency.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“At least I don’t start ten unrealistic projects and drop them in three days!”',
        quality: 'trap',
        explanation:
          'Counter-attacking her ADHD/Bipolar pattern detonates shame and hostility.',
      },
      {
        id: 'opt-b',
        label:
          'Acknowledge her drive for the family, hold a calm boundary around your sustainable pace, and defer big plans until rested.',
        quality: 'best',
        explanation:
          'De-escalates manic urgency without humiliating her or burning yourself out.',
      },
      {
        id: 'opt-c',
        label: 'Stay up until 1 AM researching risky side hustles with her to prove you care.',
        quality: 'trap',
        explanation:
          'Feeds late-night Bipolar activation and ruins sleep for both of you.',
      },
    ],
    xpReward: 30,
  },
  {
    id: 'fin-07-prodromal-purchase',
    title: 'Impulsive Elevated Purchase / Sudden Business Demand',
    pack: 'financial_work',
    sosTag: 'money_job',
    category: 'prodromal_safety',
    likelyState: 'Elevated / Prodromal Bipolar State',
    frameworks: ['LEAP', 'DBT FAST', 'Safety Protocol'],
    triggerContext:
      'After poor sleep, she insists on buying expensive equipment or launching an immediate business using emergency/bill money.',
    literalQuote:
      '“Stop blocking me! If I buy this today we’ll make it all back this month—you never believe in me!”',
    nervousSystemReality:
      'Prodromal Bipolar euphoria + ADHD impulsivity distorts risk perception, while any "No" feels like personal rejection.',
    literalTrapWarning:
      'Literal Trap: Running a 30-minute ROI lecture (JADE) feeds argumentative energy. Caving in risks losing rent/bill funds.',
    factualRealityCheck:
      'Saying "We wait 72 hours on any spending over $X" is a pre-agreed safety guardrail—not lack of faith in her.',
    script: {
      en: '“I do believe in how creative and capable you are. Our rule for protecting our 3 kids is waiting 72 hours before any big spend—let’s write the idea down so nothing is lost, and revisit it when we’ve both slept.”',
      ptBr: '“Eu acredito sim na sua capacidade e criatividade. Nossa regra para proteger os nossos 3 filhos é esperar 72 horas antes de qualquer gasto grande—vamos anotar a ideia para não perder nada e olhamos juntos depois de descansar.”',
    },
    boundaryFallback: {
      en: '“I’m not blocking your dreams, and I will not move bill money today. I’m pausing this conversation for 20 minutes—check Radar/sleep with me later.”',
      ptBr: '“Não estou barrando seus sonhos, e não vou mexer no dinheiro das contas hoje. Vou pausar essa conversa por 20 minutos.”',
    },
    detoxChecklist: [
      'Holding a 72-hour spending pause protects all 5 people in our home.',
      'Writing down her idea validates her creativity without risking bill money.',
      'Check her sleep logs in Radar—impulsive spending demands can be an early Bipolar warning.',
    ],
    options: [
      {
        id: 'opt-a',
        label: 'Debate every business flaw line by line until she cries or screams.',
        quality: 'trap',
        explanation:
          'Attacking the logic of a manic/prodromal idea sparks intense defensiveness.',
      },
      {
        id: 'opt-b',
        label:
          'Validate her creativity, capture the idea on paper, and hold a calm unilateral 72-hour spending guardrail without debating ROI.',
        quality: 'best',
        explanation:
          'Protects family survival funds while honoring LEAP warmth.',
      },
      {
        id: 'opt-c',
        label: 'Hand over the bill card so she stops accusing you of not believing in her.',
        quality: 'trap',
        explanation:
          'Severe financial harm during a prodromal window.',
      },
    ],
    xpReward: 35,
  },
  {
    id: 'sc-06-remittance-squeeze',
    title: 'Extended-Family Financial Squeeze & Guilt Meltdown',
    pack: 'financial_work',
    sosTag: 'money_job',
    category: 'financial_outings',
    likelyState: 'Mixed-Irritable + Scarcity / Loyalty Stress',
    frameworks: ['DBT FAST', 'LEAP', 'Green-Zone Finance Boundary'],
    triggerContext:
      'Right after sending monthly support to her extended family in Brazil, an unexpected US bill hits and she vents frustration.',
    literalQuote:
      '“Other men actually make enough to live! I’m tired of counting every single dollar while my family still needs help!”',
    nervousSystemReality:
      'Guilt over her extended family’s needs collides with local US scarcity stress. It hurts to hear when you carry the pressure quietly, yet attacking her family mid-storm triggers explosive shame.',
    literalTrapWarning:
      'JADE Trap: Saying "Maybe we’d have money if we didn’t send so much to Brazil!" creates a deep, multi-day wound. Budget alignment belongs strictly in a calm Green Zone.',
    factualRealityCheck:
      'You are carrying heavy obligations responsibly. You can validate the squeeze and hold your personal boundary without ever throwing her family in her face.',
    script: {
      en: '“The tight budget wears on me too, and I hate feeling squeezed. I’m doing everything I can safely do for our home and family. Let’s pause money talk tonight and get out for a free sunset walk tomorrow.”',
      ptBr: '“Esse aperto financeiro também pesa em mim, e eu odeio sentir que falta fôlego. Estou fazendo tudo o que posso com saúde pela nossa casa e família. Vamos pausar esse assunto hoje e fazer uma caminhada gratuita amanhã.”',
    },
    boundaryFallback: {
      en: '“I care about you and your family. I can’t keep talking about money while voices are raised—I’m taking 20 minutes to cool down and check back at [TIME].”',
      ptBr: '“Eu me importo com você e com a sua família. Não consigo continuar falando de dinheiro com a voz alterada—vou tirar 20 minutos para esfriar a cabeça e volto às [HORA].”',
    },
    detoxChecklist: [
      'I never brought up her extended family during an active outburst—Green Zone protected.',
      'Feeling squeezed does not mean I am failing as a husband or father.',
      'Priority discussions only happen when both nervous systems are rested and calm.',
    ],
    options: [
      {
        id: 'opt-a',
        label: '“Maybe we’d have money if we weren’t sending so much to your family every month!”',
        quality: 'trap',
        explanation:
          'Counter-attacking her family triggers deep loyalty panic and escalates for days.',
      },
      {
        id: 'opt-b',
        label:
          'Validate the shared frustration of tight money, hold a calm self-respecting boundary (FAST), and defer budget talks to a Green Zone.',
        quality: 'best',
        explanation:
          'Honors your dignity without shaming her or attacking her extended family.',
      },
      {
        id: 'opt-c',
        label: 'Internalize it literally for hours, believing you are an inadequate husband.',
        quality: 'trap',
        explanation:
          'Literal internalization fuels autistic rumination and burnout.',
      },
    ],
    xpReward: 30,
  },
];
