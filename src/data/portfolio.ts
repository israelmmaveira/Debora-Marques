export type Accent = 'blue' | 'green' | 'red' | 'yellow'
export type DesignCategory = 'branding' | 'ui' | 'campanha'
export type SpecialistIcon = 'palette' | 'video' | 'motion' | 'ui'
export type NavIcon = 'user' | 'resume' | 'design' | 'video'
export type StickerName = 'spiral' | 'eye' | 'sun' | 'flower' | 'lips' | 'pattern'
export type SectorBackground = 'blue' | 'yellow' | 'green' | 'cream'

export interface Metric {
  value: string
  label: string
  accent: Accent
}

export interface Profile {
  name: string
  role: string
  subtitle: string
  city: string
  bio: string
  availability: string
  experienceYears: number
  email: string
  whatsappUrl: string
  whatsappLabel: string
  linkedinUrl: string
  linkedinHandle: string
  cvUrl: string | null
  metrics: Metric[]
}

export interface Specialty {
  title: string
  description: string
  accent: Accent
  icon: SpecialistIcon
}

export interface Experience {
  period: string
  role: string
  company: string
  location: string
  description: string
  accent: Accent
}

export interface Education {
  period: string
  title: string
  school: string
}

export interface ProjectCover {
  accent: Accent
  sticker: StickerName
  label: string
}

export interface DesignProject {
  id: number
  title: string
  category: DesignCategory
  tag: string
  year: string
  /** Se preenchido, substitui a capa gráfica gerada. */
  coverUrl: string | null
  cover: ProjectCover
  description: string
  deliverables: string[]
}

export interface VideoItem {
  id: number
  title: string
  duration: string
  thumbUrl: string
  /** Cole aqui a URL do YouTube, Vimeo ou um arquivo .mp4. `null` mostra o preview animado. */
  videoUrl: string | null
  description: string
}

export interface VideoProject extends VideoItem {
  category: string
}

export interface VideoSector {
  id: string
  title: string
  subtitle: string
  description: string
  background: SectorBackground
  reels: VideoItem[]
}

export interface NavRoute {
  label: string
  shortLabel: string
  to: string
  icon: NavIcon
}

export const navigation: NavRoute[] = [
  { label: 'Sobre Mim', shortLabel: 'Sobre', to: '/', icon: 'user' },
  { label: 'Currículo', shortLabel: 'CV', to: '/curriculo', icon: 'resume' },
  { label: 'Design', shortLabel: 'Design', to: '/design', icon: 'design' },
  { label: 'Videomaker', shortLabel: 'Vídeos', to: '/videomaker', icon: 'video' },
]

export const profile: Profile = {
  name: 'Débora Marques',
  role: 'Videomaker & Designer Visual',
  subtitle: 'Vídeo, conteúdo & direção',
  city: 'Belo Horizonte, MG',
  bio: 'Videomaker e designer visual apaixonada por transformar marcas em narrativas. Capto produtos, cubro cultura e construo conteúdo mobile que prende a atenção do primeiro ao último frame.',
  availability: 'Disponível para projetos & conteúdo',
  experienceYears: 6,
  email: 'debora.marquesrr@gmail.com',
  whatsappUrl:
    'https://wa.me/5531996337971?text=Ol%C3%A1%20D%C3%A9bora!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20conversar.',
  whatsappLabel: '+55 (31) 99633-7971',
  linkedinUrl: 'https://linkedin.com/in/deboramarques',
  linkedinHandle: '/in/deboramarques',
  cvUrl: null,
  metrics: [
    { value: '6+', label: 'Anos criando', accent: 'blue' },
    { value: '140+', label: 'Reels entregues', accent: 'red' },
    { value: '30+', label: 'Marcas atendidas', accent: 'green' },
  ],
}

export const specialties: Specialty[] = [
  {
    title: 'Conteúdo Mobile',
    description:
      'Reels e stories com cortes rítmicos, tipografia em movimento e narrativa pensada para o feed.',
    accent: 'red',
    icon: 'video',
  },
  {
    title: 'Direção & Captação',
    description:
      'Direção de cena, luz e câmera para produtos, cultura, bastidores e coberturas de evento.',
    accent: 'blue',
    icon: 'palette',
  },
  {
    title: 'Edição & Motion',
    description:
      'Montagem, color grading, sound design e motion graphics com acabamento cinematográfico.',
    accent: 'yellow',
    icon: 'motion',
  },
  {
    title: 'Identidade Visual',
    description:
      'Sistemas de marca, direção de arte e peças gráficas que conversam com o audiovisual.',
    accent: 'green',
    icon: 'ui',
  },
]

export const experience: Experience[] = [
  {
    period: '2023 — Atual',
    role: 'Videomaker & Criadora de Conteúdo',
    company: 'Estúdio Autoral',
    location: 'Belo Horizonte / Remoto',
    description:
      'Direção, captação e edição de conteúdo para marcas de moda, joalheria, cultura e lifestyle. Do roteiro ao corte final para Instagram, TikTok e campanhas.',
    accent: 'blue',
  },
  {
    period: '2021 — 2023',
    role: 'Designer Visual & Social Media',
    company: 'Agência Pulso',
    location: 'Remoto',
    description:
      'Criação de identidades, kits de campanha e conteúdo audiovisual para contas nacionais. Integração entre direção de arte e performance nas redes.',
    accent: 'green',
  },
  {
    period: '2019 — 2021',
    role: 'Assistente de Audiovisual',
    company: 'Produtora Lente Viva',
    location: 'Belo Horizonte',
    description:
      'Apoio em captação, iluminação, edição e pós-produção de videoclipes, documentários e eventos corporativos.',
    accent: 'red',
  },
]

export const education: Education[] = [
  {
    period: '2020 — 2022',
    title: 'Pós em Direção de Arte & Audiovisual',
    school: 'PUC Minas',
  },
  {
    period: '2016 — 2020',
    title: 'Bacharelado em Comunicação Social',
    school: 'UFMG',
  },
]

export const tools: string[] = [
  'CapCut',
  'Premiere Pro',
  'After Effects',
  'DaVinci Resolve',
  'Lightroom',
  'Photoshop',
  'Illustrator',
  'Figma',
]

export const designCategories: { value: DesignCategory | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'branding', label: 'Branding' },
  { value: 'ui', label: 'UI / Web' },
  { value: 'campanha', label: 'Campanhas' },
]

export const designProjects: DesignProject[] = [
  {
    id: 1,
    title: 'Ancestrar — Identidade & Conteúdo',
    category: 'branding',
    tag: 'Branding',
    year: '2026',
    coverUrl: null,
    cover: { accent: 'blue', sticker: 'lips', label: 'Ancestrar' },
    description:
      'Identidade visual e direção de conteúdo para marca de joias autorais, unindo fotografia de produto, embalagem e um feed com assinatura própria.',
    deliverables: ['Identidade visual', 'Direção de arte', 'Fotografia de produto', 'Kit social'],
  },
  {
    id: 2,
    title: 'Samba da Meia Noite — Campanha',
    category: 'campanha',
    tag: 'Campanha',
    year: '2025',
    coverUrl: null,
    cover: { accent: 'yellow', sticker: 'sun', label: 'Samba' },
    description:
      'Campanha de comunicação para o projeto cultural, com cobertura de rodas, cortes verticais e peças gráficas de alta energia.',
    deliverables: ['Key visual', 'Cobertura de evento', 'Reels', 'Cartazes'],
  },
  {
    id: 3,
    title: 'Rudá Breaker — Cobertura & Social',
    category: 'campanha',
    tag: 'Conteúdo',
    year: '2025',
    coverUrl: null,
    cover: { accent: 'green', sticker: 'flower', label: 'Rudá' },
    description:
      'Cobertura audiovisual de oficina e eventos, transformada em série de conteúdos documentais para as redes do projeto.',
    deliverables: ['Direção de cena', 'Captação', 'Edição', 'Pacote social'],
  },
  {
    id: 4,
    title: 'Lumina Coffee — Packaging',
    category: 'branding',
    tag: 'Branding',
    year: '2025',
    coverUrl: null,
    cover: { accent: 'red', sticker: 'lips', label: 'Lumina' },
    description:
      'Embalagens e selos ilustrados para torrefação artesanal, com acabamento gráfico maximalista e leitura de prateleira.',
    deliverables: ['Rótulos', 'Embalagens', 'Ilustração', 'Mockups'],
  },
  {
    id: 5,
    title: 'Pulse Studio — Web Experience',
    category: 'ui',
    tag: 'UI / Web',
    year: '2026',
    coverUrl: null,
    cover: { accent: 'yellow', sticker: 'eye', label: 'Pulse' },
    description:
      'Site de alta performance para estúdio de arquitetura, com direção de arte digital, motion de interface e layout responsivo.',
    deliverables: ['Direção de arte', 'UI responsiva', 'Motion', 'Front-end'],
  },
  {
    id: 6,
    title: 'Corrida Urbana BH — Key Visual',
    category: 'campanha',
    tag: 'Campanha',
    year: '2024',
    coverUrl: null,
    cover: { accent: 'blue', sticker: 'flower', label: 'Corrida' },
    description:
      'Identidade de evento esportivo com kit de corrida, medalhas e peças de alto impacto para rua e redes sociais.',
    deliverables: ['Key visual', 'Kit de evento', 'Medalhas', 'OOH e social'],
  },
]

export const showreel: VideoProject = {
  id: 0,
  title: 'Showreel 2026',
  duration: '01:32',
  category: 'Direção / Conteúdo / Motion',
  thumbUrl: '/brand/pattern.webp',
  videoUrl: null,
  description:
    'Compilado de direção, captação e edição: produtos, cultura, bastidores e conteúdo mobile dos últimos anos.',
}

export const videoSectors: VideoSector[] = [
  {
    id: 'ancestrar',
    title: 'Ancestrar',
    subtitle: 'Captação de produtos físicos e conteúdo para o Instagram.',
    description:
      'Joias autorais, embalagens e detalhes que pedem luz, textura e ritmo. Uma série pensada para valorizar o produto sem perder a intimidade da marca.',
    background: 'blue',
    reels: [
      {
        id: 101,
        title: 'Unboxing de joias',
        duration: '00:24',
        thumbUrl: '/reels/ancestrar-1.webp',
        videoUrl: null,
        description:
          'Abertura de caixa com foco em textura, brilho e expectativa. Conteúdo de produto para feed e stories.',
      },
      {
        id: 102,
        title: 'Detalhes que vendem',
        duration: '00:18',
        thumbUrl: '/reels/ancestrar-2.webp',
        videoUrl: null,
        description:
          'Close-ups de pingentes e acabamentos com movimento suave de câmera e som ambiente.',
      },
      {
        id: 103,
        title: 'Still em movimento',
        duration: '00:15',
        thumbUrl: '/reels/ancestrar-3.webp',
        videoUrl: null,
        description:
          'Composição de produto em still com transições e tipografia mínima para destacar a peça.',
      },
      {
        id: 104,
        title: 'Prova social',
        duration: '00:30',
        thumbUrl: '/reels/ancestrar-4.webp',
        videoUrl: null,
        description:
          'Reel de depoimento e lifestyle mostrando a joia no corpo e no dia a dia.',
      },
    ],
  },
  {
    id: 'samba',
    title: 'Samba da Meia Noite',
    subtitle: 'Conteúdo cultural para o Instagram.',
    description:
      'Cobertura de rodas, ensaios e encontros. Câmera solta, som direto e edição que acompanha a batida — cultura vivida, não posada.',
    background: 'yellow',
    reels: [
      {
        id: 201,
        title: 'Roda de samba',
        duration: '00:42',
        thumbUrl: '/reels/samba-1.webp',
        videoUrl: null,
        description:
          'Registro da roda com planos abertos e closes no couro, na dança e na plateia.',
      },
      {
        id: 202,
        title: 'Ensaio aberto',
        duration: '00:28',
        thumbUrl: '/reels/samba-2.webp',
        videoUrl: null,
        description:
          'Bastidores do ensaio com cortes no tempo da música e legendas para redes.',
      },
      {
        id: 203,
        title: 'Bastidores',
        duration: '00:22',
        thumbUrl: '/reels/samba-3.webp',
        videoUrl: null,
        description:
          'Making of leve e humano, mostrando o encontro antes de virar festa.',
      },
      {
        id: 204,
        title: 'Convite',
        duration: '00:16',
        thumbUrl: '/reels/samba-4.webp',
        videoUrl: null,
        description:
          'Peça vertical de convite com direção de arte inspirada na identidade do projeto.',
      },
    ],
  },
  {
    id: 'ruda',
    title: 'Rudá Breaker',
    subtitle: 'Cobertura de oficina e conteúdo para o Instagram.',
    description:
      'Documentário curto de oficina e eventos: aprendizado, comunidade e movimento. Conteúdo que mostra o processo, não só o resultado.',
    background: 'green',
    reels: [
      {
        id: 301,
        title: 'Oficina',
        duration: '00:35',
        thumbUrl: '/reels/ruda-1.webp',
        videoUrl: null,
        description:
          'Registro da oficina com depoimentos, planos de detalhe e som ambiente.',
      },
      {
        id: 302,
        title: 'Cobertura',
        duration: '00:44',
        thumbUrl: '/reels/ruda-2.webp',
        videoUrl: null,
        description:
          'Cobertura de evento com câmera na mão, cortes rápidos e energia de rua.',
      },
      {
        id: 303,
        title: 'Cartaz',
        duration: '00:12',
        thumbUrl: '/reels/ruda-3.webp',
        videoUrl: null,
        description:
          'Motion de cartaz e informações do evento, com tipografia cinética.',
      },
      {
        id: 304,
        title: 'Depoimento',
        duration: '00:26',
        thumbUrl: '/reels/ruda-4.webp',
        videoUrl: null,
        description:
          'Recorte de depoimento com legendas e direção de arte documental.',
      },
    ],
  },
  {
    id: 'diversos',
    title: 'Diversos',
    subtitle: 'Edição, bastidores e experimentos de formato.',
    description:
      'Projetos autorais e encomendas que não cabem em uma só caixa: processos criativos, cortejos, edição e conteúdo de bastidor.',
    background: 'cream',
    reels: [
      {
        id: 401,
        title: '#prensadão EP',
        duration: '00:21',
        thumbUrl: '/reels/diversos-1.webp',
        videoUrl: null,
        description:
          'Bastidor de edição e criação de conteúdo para o EP, com foco no processo e na rotina do estúdio.',
      },
      {
        id: 402,
        title: 'Cortejo',
        duration: '00:38',
        thumbUrl: '/reels/diversos-2.webp',
        videoUrl: null,
        description:
          'Registro de cortejo e manifestação cultural com câmera solta e montagem rítmica.',
      },
    ],
  },
]
