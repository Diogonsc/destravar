/** IDs de vídeo do YouTube — substitua pelos vídeos reais do produto. */
export const LANDING_YOUTUBE = {
  /** Vídeo principal (watch: zjqk1bg5AAw&t=12s → início em 12s no embed). */
  hero: "zjqk1bg5AAw",
  heroStartSeconds: 12,
} as const

/** Checkout Eduzz — mesma URL e abertura em nova aba nos CTAs de compra. */
export const LANDING_CHECKOUT_LINK = {
  href: "https://sun.eduzz.com/1916097",
  target: "_blank" as const,
  rel: "noopener noreferrer" as const,
} as const

/** Identificação — grid 3×2 (fundo claro). */
export const commonMistakes = [
  {
    title: "Você entende inglês, mas trava na hora de falar",
    description:
      "Na cabeça até vai; na boca não sai. Isso cansa e bate uma sensação de que você “nunca vai chegar lá”.",
    icon: "tv" as const,
  },
  {
    title: "Tem vergonha de falar e errar",
    description:
      "Quanto mais você se cala, menos treino leva — e o medo só cresce.",
    icon: "message" as const,
  },
  {
    title: "Já tentou várias coisas e não funcionou",
    description:
      "App, curso, vídeo no YouTube… você até começa, mas não segura rotina nem vê conversa fluir.",
    icon: "shuffle" as const,
  },
  {
    title: "Trava na call, na viagem, na hora de se apresentar",
    description:
      "O coração acelera, a mente branca, e você volta pro português ou some da conversa.",
    icon: "brain" as const,
  },
  {
    title: "Estuda e mesmo assim se sente no zero",
    description:
      "Você até “sabe conteúdo”, mas na vida real não sente segurança pra usar.",
    icon: "calendar" as const,
  },
  {
    title: "Acha que precisa de cenário perfeito pra praticar",
    description:
      "Intercâmbio, namorado gringo, “quando sobrar tempo”… e o tempo passa.",
    icon: "globe" as const,
  },
] as const

/** Reforço — grid 2×2 com check. */
export const whyNotBarriers = [
  {
    title: "Você aprendeu a traduzir, não a falar na hora",
    description:
      "Na conversa real isso atrasa demais — e parece que você não sabe nada, mesmo sabendo.",
  },
  {
    title: "Faltou alguém te puxar com clareza",
    description:
      "Sem um caminho simples, você fica pulando de assunto em assunto e não ganha confiança.",
  },
  {
    title: "Rotina pesada não cola na sua vida",
    description:
      "Quando o estudo não cabe no dia a dia, você desiste — e volta pro mesmo lugar.",
  },
  {
    title: "Medo de julgamento te paralisa",
    description:
      "Se o foco é não errar, você não pratica de verdade — e quem não pratica, não destrava.",
  },
] as const

export const methodologyPillars = [
  {
    title: "Menos traduzir na cabeça",
    description:
      "Você treina pra reagir na hora, sem ficar preso montando frase em português primeiro.",
    accent: "orange" as const,
  },
  {
    title: "Treino curto que dá pra manter",
    description:
      "Blocos que cabem na correria — pra você não largar na primeira semana.",
    accent: "sky" as const,
  },
  {
    title: "Boca no jogo",
    description:
      "Jogos e exercícios que te colocam pra usar o inglês, não só pra assistir passivamente.",
    accent: "amber" as const,
  },
  {
    title: "Sempre sabe o próximo passo",
    description:
      "Acaba a sensação de estar perdido: tem ordem, tem foco, tem repetição.",
    accent: "rose" as const,
  },
] as const

export const howItWorksSteps = [
  {
    step: "01",
    title: "Você entra e já sabe por onde começar",
    description:
      "Acesso na hora: o que fazer hoje, o que vem depois — sem ficar perdido.",
  },
  {
    step: "02",
    title: "Encaixa no seu dia, do seu jeito",
    description:
      "Aulas diretas, jogos e exercícios em blocos curtos — antes do trabalho, no intervalo ou à noite.",
  },
  {
    step: "03",
    title: "Repete até sair mais fácil",
    description:
      "Você treina até o inglês começar a sair com menos travamento — na base da prática, não do milagre.",
  },
  {
    step: "04",
    title: "Sentir diferença na vida real",
    description:
      "Mais coragem pra falar, menos frio na barriga — porque você treinou de verdade.",
  },
] as const

export const landingStats = [
  { value: "+1.000", label: "Alunos que destravaram" },
  { value: "90 dias", label: "Trilha focada" },
  { value: "7 dias", label: "Garantia total" },
  { value: "100%", label: "Online no seu ritmo" },
] as const

export const writtenTestimonials = [
  {
    name: "Carla M.",
    role: "Marketing",
    text: "Parei de fugir de call em inglês. Ainda erro, mas eu participo — isso mudou minha cabeça.",
    highlight: "participo",
  },
  {
    name: "Ricardo T.",
    role: "TI",
    text: "O que fez diferença foi a clareza: eu sabia exatamente o que estudar. Acabou a ansiedade de ‘por onde começo’.",
    highlight: "clareza",
  },
  {
    name: "Juliana S.",
    role: "Autônoma",
    text: "Consigo manter 20–30 min por dia. Antes eu largava em duas semanas; agora virou hábito.",
    highlight: "hábito",
  },
] as const

/** Benefícios (não só números): o que isso resolve pra pessoa. */
export const courseFeatures = [
  {
    badge: "+90",
    headline: "Aulas diretas ao ponto",
    description:
      "Sem enrolação: o que você precisa pra falar e entender melhor, na ordem certa.",
    icon: "play" as const,
  },
  {
    badge: "+50",
    headline: "Games que fixam",
    description:
      "Você pratica de um jeito leve — longe de só decorar lista e esquecer no dia seguinte.",
    icon: "gamepad" as const,
  },
  {
    badge: "+50",
    headline: "Exercícios que te botam pra fazer",
    description:
      "Tarefa clara, sem mistério — pra você sair do “eu acho que sei”.",
    icon: "pen" as const,
  },
  {
    badge: "10–20 min",
    headline: "Cabendo na correria",
    description:
      "Curto e firme. Dá pra manter mesmo quando a agenda aperta.",
    icon: "timer" as const,
  },
] as const

export type BenefitLine = {
  before: string
  bold: string
  after: string
}

export const benefitItems: readonly BenefitLine[] = [
  {
    before: "Falar ",
    bold: "com mais coragem",
    after: " no trabalho, na viagem, na conversa do dia a dia — sem aquele frio na barriga.",
  },
  {
    before: "Entender ",
    bold: "filme, série e call",
    after: " sem depender 100% de legenda ou de ficar pedindo “repete aí”.",
  },
  {
    before: "",
    bold: "Abrir mais portas no trabalho",
    after: " quando o inglês deixa de ser desculpa e vira ferramenta.",
  },
  {
    before: "Rotina que dá pra segurar: ",
    bold: "cerca de 30 minutos por dia",
    after: ", com passo claro — sem virar segundo emprego.",
  },
  {
    before: "Treino ",
    bold: "direto ao que importa",
    after: " pra sair do travado e ir pro “eu consigo me virar”.",
  },
  {
    before: "Sair do ",
    bold: "'eu só estudo'",
    after: " e chegar no “eu falo” — com prática de verdade, não só boa vontade.",
  },
] as const

export const pricingIncludes = [
  "Todas as aulas gravadas, na ordem certa",
  "Jogos e exercícios pra você usar o inglês de verdade",
  "Acesso na hora depois que o pagamento confirma",
  "Estuda no celular ou no computador",
  "7 dias de garantia total",
] as const

export const earlyTestimonialQuotes = [
  {
    quote:
      "Em poucas semanas já senti que parava de traduzir tudo na cabeça. Hoje eu falo, mesmo errando.",
    name: "Aluno do Destravar",
  },
  {
    quote:
      "O que mais me pegou foi a clareza: sei o que fazer todo dia. Acabou a sensação de estar perdido.",
    name: "Aluna do Destravar",
  },
] as const

/** Depoimentos em texto (cards com avatar) — textos alinhados aos depoimentos já usados na página. */
export const textReviewCards = [
  {
    initials: "CM",
    avatarClass: "bg-sky-700",
    fullName: "Carla M.",
    city: "São Paulo, SP",
    profession: "Marketing",
    badge: "Hoje participa das calls",
    quote:
      "Parei de fugir de call em inglês. Ainda erro, mas eu participo — isso mudou minha cabeça.",
    highlight: "participo" as const,
  },
  {
    initials: "RT",
    avatarClass: "bg-rose-700",
    fullName: "Ricardo T.",
    city: "Belo Horizonte, MG",
    profession: "TI",
    badge: "Sabe exatamente o que estudar",
    quote:
      "O que fez diferença foi a clareza: eu sabia exatamente o que estudar. Acabou a ansiedade de ‘por onde começo’.",
    highlight: "clareza" as const,
  },
  {
    initials: "JS",
    avatarClass: "bg-emerald-800",
    fullName: "Juliana S.",
    city: "Curitiba, PR",
    profession: "Autônoma",
    badge: "Mantém o ritmo sem desistir",
    quote:
      "Consigo manter 20–30 min por dia. Antes eu largava em duas semanas; agora virou hábito.",
    highlight: "hábito" as const,
  },
  {
    initials: "AD",
    avatarClass: "bg-violet-700",
    fullName: "Aluno do Destravar",
    city: "Fortaleza, CE",
    profession: "Engenheiro",
    badge: "Parou de traduzir tudo na cabeça",
    quote:
      "Em poucas semanas já senti que parava de traduzir tudo na cabeça. Hoje eu falo, mesmo errando.",
    highlight: "falo" as const,
  },
] as const

/**
 * Depoimentos em vídeo: em `youtube` pode ser só o ID (11 caracteres) ou a
 * URL completa do YouTube — veja `toYoutubeVideoId` em `@/lib/youtube`.
 */
export const testimonialEntries = [
  {
    youtube: "https://www.youtube.com/watch?v=uKt3mOotdOM&t=6s",
    title: "Depoimento em vídeo 1",
    quote:
      "“Orgulho demais desse feedback que a mamãe dela postou.”",
  },
  {
    youtube: "https://www.youtube.com/watch?v=z55zQKwDQ84&t=2s",
    title: "Depoimento em vídeo 2",
    quote:
      "“Era pra ser apenas uma selfie, mais recebemos o primeiro feedback da semana.”",
  },
  {
    youtube: "https://www.youtube.com/watch?v=flsi0su4GgE",
    title: "Depoimento em vídeo 3",
    quote: "“Olhem a postura espetacular dos meus alunos que começaram apenas há duas semanas.”",
  },
  {
    youtube: "https://www.youtube.com/watch?v=wp5Ky7YjOG4",
    title: "Depoimento em vídeo 4",
    quote:
      "“Se ele me ensinou, ele ensina pra qualquer pessoa.”",
  },
] as const

export const faqItems = [
  {
    question: "Funciona para iniciantes?",
    answer:
      "Sim. O método te guia desde o básico com passos claros. O que importa é constância e seguir o plano — não ter vivido fora do Brasil.",
  },
  {
    question: "Preciso saber inglês?",
    answer:
      "Não precisa chegar “pronto”. Se você já estudou um pouco, ótimo; se não, também serve. O foco é destravar fala e entendimento na prática, no seu nível.",
  },
  {
    question: "Como acesso?",
    answer:
      "Depois da compra você recebe acesso imediato ao conteúdo online (aulas, jogos e exercícios). Tudo no mesmo lugar, pra estudar quando quiser.",
  },
  {
    question: "Tem garantia?",
    answer:
      "Sim: 7 dias de garantia total. Se não fizer sentido pra você nesse período, seguimos o que a lei e o regulamento preveem.",
  },
] as const
