import { GreenZoneBlueprint } from './greenZoneTypes';

export const GREEN_ZONE_BLUEPRINTS: GreenZoneBlueprint[] = [
  {
    id: 'gz-01-offhours-sleep',
    title: 'Protecting Off-Hours & Sleep (No Night Uber / 2nd Job)',
    titlePtBr: 'Proteger Descanso e Noites (Por Que Não Dá Pra Fazer Uber / 2º Emprego)',
    categoryTag: 'Energy & Work Boundary',
    whyThisWorks:
      'Anchors your boundary in road safety, staying healthy for the 3 kids, and funding weekend presence—never blaming her extended family.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}I love our family and I know how heavy tight weeks feel on both of us.',
        ptBr: '{VOC_START}eu amo muito a nossa família e sei o quanto semana apertada pesa nos dois.',
      },
      observation: {
        en: 'Between full-time work and keeping up with three active pre-teens, my body hits a hard wall if I skip sleep.',
        ptBr: 'Entre o trabalho o dia inteiro e a rotina com três crianças grandes, meu corpo pifa de vez se eu cortar o sono.',
      },
      proposal: {
        en: 'I need to keep my nights and weekends protected from second jobs or night driving so I stay safe on the road and actually have energy for you and the kids.',
        ptBr: 'Preciso guardar minhas noites e fins de semana sem segundo emprego ou Uber de madrugada pra dirigir seguro e ter energia de verdade pra você e pras crianças.',
      },
      checkIn: {
        en: 'Can we plan a free outing together this Saturday so you still get a real breather?',
        ptBr: 'Topa a gente combinar um passeio gratuito juntos neste sábado pra você respirar um pouco?',
      },
    },
    toneCue:
      'Calm, unhurried chest voice • Sit beside her without looking defensive • Stop talking right after the question.',
    literalBridgeNote:
      '“Meu corpo pifa de vez” is warm, relatable everyday Brazilian Portuguese—it communicates neurological collapse without sounding clinical.',
    glanceBullets: [
      'Team love + tight weeks weigh on both',
      'Full-time + 3 kids needs sleep (no night Uber)',
      'Keep energy for weekend free outing',
    ],
    glanceBulletsPtBr: [
      'Time unido + aperto pesa nos dois',
      'Trabalho + 3 filhos pede sono (sem Uber à noite)',
      'Guardar energia pro passeio grátis no sábado',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“So you’re saying my expectations are ruining your health?!”',
          ptBr: '“Então quer dizer que eu tô acabando com a sua saúde cobrando demais?!”',
        },
        response: {
          en: '“Not at all—wanting breathing room is completely human. Protecting sleep just lets me keep showing up strong for you and the kids.”',
          ptBr: '“De jeito nenhum—querer mais folga é super normal. Guardar o sono é só o jeito de eu continuar inteiro pra você e pras crianças, tá?”',
        },
        coachingTip: 'Reassure quickly without retracting your boundary.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“Well last month you spent an hour tinkering in the garage when the sink was full!”',
          ptBr: '“Mas mês passado você ficou uma hora mexendo nas suas coisas com a pia cheia!”',
        },
        response: {
          en: '“That matters too and I want to get household balance right—let’s lock in our sleep & weekend plan first so I don’t lose my train of thought.”',
          ptBr: '“Isso também importa e quero acertar a mão em casa—vamos só fechar esse combinado do descanso primeiro pra eu não me perder, tá?”',
        },
        coachingTip: 'Broken-record gently back to the single topic.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Forget it, every man I know works harder than you!”',
          ptBr: '“Deixa pra lá, todo marido que eu conheço rala mais que você!”',
        },
        response: {
          en: '“No rush to decide anything heavy right now—let’s leave it here for today and enjoy a calm evening.”',
          ptBr: '“Sem pressa nenhuma de fechar isso agora—vamos deixar esse assunto quieto hoje e curtir nossa noite em paz, tá?”',
        },
        coachingTip: 'Exit gracefully when the Green Zone closes; open SOS if volume rises.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Okay, I get that driving exhausted is dangerous—just help me get out Saturday.”',
          ptBr: '“Tá bom, eu sei que dirigir virado é perigoso—só me ajuda a sair de casa no sábado.”',
        },
        response: {
          en: '“Deal—I’ll prep snacks and handle the kids Saturday afternoon. Thank you for hearing me.”',
          ptBr: '“Fechado—sábado à tarde eu preparo os lanches e cuido das crianças. Obrigado por me entender.”',
        },
        coachingTip: 'Stop talking once she agrees! Do not add 3 extra topics.',
      },
    ],
  },
  {
    id: 'gz-02-fixed-bucket',
    title: 'Calm Financial Guardrails (“The Fixed Bucket Conversation”)',
    titlePtBr: 'Combinado Calmo de Dinheiro (“Balde das Contas Fixas”)',
    categoryTag: 'Money & Shared Priorities',
    whyThisWorks:
      'Frames money through neutral "Fixed Commitments vs. Flexible Bucket" math—protecting her extended family from blame.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}we’re on the same team trying to stretch every dollar for everyone we care about.',
        ptBr: '{VOC_START}a gente tá no mesmo barco tentando fazer cada centavo render pra todo mundo que amamos.',
      },
      observation: {
        en: 'Once our fixed monthly commitments are covered, the flexible spending bucket sits right near zero.',
        ptBr: 'Depois que fechamos os compromissos fixos do mês, a parte livre pra extras fica praticamente zerada.',
      },
      proposal: {
        en: 'Let’s keep a strict $0-extra rule on weekdays and pick two $0 family adventures for the month so nobody feels trapped.',
        ptBr: 'Vamos manter gastos extras zerados na semana e escolher dois passeios gratuitos bem legais pro mês pra ninguém se sentir preso.',
      },
      checkIn: {
        en: 'Does keeping extras at zero during the week feel fair if I organize those two outings?',
        ptBr: 'Faz sentido segurar os extras na semana se eu já deixar esses dois passeios organizados?',
      },
    },
    toneCue: 'Matter-of-fact warmth • Zero sighing • No bank app opened unless she asks.',
    literalBridgeNote:
      '“Compromissos fixos” avoids naming relatives while stating the math honestly.',
    glanceBullets: [
      'Same team stretching dollars',
      'Fixed bucket covered -> flexible near zero',
      'Zero weekday extras + 2 planned free outings',
    ],
    glanceBulletsPtBr: [
      'Mesmo barco fazendo render',
      'Contas fixas fechadas -> extra zerado',
      'Semana sem extras + 2 passeios grátis',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“I know you’re secretly blaming my family in Brazil!”',
          ptBr: '“Eu sei que no fundo você tá culpando a minha família no Brasil!”',
        },
        response: {
          en: '“I’m really not—we made those choices together. I just want us aligned on the leftover bucket so neither of us gets stressed.”',
          ptBr: '“Não tô culpando ninguém, juro—a gente decidiu junto. Só quero alinhar o que sobra pra nenhum dos dois passar aperto.”',
        },
        coachingTip: 'State clearly that it’s a shared choice, never a family attack.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“Speaking of money, the kids also need new sneakers next month!”',
          ptBr: '“Falando em dinheiro, mês que vem as crianças precisam de tênis novo!”',
        },
        response: {
          en: '“Good catch—let me write sneakers on my list for next month right now, and finish locking our weekday rule first.”',
          ptBr: '“Bem lembrado—já anotei o tênis pro mês que vem aqui, vamos só fechar esse combinado da semana antes.”',
        },
        coachingTip: 'Capture the ADHD tangent on paper so she knows it’s not lost, then return.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“I’m sick of talking about zero money!”',
          ptBr: '“Cansei de ficar falando que nunca tem dinheiro!”',
        },
        response: {
          en: '“Fair enough—let’s pause money talk for today and just have a quiet evening.”',
          ptBr: '“Tudo bem—vamos parar com assunto de dinheiro hoje e só ficar em paz à noite, tá?”',
        },
        coachingTip: 'Close the topic gently before tension climbs.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Okay, if you actually handle the weekend outings, that helps.”',
          ptBr: '“Tá bom, se você organizar os passeios mesmo, já ajuda bastante.”',
        },
        response: {
          en: '“Done—first outing is on me this weekend.”',
          ptBr: '“Combinado—o primeiro passeio já fica por minha conta neste fim de semana.”',
        },
        coachingTip: 'Lock the agreement in 1 line and move on.',
      },
    ],
  },
  {
    id: 'gz-03-decompression',
    title: 'Pre-Framing Autistic Decompression & Quiet Time',
    titlePtBr: 'Combinar Antes a Pausa Silenciosa (Sem Parecer Distância)',
    categoryTag: 'Autistic Energy',
    whyThisWorks:
      'Explains quiet recharge in a calm Green Zone so she sees it as fuel that makes you warmer—never sulking.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}I really want to be patient and warm with you and the kids after work.',
        ptBr: '{VOC_START}eu quero muito ter paciência e estar leve com você e com as crianças depois do trabalho.',
      },
      observation: {
        en: 'My autistic brain absorbs a lot of noise all day, and without a 20-minute quiet buffer I get stiff or shut down.',
        ptBr: 'Minha cabeça acumula muito barulho e estímulo o dia todo, e sem 20 minutinhos de silêncio eu acabo ficando travado.',
      },
      proposal: {
        en: 'If I take 20 minutes alone right after work at 5:30, I come out at 5:50 ready to own dinner and the kids’ screens.',
        ptBr: 'Se eu tirar 20 minutinhos quieto logo às 17h30, às 17h50 eu saio inteiro pra assumir o jantar e as telas das crianças.',
      },
      checkIn: {
        en: 'Does a quick predictable 5:30–5:50 reset work if I jump straight into kitchen duty right after?',
        ptBr: 'Fica bom pra você eu tirar esses 20 minutinhos das 17h30 às 17h50 e já assumir tudo na cozinha em seguida?',
      },
    },
    toneCue: 'Relaxed, matter-of-fact • Give exact clock times (5:30 to 5:50).',
    literalBridgeNote:
      'Giving an exact clock return time plus immediate kitchen ownership turns solo time into a clear gift for her.',
    glanceBullets: [
      'Want to be warm & patient after work',
      '20-min buffer stops brain lockup',
      '5:30–5:50 pause -> full dinner/kids takeover',
    ],
    glanceBulletsPtBr: [
      'Quero estar leve com você e filhos',
      '20 min de silêncio evita travar',
      '17h30–17h50 pausa -> assumo cozinha/telas',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“So coming home to us feels like a burden you have to recover from?”',
          ptBr: '“Então chegar em casa e ver a gente é um peso pra você?”',
        },
        response: {
          en: '“Never you—it’s the work screens and noise. That 20 minutes is specifically so I can enjoy being with you.”',
          ptBr: '“Nunca você, juro—é o cansaço do trabalho e barulho. Esses 20 minutos são justamente pra eu conseguir curtir você.”',
        },
        coachingTip: 'Separate noise/work fatigue from affection clearly.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“I never get 20 minutes alone in the morning though!”',
          ptBr: '“Mas eu nunca consigo 20 minutos sozinha de manhã!”',
        },
        response: {
          en: '“You deserve quiet time too—let’s protect 20 minutes for you right after dinner while I handle cleanup.”',
          ptBr: '“Você merece muito esse tempo também—então depois do jantar eu seguro tudo e você tira seus 20 minutos em paz, fechado?”',
        },
        coachingTip: 'Offer reciprocal off-duty time joyfully.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Must be nice to clock out whenever you feel like it!”',
          ptBr: '“Que bom poder sumir pro quarto a hora que dá vontade!”',
        },
        response: {
          en: '“I hear how stretched thin you feel—let’s skip scheduling this today and I’ll help with dinner right now.”',
          ptBr: '“Eu sei que você tá esgotada—não precisa decidir isso agora não, deixa eu te ajudar aqui primeiro.”',
        },
        coachingTip: 'Pause scheduling talk immediately if resentment rises.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Okay, 5:50 sharp in the kitchen sounds fair.”',
          ptBr: '“Tá bom, 17h50 em ponto na cozinha fica ótimo.”',
        },
        response: {
          en: '“5:50 sharp—thank you!”',
          ptBr: '“17h50 em ponto—obrigado!”',
        },
        coachingTip: 'Honor the exact minute consistently to build rock-solid trust.',
      },
    ],
  },
  {
    id: 'gz-04-flat-affect',
    title: 'Decoding My Face & Tone (Unmasking Flat Affect Safely)',
    titlePtBr: 'Explicar Meu Rosto Quieto e Pausas (Sem Parecer Frio)',
    categoryTag: 'Autistic Bridge',
    whyThisWorks:
      'Teaches her in calm moments that neutral expression = deep focus, preventing future RSD explosions.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}our relationship matters deeply to me, and I want fewer misunderstandings when you share hard things.',
        ptBr: '{VOC_START}nosso casamento importa muito pra mim, e eu quero evitar mal-entendidos quando você desabafa comigo.',
      },
      observation: {
        en: 'When I concentrate hard or process big feelings, my face goes very still and I pause before answering.',
        ptBr: 'Quando eu presto muita atenção ou tento organizar um sentimento grande, meu rosto fica sério e eu demoro dois segundos pra responder.',
      },
      proposal: {
        en: 'When you see my face go still, assume I’m listening hard—and if you ever wonder, just ask “Are you with me?” and I’ll tell you.',
        ptBr: 'Quando você vir meu rosto quieto assim, pode saber que tô ligado no que você diz—e se bater dúvida, me pergunta “Tá comigo?” que eu respondo na hora.',
      },
      checkIn: {
        en: 'Does having a quick cue like “Are you with me?” help when my face looks too serious?',
        ptBr: 'Ajuda ter uma palavra fácil tipo “Tá comigo?” quando meu rosto parecer sério demais?',
      },
    },
    toneCue: 'Warm smile or relaxed posture • Keep it light and practical.',
    literalBridgeNote:
      'Giving her a 3-word check phrase (“Tá comigo?”) puts control in her hands instead of letting RSD guess.',
    glanceBullets: [
      'Want fewer misunderstandings when she vents',
      'Still face + pause = deep focus, not apathy',
      'Cue phrase: "Are you with me?"',
    ],
    glanceBulletsPtBr: [
      'Evitar mal-entendido no desabafo',
      'Rosto sério + pausa = foco, não frieza',
      'Palavra-chave: “Tá comigo?”',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“So I’m being paranoid whenever I read your face?”',
          ptBr: '“Então eu que sou paranoica quando acho que você tá bravo?”',
        },
        response: {
          en: '“Not paranoid at all—anyone used to warm expressions would read a flat face that way. That’s why I wanted to share how my wiring looks.”',
          ptBr: '“Paranoica nada—quem é expressiva como você lê rosto quieto assim mesmo. Por isso quis te contar como minha cabeça funciona.”',
        },
        coachingTip: 'Validate her cultural intuition completely.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“And you also sound super blunt on WhatsApp!”',
          ptBr: '“E no WhatsApp você também responde super seco!”',
        },
        response: {
          en: '“True—text strips tone completely. Let’s agree I’ll send short voice notes when things matter, right after we test this cue.”',
          ptBr: '“Verdade—texto tira todo o tom mesmo. Vou mandar áudio curto quando for importante, e a gente testa essa palavra-chave também.”',
        },
        coachingTip: 'Acknowledge text flatness briefly and return.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“I shouldn’t have to ask, you should just show emotion!”',
          ptBr: '“Eu não devia ter que perguntar, você devia demonstrar!”',
        },
        response: {
          en: '“I hear you—I’ll keep working on saying more aloud, and we don’t have to stress over it tonight.”',
          ptBr: '“Eu entendo—vou continuar me esforçando pra falar mais em voz alta, não precisa pesar nisso hoje.”',
        },
        coachingTip: 'De-escalate smoothly; keep practicing 1-sentence verbal markers.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Okay, “Are you with me?” actually makes sense.”',
          ptBr: '“Tá, perguntar “Tá comigo?” faz sentido mesmo.”',
        },
        response: {
          en: '“Awesome—thank you for helping us bridge that.”',
          ptBr: '“Ótimo—obrigado por construir essa ponte comigo.”',
        },
        coachingTip: 'Stop cleanly on the win.',
      },
    ],
  },
  {
    id: 'gz-05-comfort-vs-solution',
    title: 'The “Comfort vs. Solution” Cue Word Agreement',
    titlePtBr: 'Combinado de “Desabafo ou Solução”',
    categoryTag: 'Autistic / ADHD Bridge',
    whyThisWorks:
      'Stops the autistic literal problem-solving reflex from accidentally invalidating emotional venting.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}when you’re upset, my biggest goal is actually helping you feel supported, not frustrated with me.',
        ptBr: '{VOC_START}quando você tá chateada, o que eu mais quero é te apoiar de verdade, nunca te irritar mais.',
      },
      observation: {
        en: 'My literal brain automatically jumps to fixing logistics or checking dates when what you really want is someone in your corner.',
        ptBr: 'Meu cérebro pula direto pra tentar resolver problema ou conferir data quando na verdade você só quer alguém do seu lado.',
      },
      proposal: {
        en: 'If we use a quick cue—saying “Just listen” or “Help me fix it”—I’ll know immediately which gear to switch into.',
        ptBr: 'Se a gente usar um sinal simples—tipo “Só me escuta” ou “Me ajuda a resolver”—eu mudo a chave na hora.',
      },
      checkIn: {
        en: 'Would saying “Just listen” at the start feel easy, or do you prefer I ask gently first?',
        ptBr: 'Fica fácil falar “Só me escuta” no começo, ou prefere que eu pergunte com calma antes?',
      },
    },
    toneCue: 'Curious, collaborative smile • No lecturing tone.',
    literalBridgeNote:
      'Offering to ask gently yourself (“Quer só desabafar ou pensar junto?”) reduces effort on her ADHD working memory.',
    glanceBullets: [
      'Want to support her, not frustrate her',
      'Literal brain defaults to fixing',
      'Cue: "Just listen" vs. "Help fix"',
    ],
    glanceBulletsPtBr: [
      'Quero apoiar, não irritar',
      'Cérebro pula pra solução',
      'Sinal: “Só escuta” ou “Ajuda a resolver”',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“Do I complain so much that you need instructions to talk to me?”',
          ptBr: '“Eu reclamo tanto assim que precisa de manual pra falar comigo?”',
        },
        response: {
          en: '“No, you’re completely normal—it’s my literal wiring that needs the clear signpost so I don’t miss what you need.”',
          ptBr: '“Não, você é super normal—é a minha cabeça literal que precisa dessa placa clara pra não errar no jeito de te ajudar.”',
        },
        coachingTip: 'Own the cue as a tool for your literal brain, not a critique of her venting.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“Wait, I forget cue words when I’m stressed!”',
          ptBr: '“Ah, mas quando tô estressada eu esqueço palavra-chave!”',
        },
        response: {
          en: '“Totally fair—then I’ll just ask softly: ‘Listen or fix?’ so you only have to say one word.”',
          ptBr: '“Verdade—então eu mesmo pergunto bem leve: ‘Só desabafo ou solução?’ pra você responder numa palavra só.”',
        },
        coachingTip: 'Carry the memory load for her.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Ugh, everything with you has to be a system!”',
          ptBr: '“Nossa, tudo com você tem que virar sisteminha!”',
        },
        response: {
          en: '“Haha, fair point—forget the rule, I’ll just focus on listening first next time.”',
          ptBr: '“Justo—esquece a regrinha então, da próxima vez eu foco em só te ouvir primeiro, tá?”',
        },
        coachingTip: 'Drop the label lightly and keep the principle.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Yes, asking ‘listen or solve’ is actually really helpful.”',
          ptBr: '“Sim, você perguntar ‘desabafo ou solução’ ajuda muito.”',
        },
        response: {
          en: '“Perfect—I’ll start using that softly.”',
          ptBr: '“Perfeito—vou começar a usar isso bem leve.”',
        },
        coachingTip: 'Wrap up warmly.',
      },
    ],
  },
  {
    id: 'gz-06-touch-free-love',
    title: 'Aligning on Touch-Free Ways She Feels Loved (Carinho Sem Toque)',
    titlePtBr: 'Alinhar Formas de Carinho Sem Toque',
    categoryTag: 'Touch-Free Affection',
    whyThisWorks:
      'Turns her dislike of physical touch into a clear shared superpower instead of guessing.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}I really want you to feel genuinely cared for in the ways that actually feel good to you.',
        ptBr: '{VOC_START}eu quero muito que você se sinta cuidada e amada do jeito que realmente faz bem pra você.',
      },
      observation: {
        en: 'I know physical touch often feels overwhelming rather than comforting for you, and I never want to crowd you.',
        ptBr: 'Eu sei que toque físico muitas vezes te cansa em vez de confortar, e nunca quero invadir seu espaço.',
      },
      proposal: {
        en: 'I’d love to lean harder into things like a quiet fresh cafezinho, resetting the kitchen before you wake up, or taking the kids out solo.',
        ptBr: 'Quero caprichar mais no que te dá alívio real, tipo um cafezinho fresco na mesa, a cozinha limpa de manhã ou eu assumir as crianças.',
      },
      checkIn: {
        en: 'Which two zero-cost gestures make you feel most loved on a stressful week?',
        ptBr: 'Quais dois gestos sem custo te fazem sentir mais amada numa semana corrida?',
      },
    },
    toneCue: 'Warm, curious, zero pressure • Sit relaxed without reaching out physically.',
    literalBridgeNote:
      'Respecting no-touch openly removes silent awkwardness and invites her to name her favorite non-touch gestures.',
    glanceBullets: [
      'Want her to feel loved her way',
      'Respect no-touch preference fully',
      'Ask top 2 zero-cost care acts',
    ],
    glanceBulletsPtBr: [
      'Amar do jeito que faz bem pra ela',
      'Respeitar espaço físico sempre',
      'Perguntar os 2 gestos preferidos',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“Do you resent me for not wanting hugs and cuddles?”',
          ptBr: '“Você guarda mágoa de eu não gostar de abraço e grude?”',
        },
        response: {
          en: '“No, honestly—loving you the way *you* actually enjoy makes me happy too. Zero resentment.”',
          ptBr: '“De verdade, não—cuidar de você do jeito que você realmente gosta me deixa feliz também. Zero mágoa.”',
        },
        coachingTip: 'Reassure plainly without making it heavy.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“Just please don’t leave dishes in the sink overnight!”',
          ptBr: '“Só não deixa louça acumulada na pia de noite que já me dá paz!”',
        },
        response: {
          en: '“Clean sink at night—putting that #1 on my list. Any second favorite?”',
          ptBr: '“Pia limpa à noite—já é o número 1 aqui. Tem mais algum favorito?”',
        },
        coachingTip: 'Receive practical ADHD feedback like gold.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Just stop asking me and notice things yourself!”',
          ptBr: '“Para de perguntar e repara você mesmo!”',
        },
        response: {
          en: '“Got it—no quiz needed. I’ll keep showing it through quiet actions.”',
          ptBr: '“Entendido—sem interrogatório. Vou mostrando na prática no dia a dia.”',
        },
        coachingTip: 'Drop the question immediately and rely on Module C actions.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“A quiet coffee and handling the kids’ evening is literally everything.”',
          ptBr: '“Café quentinho e você segurar as crianças à noite já é tudo pra mim.”',
        },
        response: {
          en: '“Locked in—those stay my top priorities.”',
          ptBr: '“Anotado—essas duas coisas continuam no topo aqui.”',
        },
        coachingTip: 'Keep it brief and put it into action.',
      },
    ],
  },
  {
    id: 'gz-07-zero-cost-outings',
    title: 'Co-Planning Zero-Cost Outings (No “Cheap” Stigma)',
    titlePtBr: 'Combinar Passeios Gratuitos Sem Parecer “Pão-Duro”',
    categoryTag: 'Novelty & 3 Kids',
    whyThisWorks:
      'Collaborates on genuinely *novel* $0 adventures (library passes, SESC, photo quests) where you carry 100% of 9–13yo prep.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}getting out of the house matters hugely for your mood, and I want weekends to feel fresh.',
        ptBr: '{VOC_START}sair de casa faz toda diferença pro seu humor, e eu quero que o fim de semana tenha novidade boa.',
      },
      observation: {
        en: 'Repeating the exact same park gets boring fast, and having to pack up three pre-teens feels like another chore.',
        ptBr: 'Repetir sempre o mesmo parque enjoa rápido, e ter que arrumar três pré-adolescentes parece mais trabalho.',
      },
      proposal: {
        en: 'I want to try brand-new free spots—like library museum passes, SESC, or sunset photo walks—where I handle 100% of snacks and kid prep.',
        ptBr: 'Quero testar lugares gratuitos novos—tipo museu pela biblioteca, SESC ou trilha com foto—onde eu preparo 100% dos lanches e das crianças.',
      },
      checkIn: {
        en: 'Which kind of free outing sounds most fun to you right now: nature view, cultural spot, or a quick couple-only drive?',
        ptBr: 'Qual tipo de passeio gratuito te dá mais vontade agora: natureza/mirante, centro cultural ou uma volta rápida só nós dois?',
      },
    },
    toneCue: 'Upbeat, practical energy • Never mention saving money as "sacrifice."',
    literalBridgeNote:
      'Framing around *novelty* and *zero prep* hits ADHD dopamine directly without triggering scarcity shame.',
    glanceBullets: [
      'Getting out matters for her energy',
      'Same park gets boring + prep is tiring',
      'New $0 spots, 100% prepped by me',
    ],
    glanceBulletsPtBr: [
      'Sair de casa renova o humor dela',
      'Mesmo parque enjoa + arrumar cansa',
      'Lugares grátis novos, 100% prontos por mim',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“So we’re too broke to even buy an ice cream out?”',
          ptBr: '“Então a gente tá tão quebrado que não pode nem tomar um sorvete fora?”',
        },
        response: {
          en: '“It’s temporary while our fixed bills sit high—and bringing homemade pipoca or iced drinks keeps us getting out every single week.”',
          ptBr: '“É uma fase enquanto as contas fixas tão altas—e levar pipoca ou suco de casa garante que a gente saia toda semana sem travar.”',
        },
        coachingTip: 'Keep focus on frequent weekly freedom, not deprivation.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“The kids are just going to complain on their phones anyway!”',
          ptBr: '“As crianças vão reclamar largando o celular de qualquer jeito!”',
        },
        response: {
          en: '“I’ve got a trick for that—30-minute heads-up plus car DJ rights. I’ll handle all screen pushback.”',
          ptBr: '“Eu cuido disso—aviso 30 minutos antes e deixo eles escolherem a música do carro. Eu seguro o tranco das telas.”',
        },
        coachingTip: 'Absorb the 9–13yo transition completely.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Don’t bother planning anything if it’s going to be boring!”',
          ptBr: '“Nem planeja nada se for pra ser programa chato!”',
        },
        response: {
          en: '“Heard—no boring repeats. Let’s drop planning talk for now and revisit later.”',
          ptBr: '“Entendido—nada repetido e sem graça. Deixo pra pensar num lugar legal com calma depois.”',
        },
        coachingTip: 'Pivot gently without defending past parks.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Actually, a museum pass or couple sunset drive sounds really nice.”',
          ptBr: '“Olha, passe de museu ou volta no pôr do sol só nós dois ia ser bem gostoso.”',
        },
        response: {
          en: '“Done—I’ll set that up and tell you when bags are by the door.”',
          ptBr: '“Fechado—eu já organizo tudo e te aviso quando estiver na porta.”',
        },
        coachingTip: 'Follow through cleanly with Module C checklist.',
      },
    ],
  },
  {
    id: 'gz-08-post-outburst-repair',
    title: 'Post-Outburst Repair Without Shame (After the Storm)',
    titlePtBr: 'Conversa de Reparo Sem Culpa (Depois que a Poeira Baixou)',
    categoryTag: 'Repair & Boundaries',
    whyThisWorks:
      'Repairs relational bruised spots *after* full return to Euthymic baseline while building a shared timeout rule.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}I’m glad things feel calmer today—I love us and want us both feeling safe.',
        ptBr: '{VOC_START}que bom que hoje tá mais calmo—eu amo nós dois e quero que a gente se sinta seguro.',
      },
      observation: {
        en: 'Earlier this week when stress got really loud, I hit sensory freeze and harsh words stung on both sides.',
        ptBr: 'Essa semana quando o estresse subiu muito, minha cabeça travou e as palavras pesadas machucaram.',
      },
      proposal: {
        en: 'Next time either of us feels heat rising, let’s use a 20-minute pause where I always promise the exact minute I’m coming back.',
        ptBr: 'Da próxima vez que o clima esquentar, vamos usar uma pausa de 20 minutinhos onde eu sempre te digo a hora exata que volto.',
      },
      checkIn: {
        en: 'Does knowing the exact minute I return help the pause feel safe rather than like walking out?',
        ptBr: 'Saber a hora exata que eu volto ajuda essa pausa a parecer segura em vez de parecer abandono?',
      },
    },
    toneCue: 'Soft, non-accusatory • Never re-litigate who started the fight.',
    literalBridgeNote:
      'Referring to “o estresse subiu” rather than “você gritou comigo” keeps her out of shame so she can agree to the timeout pact.',
    glanceBullets: [
      'Glad today is calm; want safety',
      'High stress made me freeze & stung',
      '20-min pause with exact return minute',
    ],
    glanceBulletsPtBr: [
      'Que bom que hoje tá calmo',
      'Estresse alto travou e machucou',
      'Pausa de 20 min com hora exata de volta',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“I always ruin everything when I lose my temper, I’m a monster!”',
          ptBr: '“Eu sempre estrago tudo quando perco a cabeça, sou horrível!”',
        },
        response: {
          en: '“You’re not a monster at all—you were exhausted. We’re learning a safety valve together.”',
          ptBr: '“Você não é nada disso, juro—você estava esgotada. A gente tá só criando uma válvula de escape juntos.”',
        },
        coachingTip: 'Soothe shame gently while keeping the timeout plan intact.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“You said something cold last Tuesday too!”',
          ptBr: '“Mas terça passada você também falou seco comigo!”',
        },
        response: {
          en: '“I own my blunt tone too—this 20-minute pause protects you from my blunt stress reactions as well.”',
          ptBr: '“Eu assumo meu tom seco também—essa pausa protege você das minhas travadas e respostas tortas também, viu?”',
        },
        coachingTip: 'Frame the boundary as mutual protection.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Why are you bringing up old fights on a good day?!”',
          ptBr: '“Pra que puxar briga velha num dia bom?!”',
        },
        response: {
          en: '“You’re right, no need to rehash old stuff—let’s enjoy our good day and just remember 20 minutes if things ever heat up.”',
          ptBr: '“Você tem razão, não precisa reviver o passado—vamos curtir o dia bom hoje, tá?”',
        },
        coachingTip: 'Release immediately to preserve the good day.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Yes, knowing you’ll come back in 20 minutes really does help.”',
          ptBr: '“Sim, saber que você volta em 20 minutos ajuda muito mesmo.”',
        },
        response: {
          en: '“Agreed—team pact locked in.”',
          ptBr: '“Combinado—pacto fechado entre nós.”',
        },
        coachingTip: 'End warmly.',
      },
    ],
  },
  {
    id: 'gz-09-bipolar-sleep-ally',
    title: 'Bipolar I Sleep & Early-Warning Partnership Plan',
    titlePtBr: 'Aliança Calma de Sono e Sinais Precoces (Bipolar I)',
    categoryTag: 'Medical & Sleep Safety',
    whyThisWorks:
      'Establishes permission during complete wellness to flag 2+ nights of low sleep as an ally—never a critic.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}you work so hard to stay well for yourself and our 3 kids, and I want to be a steady teammate.',
        ptBr: '{VOC_START}eu admiro demais o quanto você cuida da sua saúde por você e pelos nossos 3 filhos, e quero ser seu parceiro nisso.',
      },
      observation: {
        en: 'We both know two nights under five hours of sleep can sneak up fast and turn everything loud and exhausting.',
        ptBr: 'A gente sabe que duas noites dormindo menos de cinco horas podem acelerar tudo rápido e deixar a cabeça exausta.',
      },
      proposal: {
        en: 'If I ever notice two short-sleep nights in a row, I want a gentle cue word to flag it kindly and take over the kids so you can rest early.',
        ptBr: 'Se eu notar duas noites seguidas de pouco sono, quero poder te avisar com carinho e assumir as crianças pra você dormir mais cedo.',
      },
      checkIn: {
        en: 'How would you want me to say that on a low-sleep day so it feels like love instead of policing?',
        ptBr: 'Como você prefere que eu te avise num dia de pouco sono pra soar como cuidado e nunca como cobrança?',
      },
    },
    toneCue: 'Respectful, equal-partner tone • Only run this when 100% Euthymic.',
    literalBridgeNote:
      'Asking *her* to choose the cue phrase prevents future paranoia or feeling policed.',
    glanceBullets: [
      'Admire her care; want to be ally',
      '2 nights <5h sleep sneaks up fast',
      'Ask her preferred gentle flag phrase',
    ],
    glanceBulletsPtBr: [
      'Admiro seu cuidado; sou parceiro',
      '2 noites <5h aceleram rápido',
      'Combinar frase gentil escolhida por ela',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“Are you saying you’re constantly watching me like a patient?!”',
          ptBr: '“Quer dizer que você fica me vigiando o tempo todo como paciente?!”',
        },
        response: {
          en: '“Never like a patient—like my wife whose rest matters. And I need you to flag when my autism battery hits red too.”',
          ptBr: '“Nunca como paciente—como a minha esposa, que precisa descansar bem. Igualzinho eu preciso que você me avise quando eu estiver esgotado.”',
        },
        coachingTip: 'Reciprocity removes clinical hierarchy instantly.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“The kids stay up too late on screens and keep the house noisy!”',
          ptBr: '“As crianças ficam acordadas até tarde nas telas e fazem barulho!”',
        },
        response: {
          en: '“Great point—I’ll enforce a 9:30 PM quiet/screen cutoff for the kids so your room stays peaceful.”',
          ptBr: '“Ótimo ponto—eu já garanto silêncio e telas desligadas às 21h30 com eles pro quarto ficar em paz.”',
        },
        coachingTip: 'Turn her obstacle into an immediate action you own.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“I don’t want to talk about bipolar stuff today!”',
          ptBr: '“Não quero falar de coisa de bipolaridade hoje!”',
        },
        response: {
          en: '“Totally respected—let’s leave it right here and enjoy a relaxed day.”',
          ptBr: '“Super respeitado—deixamos esse assunto de lado hoje e curtimos o dia tranquilos.”',
        },
        coachingTip: 'Never push clinical topics if she pulls back.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Just say ‘Let’s protect tonight’s sleep’ and take the kids early.”',
          ptBr: '“Só diz ‘Vamos proteger seu sono hoje’ e assume as crianças cedo.”',
        },
        response: {
          en: '“Saved that exact phrase—and let’s keep your doctor’s number updated in my notes just in case.”',
          ptBr: '“Anotei essa frase exata—obrigado por combinar comigo.”',
        },
        coachingTip: 'Note her chosen phrase in your Radar Safety Card.',
      },
    ],
  },
  {
    id: 'gz-10-72h-parking-lot',
    title: 'Pause Rule on Sudden Ideas (72-Hour Parking Lot)',
    titlePtBr: 'Regra das 72 Horas Para Ideias e Compras de Impulso',
    categoryTag: 'Impulse & Safety',
    whyThisWorks:
      'Protects cash without crushing ADHD/Bipolar creativity in the moment.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}I love how creative and full of ideas you are—it brings real life to our home.',
        ptBr: '{VOC_START}eu adoro o jeito criativo que você tem e suas ideias—isso dá vida à nossa casa.',
      },
      observation: {
        en: 'When an exciting idea or purchase pops up suddenly, saying “no” right away hurts, yet spending right away risks bill money.',
        ptBr: 'Quando surge uma compra ou plano de repente, ouvir “não” na hora frustra muito, mas gastar no impulso aperta as contas.',
      },
      proposal: {
        en: 'Let’s agree on a 72-hour parking lot for any non-grocery spend over $40: we write it down excitedly today and decide 3 days later.',
        ptBr: 'Que tal combinar um estacionamento de 72 horas pra qualquer gasto extra acima de R$150 / $40: a gente anota com carinho hoje e decide daqui a 3 dias?',
      },
      checkIn: {
        en: 'Does writing ideas in a 72-hour notebook feel respectful of both your spark and our bills?',
        ptBr: 'Anotar as ideias por 72 horas respeita bem tanto o seu entusiasmo quanto as nossas contas?',
      },
    },
    toneCue: 'Enthusiastic about her ideas, calm about the 72h timer.',
    literalBridgeNote:
      '“Anotar com carinho” keeps her feeling heard even while holding a firm spending pause.',
    glanceBullets: [
      'Love her creativity & ideas',
      'Instant "no" hurts; impulse risks bills',
      '72h notebook rule for >$40 extras',
    ],
    glanceBulletsPtBr: [
      'Admiro a criatividade dela',
      '“Não” seco dói; impulso aperta conta',
      'Caderno de 72h pra extras >$40',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“So you think I’m irresponsible with money like a child?!”',
          ptBr: '“Então você acha que eu sou irresponsável feito criança com dinheiro?!”',
        },
        response: {
          en: '“Not at all—I use the 72-hour rule on myself too so neither of us regrets an impulse buy.”',
          ptBr: '“De jeito nenhum—eu uso essa regra das 72 horas comigo mesmo também pra ninguém se arrepender depois.”',
        },
        coachingTip: 'Apply the rule equally to yourself.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“But what if a deal ends tonight?!”',
          ptBr: '“Mas e se a promoção acabar hoje à noite?!”',
        },
        response: {
          en: '“Deals always cycle back—and waiting 72 hours keeps bill stress off our shoulders.”',
          ptBr: '“Promoção sempre volta—e esperar 72 horas deixa nossa cabeça em paz com as contas.”',
        },
        coachingTip: 'Keep it light and firm.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Stop making rules for everything!”',
          ptBr: '“Para de querer botar regra em tudo!”',
        },
        response: {
          en: '“Okay—no extra rules today, let’s leave it here and relax.”',
          ptBr: '“Tá bom—sem regra nova hoje, deixamos quieto e descansamos.”',
        },
        coachingTip: 'Step back calmly.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“72 hours actually saves me from things I forget about anyway.”',
          ptBr: '“72 horas até me livra de comprar coisa que eu esqueço depois.”',
        },
        response: {
          en: '“Win-win—thank you!”',
          ptBr: '“Ótimo pros dois—obrigado!”',
        },
        coachingTip: 'Stop on agreement.',
      },
    ],
  },
  {
    id: 'gz-11-ownership-zones',
    title: 'Autistic Sequential Focus vs. ADHD Multitasking (3-Kid Zones)',
    titlePtBr: 'Divisão Clara com os 3 Filhos (Foco Único vs. TDAH)',
    categoryTag: '3-Kid Logistics',
    whyThisWorks:
      'Turns two clashing executive styles into clean pre-assigned evening zones for ages 9–13.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}we both work hard for our three kids and I want evenings to feel less chaotic for you.',
        ptBr: '{VOC_START}nós dois damos o sangue pelos nossos três filhos e eu quero que a noite fique menos caótica pra você.',
      },
      observation: {
        en: 'My brain finishes one task start-to-finish, while yours spots ten urgent kid things at once—so evenings can feel mismatched.',
        ptBr: 'Meu cérebro faz uma coisa do começo ao fim, enquanto o seu enxerga dez coisas das crianças juntas—aí às vezes dá atrito.',
      },
      proposal: {
        en: 'Let’s split clear evening ownership: I own kitchen cleanup and 8:30 PM pre-teen screen cutoff 100%, so you’re completely off-duty there.',
        ptBr: 'Vamos dividir áreas fixas à noite: eu assumo 100% da cozinha e de encerrar as telas às 20h30, pra você não precisar pensar nisso.',
      },
      checkIn: {
        en: 'Does owning dinner/screens completely give your brain real evening relief?',
        ptBr: 'Eu assumir cozinha e telas inteiro tira um peso bom das suas costas à noite?',
      },
    },
    toneCue: 'Practical, team-first tone • Keep proposals down to 2 clear zones.',
    literalBridgeNote:
      '“Damos o sangue” validates her huge effort before suggesting clean zone splits.',
    glanceBullets: [
      'Both work hard; want calmer evenings',
      'Sequential vs. multi-alert brain styles',
      'I own kitchen + 8:30 screen cutoff 100%',
    ],
    glanceBulletsPtBr: [
      'Damos o sangue; noites mais calmas',
      'Foco único vs. dez alertas juntos',
      'Assumo 100% cozinha + telas 20h30',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“Are you saying I’m chaotic and disorganized?”',
          ptBr: '“Você tá dizendo que eu sou bagunçada e desorganizada?”',
        },
        response: {
          en: '“Not at all—spotting ten things at once means you notice everything. Clear zones just stop us stepping on each other’s toes.”',
          ptBr: '“De jeito nenhum—perceber dez coisas juntas mostra o quanto você é atenta. Dividir áreas só evita a gente se atropelar.”',
        },
        coachingTip: 'Praise her awareness while protecting sequential zones.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“What about soccer uniforms and school emails?!”',
          ptBr: '“E os uniformes de futebol e os e-mails da escola?!”',
        },
        response: {
          en: '“I can add checking the school portal at 6 PM to my zone—let’s lock dinner and screens first.”',
          ptBr: '“Posso incluir olhar o portal da escola às 18h na minha parte—vamos só fechar cozinha e telas aqui.”',
        },
        coachingTip: 'Absorb cleanly and bring back.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Just do it without making a big speech about it!”',
          ptBr: '“Só faz em vez de ficar fazendo reunião!”',
        },
        response: {
          en: '“Fair—less talking, more doing. Starting tonight at 8:30.”',
          ptBr: '“Justo—menos papo e mais prática. Já começo hoje às 20h30.”',
        },
        coachingTip: 'Action beats meetings for ADHD.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Not having to fight them over screens at 8:30 sounds amazing.”',
          ptBr: '“Não precisar brigar por tela às 20h30 parece um sonho.”',
        },
        response: {
          en: '“Done—8:30 screen duty is officially mine.”',
          ptBr: '“Fechado—telas às 20h30 agora é oficialmente comigo.”',
        },
        coachingTip: 'Execute consistently!',
      },
    ],
  },
  {
    id: 'gz-12-family-visits',
    title: 'Extended Family Visits & Household Energy Boundaries',
    titlePtBr: 'Visitas da Família e Proteção da Energia da Casa',
    categoryTag: 'US / Brazil Transitions',
    whyThisWorks:
      'Protects autistic sensory quiet corners and 3-kid sleep routines during extended family visits without appearing rude.',
    steps: {
      warmAnchor: {
        en: '{VOC_START}I love seeing you happy around your family, and I want visits to feel good for everyone.',
        ptBr: '{VOC_START}eu fico feliz de ver você animada com a sua família, e quero que as visitas sejam gostosas pra todo mundo.',
      },
      observation: {
        en: 'When the house is packed and loud for days, my sensory battery drops fast and the 9–13yos start getting cranky.',
        ptBr: 'Quando a casa fica cheia e barulhenta vários dias, minha energia cai rápido e as crianças também ficam irritadas.',
      },
      proposal: {
        en: 'Let’s protect a 30-minute quiet break for me mid-afternoon and keep kids’ 9:30 PM wind-down steady—zero offense to guests.',
        ptBr: 'Vamos combinar de eu tirar 30 minutinhos quieto à tarde e manter a hora das crianças dormirem às 21h30—sem faltar respeito com ninguém.',
      },
      checkIn: {
        en: 'Can you back me up lightly if relatives wonder why I’m taking a quick quiet break?',
        ptBr: 'Você me dá uma força leve com o pessoal se estranharem eu sumir 30 minutinhos pra descansar?',
      },
    },
    toneCue: 'Warm hospitality mindset • Frame quiet break around recharging so you stay friendly.',
    literalBridgeNote:
      '“Dar uma força leve” invites her to protect you socially with Brazilian relatives in a team spirit.',
    glanceBullets: [
      'Happy she enjoys family visits',
      'Loud house drains battery + kids',
      '30-min quiet break + 9:30 kids sleep',
    ],
    glanceBulletsPtBr: [
      'Feliz por ver ela com a família',
      'Casa cheia cansa eu e as crianças',
      '30 min quieto + sono 21h30',
    ],
    pivots: [
      {
        key: 'rsd_shame',
        triggerQuote: {
          en: '“Are you saying you hate having my family around?!”',
          ptBr: '“Quer dizer que você odeia receber minha família aqui?!”',
        },
        response: {
          en: '“Not at all—I genuinely care about them. Taking 30 quiet minutes is how I stay warm and welcoming all week.”',
          ptBr: '“De jeito nenhum—eu gosto muito deles. Tirar 30 minutinhos quieto é o jeito de eu continuar simpático a semana inteira.”',
        },
        coachingTip: 'Frame solo break as fuel for hospitality.',
      },
      {
        key: 'adhd_jump',
        triggerQuote: {
          en: '“Brazilians stay up talking until midnight, you can’t kick them out at 9:30!”',
          ptBr: '“Brasileiro conversa até meia-noite, não dá pra mandar dormir às 21h30!”',
        },
        response: {
          en: '“Adults can stay up chatting as late as you want—I’ll just quietly tuck the kids in and rest so you enjoy your family.”',
          ptBr: '“Os adultos podem ficar até tarde à vontade—eu só coloco as crianças pra dormir e descanso pra você curtir sua família.”',
        },
        coachingTip: 'Separate kids’ sleep from adult visiting hours.',
      },
      {
        key: 'irritability_spike',
        triggerQuote: {
          en: '“Just act normal while they’re here!”',
          ptBr: '“Só age normal enquanto eles estiverem aqui!”',
        },
        response: {
          en: '“I’ll do my very best to stay warm and easygoing—let’s enjoy the visit.”',
          ptBr: '“Vou fazer meu melhor pra estar leve e acolhedor—vamos curtir a visita.”',
        },
        coachingTip: 'Use discreet earplugs and short bathroom/walk breaks quietly.',
      },
      {
        key: 'collaborative_yes',
        triggerQuote: {
          en: '“Sure, I’ll just tell them you’re resting a bit after work.”',
          ptBr: '“Claro, eu falo pra eles numa boa que você tá descansando um pouco do trabalho.”',
        },
        response: {
          en: '“Thank you—that takes a huge weight off.”',
          ptBr: '“Obrigado—isso me deixa muito mais tranquilo.”',
        },
        coachingTip: 'Appreciation seals the teamwork.',
      },
    ],
  },
];
