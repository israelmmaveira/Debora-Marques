export type Accent = 'blue' | 'green' | 'red' | 'yellow'
export type DesignCategory = 'id-visual' | 'producao'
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
  location?: string
  description?: string
  bullets?: string[]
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
  /** Exibe o adesivo gráfico por cima da imagem de capa. */
  showSticker?: boolean
}

export interface DesignCaseStudy {
  title: string
  subtitle: string
  description: string
  galleryUrl: string
  galleryAlt: string
}

export interface DesignProject {
  id: number
  title: string
  slug: string
  category: DesignCategory
  tag: string
  year: string
  /** Período exibido no selo da capa (ex.: "2022 - 2026"). */
  coverPeriod: string
  /** Imagem de fundo da capa, aplicada em 20% de opacidade sobre a paleta. */
  coverUrl: string | null
  cover: ProjectCover
  description: string
  deliverables: string[]
  caseStudy: DesignCaseStudy
}

export interface PreviewFrame {
  /** Proporção da moldura, no formato aceito por `aspect-ratio`. */
  aspect: string
  /** Área da tela dentro da moldura. */
  screen: {
    left: string
    top: string
    width: string
    height: string
    radius: string
  }
}

export interface VideoItem {
  id: number
  title: string
  duration: string
  thumbUrl: string
  /** Cole aqui a URL do YouTube, Vimeo ou um arquivo .mp4. `null` mostra o preview animado. */
  videoUrl: string | null
  /** Vídeo curto, mudo e em loop exibido diretamente no mockup do card. */
  previewVideoUrl?: string | null
  /** Moldura com a tela transparente, sobreposta ao preview em vídeo. */
  previewFrameUrl?: string | null
  /** Poster exibido antes do preview em vídeo carregar. */
  previewPosterUrl?: string | null
  /** Proporção e área da tela da moldura usada no preview. */
  previewFrame?: PreviewFrame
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
  bio: 'designer, social media e videomaker mobile em busca de transformar marcas através do digital.',
  availability: 'Disponível para projetos',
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
    { value: '100+', label: 'criativos entregues', accent: 'red' },
    { value: '20+', label: 'Marcas atendidas', accent: 'green' },
  ],
}

export const specialties: Specialty[] = [
  {
    title: 'Conteúdo Mobile',
    description: 'Captação e edição de vídeos com o tom da sua marca.',
    accent: 'red',
    icon: 'video',
  },
  {
    title: 'Design Gráfico',
    description:
      'Desdobramentos de marca, diagramação e peças gráficas que conversam com sua identidade.',
    accent: 'blue',
    icon: 'palette',
  },
  {
    title: 'Produção de conteúdo',
    description:
      'Análise, planejamento, calendário editorial, criação de textos adaptados a cada canal de comunicação e agendamento de publicações em diferentes plataformas.',
    accent: 'yellow',
    icon: 'motion',
  },
  {
    title: 'Identidade Visual',
    description: 'Identidades que dão forma à sua marca.',
    accent: 'green',
    icon: 'ui',
  },
]

export const experience: Experience[] = [
  {
    period: '2024 — 2026',
    role: 'Social Media',
    company: 'Samba da Meia Noite',
    bullets: [
      'Planejamento estratégico e calendário editorial para projeto cultural e musical.',
      'Criação e produção de conteúdos para Instagram, incluindo campanhas, eventos e projetos musicais.',
      'Criação de legendas e textos alinhados à identidade do projeto.',
      'Produção de peças gráficas, captação e edição de vídeos.',
      'Agendamento, acompanhamento do perfil e organização da comunicação com o público.',
    ],
    accent: 'blue',
  },
  {
    period: '2025',
    role: 'Social Media / Designer',
    company: 'Metá Documentário',
    bullets: [
      'Desenvolvimento de identidade visual e estratégia para Instagram.',
      'Planejamento de calendário, criação de legendas e peças gráficas.',
      'Publicação e acompanhamento do perfil.',
    ],
    accent: 'green',
  },
  {
    period: '2023 — 2024',
    role: 'Social Media / Designer',
    company: 'Projetos culturais para leis de incentivo',
    bullets: [
      'Comunicação digital para os projetos ‘Escola de Sambadeiras’, ‘Eu Sou de Minas Gerais’, ‘Metá Documentário’, ‘Oyo os Itans na Atualidade’, ‘Rio de Encruzilhadas’ e outros projetos culturais.',
      'Planejamento de conteúdo, calendários editoriais, peças e legendas de acordo com o plano de comunicação de cada projeto.',
      'Atuação na comunicação de projetos vinculados a leis de incentivo, com adequação dos conteúdos e peças às contrapartidas de divulgação, aplicação de logomarcas e chancelas exigidas, regras de acessibilidade, além do cumprimento das demais exigências e autorizações previstas para cada projeto.',
    ],
    accent: 'yellow',
  },
  {
    period: '2023',
    role: 'Social Media',
    company: 'Grupo Teresa',
    bullets: [
      'Acompanhamento de insights e desempenho do perfil.',
      'Estratégia para Instagram e planejamento de conteúdo.',
      'Criação de calendário de postagens, legendas e peças para redes sociais.',
      'Relatório de desempenho.',
    ],
    accent: 'red',
  },
  {
    period: '2022',
    role: 'Social Media',
    company: 'Agência Orquestra',
    location: 'Brasil + Chile | Remoto',
    bullets: [
      'Planejamento, pesquisa de tendências e criação de conteúdo para diferentes segmentos.',
      'Atuação na comunicação do próprio perfil da agência e de clientes dos segmentos de clínica odontológica, saúde animal, buffet de festas, cerimônias de formatura e gestão financeira.',
      'Criação de calendários editoriais e textos para rede social.',
      'Agendamento e organização de publicações com Meta Business Suite.',
    ],
    accent: 'blue',
  },
  {
    period: '2022',
    role: 'ADM Instagram',
    company: 'BBB 2022',
    location: 'Natália Deodato',
    bullets: ['Administração do perfil da participante do BBB Natália Deodato.'],
    accent: 'green',
  },
  {
    period: '2020, 2021, 2022',
    role: 'Criação de identidade visual',
    company: 'Freelancer',
    accent: 'yellow',
  },
  {
    period: 'Set. 2020 — Out. 2021',
    role: 'Social Media',
    company: 'Agência Digital Experience',
    location: 'Belo Horizonte',
    bullets: [
      'Planejamento, criação e agendamento de conteúdos para diferentes nichos e objetivos de negócio.',
      'Atuação na comunicação dos próprios perfis da agência no Instagram, LinkedIn e Facebook, também nos perfis de clientes dos segmentos de ótica, proteção veicular e consultoria tributária.',
      'Pesquisa de tendências, definição de pautas, criação de peças gráficas e edição de vídeos para redes sociais.',
      'Gestão e otimização de presença local por meio do Google Meu Negócio (atual Perfil da Empresa no Google).',
      'Geração de relatórios e acompanhamento de resultados.',
      'Configuração de e-mail marketing com RD Station, apoio com SEO e diagramação de textos para blog com WordPress.',
    ],
    accent: 'red',
  },
]

export const education: Education[] = [
  {
    period: 'Em curso',
    title: 'Design de produto',
    school: 'UNA',
  },
]

export const tools: string[] = [
  'Meta Business Suite',
  'Mlabs',
  'Canva',
  'CapCut',
  'Inshot',
  'Trello',
  'Monday',
  'Premiere Pro',
  'After Effects',
  'DaVinci Resolve',
  'Lightroom',
  'Photoshop',
  'Illustrator',
  'Figma',
]

export interface Certification {
  title: string
  issuer: string
  inProgress?: boolean
}

export const certifications: Certification[] = [
  { title: 'Design na empresa', issuer: 'Sebrae' },
  { title: 'Curso Marketing Digital', issuer: 'Sebrae' },
  { title: 'Curso SEO básico', issuer: 'Mirago Marketing Digital' },
  { title: 'Curso Copywriting', issuer: 'Rock University' },
  { title: 'IA + UX', issuer: 'UX Unicórnio', inProgress: true },
  {
    title: 'Comunicação inclusiva para sociedade e negócios',
    issuer: 'EBAC',
  },
  { title: 'Curso Figma', issuer: 'Felipe Santana' },
]

export const designCategories: { value: DesignCategory | 'todos'; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'id-visual', label: 'ID Visual' },
  { value: 'producao', label: 'Produção de conteúdo' },
]

export const designProjects: DesignProject[] = [
  {
    id: 1,
    title: 'Ancestrar — Conteúdo',
    slug: 'ancestrar',
    category: 'producao',
    tag: 'Produção de conteúdo',
    year: '2026',
    coverPeriod: '2022 - 2026',
    coverUrl: '/projects/ancestrar-cover.webp',
    cover: { accent: 'blue', sticker: 'lips', label: 'Ancestrar' },
    description:
      'Criação de conteúdo para marca de joias autorais, unindo fotografia de produto, design e um feed com assinatura própria.',
    deliverables: ['Conteúdo para redes', 'Fotografia de produto', 'Design gráfico', 'Feed'],
    caseStudy: {
      title: 'Ancestrar',
      subtitle: 'Design, edição, bastidores e experimentos de formato.',
      description: 'Do ancestral ao moderno: loja de acessórios de terreiro.',
      galleryUrl: '/projects/ancestrar-gallery.webp',
      galleryAlt:
        'Galeria do projeto Ancestrar com peças de conteúdo para redes sociais',
    },
  },
  {
    id: 2,
    title: 'Projeto Samba da Meia Noite — Conteúdo',
    slug: 'samba-da-meia-noite',
    category: 'producao',
    tag: 'Produção de conteúdo',
    year: '2025',
    coverPeriod: '2022',
    coverUrl: '/projects/samba-cover.webp',
    cover: { accent: 'yellow', sticker: 'sun', label: 'Samba', showSticker: true },
    description:
      'Produção de conteúdo para o projeto cultural, com cobertura de rodas, criação de peças gráficas para projetos de lei de incentivo.',
    deliverables: [
      'Cobertura de eventos',
      'Peças gráficas',
      'Conteúdo para redes',
      'Projetos de lei de incentivo',
    ],
    caseStudy: {
      title: 'Samba da Meia Noite',
      subtitle: 'Criação de conteúdo para o Instagram.',
      description:
        'Grupo de samba de roda de Belo Horizonte que, desde 2012, promove cultura preta, popular e acessível.',
      galleryUrl: '/projects/samba-gallery.webp',
      galleryAlt:
        'Galeria do projeto Samba da Meia Noite com cartazes e peças para redes sociais',
    },
  },
  {
    id: 3,
    title: 'Metá Documentário - Identidade Visual',
    slug: 'meta-documentario',
    category: 'id-visual',
    tag: 'ID Visual',
    year: '2025',
    coverPeriod: '2025 - 2026',
    coverUrl: '/projects/meta-cover.webp',
    cover: { accent: 'green', sticker: 'flower', label: 'Metá' },
    description:
      'Desenvolvimento de identidade visual para projeto de criação documental sobre pessoas dissidentes de gênero nas religiões de matriz africana.',
    deliverables: ['Identidade visual', 'Direção de arte', 'Aplicações', 'Manual de marca'],
    caseStudy: {
      title: 'Metá Documentário',
      subtitle: 'Produção de conteúdo e identidade visual.',
      description:
        'Roteiro para documentário sobre pessoas dissidentes de gênero nas religiões de matriz africana. Pessoas LGBTQIAPN+, especialmente pessoas trans.',
      galleryUrl: '/projects/meta-gallery.webp',
      galleryAlt:
        'Galeria do projeto Metá Documentário com identidade visual e posts para redes sociais',
    },
  },
  {
    id: 4,
    title: 'Psicanalista Dr. Luis Stoppiello - Identidade Visual',
    slug: 'dr-luis-stoppiello',
    category: 'id-visual',
    tag: 'ID Visual',
    year: '2025',
    coverPeriod: '2025 - 2026',
    coverUrl: '/projects/dr-luis-cover.webp',
    cover: { accent: 'red', sticker: 'lips', label: 'Dr. Luis Stoppiello' },
    description: 'Projeto de identidade visual para psicanalista argentino.',
    deliverables: ['Identidade visual', 'Logo', 'Aplicações', 'Manual de marca'],
    caseStudy: {
      title: 'Dr. Luis Stoppiello',
      subtitle: 'Produção de conteúdo e identidade visual.',
      description: 'Projeto de identidade visual para psicanalista argentino.',
      galleryUrl: '/projects/dr-luis-gallery.webp',
      galleryAlt:
        'Galeria do projeto Dr. Luis Stoppiello com identidade visual e aplicações da marca',
    },
  },
  {
    id: 5,
    title: 'Projeto Viva Música - Identidade Visual',
    slug: 'viva-musica',
    category: 'id-visual',
    tag: 'ID Visual',
    year: '2026',
    coverPeriod: '2022',
    coverUrl: '/projects/viva-cover.webp',
    cover: { accent: 'yellow', sticker: 'eye', label: 'Viva Música' },
    description:
      'Criação de identidade visual e peças gráficas para projeto de show musical e sonorização.',
    deliverables: ['Identidade visual', 'Peças gráficas', 'Aplicações', 'Comunicação do projeto'],
    caseStudy: {
      title: 'Projeto Viva Música',
      subtitle: 'Criação de conteúdo para o Instagram.',
      description: 'Aulas de percussão, shows e serviços de sonorização.',
      galleryUrl: '/projects/viva-gallery.webp',
      galleryAlt:
        'Galeria do projeto Viva Música com posts e peças de conteúdo para redes sociais',
    },
  },
  {
    id: 6,
    title: 'Agência Digital Experience — Conteúdo',
    slug: 'agencia-digital-experience',
    category: 'producao',
    tag: 'Produção de conteúdo',
    year: '2024',
    coverPeriod: '2020 - 2021',
    coverUrl: '/projects/agencia-cover.webp',
    cover: {
      accent: 'blue',
      sticker: 'flower',
      label: 'Agência Digital Ex.',
      showSticker: true,
    },
    description: 'Produção de conteúdo para agência de marketing digital.',
    deliverables: ['Planejamento', 'Calendário editorial', 'Design gráfico', 'Edição de vídeo'],
    caseStudy: {
      title: 'Agência Digital Experience',
      subtitle: 'Produção de conteúdo como designer e social media.',
      description: 'Conduzida para diversos clientes de diferentes nichos.',
      galleryUrl: '/projects/agencia-gallery.webp',
      galleryAlt:
        'Galeria do projeto Agência Digital Experience com posts e peças para redes sociais',
    },
  },
]

const frameAncestrar: PreviewFrame = {
  aspect: '527 / 1101',
  screen: {
    left: '5.1%',
    top: '3.6%',
    width: '89.8%',
    height: '92.8%',
    radius: '9.5% / 4.75%',
  },
}

const frameSamba: PreviewFrame = {
  aspect: '527 / 1117',
  screen: {
    left: '5.1%',
    top: '5.0%',
    width: '89.8%',
    height: '91.5%',
    radius: '9.5% / 4.75%',
  },
}

const frameDiversos: PreviewFrame = {
  aspect: '782 / 1527',
  screen: {
    left: '6.9%',
    top: '4.0%',
    width: '86.2%',
    height: '92.0%',
    radius: '9.5% / 4.75%',
  },
}

const frameRuda: PreviewFrame = {
  aspect: '527 / 1101',
  screen: {
    left: '5.1%',
    top: '3.6%',
    width: '89.8%',
    height: '92.8%',
    radius: '9.5% / 4.75%',
  },
}

export const showreel: VideoProject = {
  id: 0,
  title: 'Showreel 2026',
  duration: '00:26',
  category: 'Direção / Conteúdo / Edição',
  thumbUrl: '/reels/showreel-poster.webp',
  videoUrl: '/reels/showreel.mp4',
  previewVideoUrl: '/reels/showreel-preview.mp4',
  description:
    'Seleção de direção, captação e edição: produtos, cultura, bastidores e conteúdo mobile.',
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
        duration: '00:14',
        thumbUrl: '/reels/ancestrar-1.webp',
        videoUrl: '/reels/ancestrar-1.mp4',
        previewVideoUrl: '/reels/ancestrar-1-preview.mp4',
        previewFrameUrl: '/reels/ancestrar-frame.webp',
        previewPosterUrl: '/reels/ancestrar-1-poster.webp',
        previewFrame: frameAncestrar,
        description:
          'Abertura de caixa com foco em textura, brilho e expectativa. Conteúdo de produto para feed e stories.',
      },
      {
        id: 102,
        title: 'Detalhes que vendem',
        duration: '00:16',
        thumbUrl: '/reels/ancestrar-2.webp',
        videoUrl: '/reels/ancestrar-2.mp4',
        previewVideoUrl: '/reels/ancestrar-2-preview.mp4',
        previewFrameUrl: '/reels/ancestrar-frame.webp',
        previewPosterUrl: '/reels/ancestrar-2-poster.webp',
        previewFrame: frameAncestrar,
        description:
          'Close-ups de pingentes e acabamentos com movimento suave de câmera e som ambiente.',
      },
      {
        id: 103,
        title: 'Still em movimento',
        duration: '00:14',
        thumbUrl: '/reels/ancestrar-3.webp',
        videoUrl: '/reels/ancestrar-3.mp4',
        previewVideoUrl: '/reels/ancestrar-3-preview.mp4',
        previewFrameUrl: '/reels/ancestrar-frame.webp',
        previewPosterUrl: '/reels/ancestrar-3-poster.webp',
        previewFrame: frameAncestrar,
        description:
          'Composição de produto em still com transições e tipografia mínima para destacar a peça.',
      },
      {
        id: 104,
        title: 'Prova social',
        duration: '00:20',
        thumbUrl: '/reels/ancestrar-4.webp',
        videoUrl: '/reels/ancestrar-4.mp4',
        previewVideoUrl: '/reels/ancestrar-4-preview.mp4',
        previewFrameUrl: '/reels/ancestrar-frame.webp',
        previewPosterUrl: '/reels/ancestrar-4-poster.webp',
        previewFrame: frameAncestrar,
        description:
          'Reel de depoimento e lifestyle mostrando a joia no corpo e no dia a dia.',
      },
    ],
  },
  {
    id: 'samba',
    title: 'Samba da Meia Noite',
    subtitle: 'Conteúdo cultural para o Instagram.',
    description: 'Cobertura de rodas, ensaios e encontros. Cultura vivida, não posada.',
    background: 'yellow',
    reels: [
      {
        id: 201,
        title: 'Roda de samba',
        duration: '00:48',
        thumbUrl: '/reels/samba-1.webp',
        videoUrl: '/reels/samba-1.mp4',
        previewVideoUrl: '/reels/samba-1-preview.mp4',
        previewFrameUrl: '/reels/samba-frame.webp',
        previewPosterUrl: '/reels/samba-1-poster.webp',
        previewFrame: frameSamba,
        description:
          'Registro da roda com planos abertos e closes no couro, na dança e na plateia.',
      },
      {
        id: 202,
        title: 'Ensaio aberto',
        duration: '00:19',
        thumbUrl: '/reels/samba-2.webp',
        videoUrl: '/reels/samba-2.mp4',
        previewVideoUrl: '/reels/samba-2-preview.mp4',
        previewFrameUrl: '/reels/samba-frame.webp',
        previewPosterUrl: '/reels/samba-2-poster.webp',
        previewFrame: frameSamba,
        description:
          'Bastidores do ensaio com cortes no tempo da música e legendas para redes.',
      },
      {
        id: 203,
        title: 'Bastidores',
        duration: '00:18',
        thumbUrl: '/reels/samba-3.webp',
        videoUrl: '/reels/samba-3.mp4',
        previewVideoUrl: '/reels/samba-3-preview.mp4',
        previewFrameUrl: '/reels/samba-frame.webp',
        previewPosterUrl: '/reels/samba-3-poster.webp',
        previewFrame: frameSamba,
        description:
          'Making of leve e humano, mostrando o encontro antes de virar festa.',
      },
      {
        id: 204,
        title: 'Convite',
        duration: '00:24',
        thumbUrl: '/reels/samba-4.webp',
        videoUrl: '/reels/samba-4.mp4',
        previewVideoUrl: '/reels/samba-4-preview.mp4',
        previewFrameUrl: '/reels/samba-frame.webp',
        previewPosterUrl: '/reels/samba-4-poster.webp',
        previewFrame: frameSamba,
        description:
          'Peça vertical de convite com direção de arte inspirada na identidade do projeto.',
      },
    ],
  },
  {
    id: 'ruda',
    title: 'Rudá Gonçalves',
    subtitle: 'Cobertura de oficina e conteúdo para o Instagram.',
    description:
      'Documentário curto de oficina e eventos: aprendizado, comunidade e movimento. Conteúdo que mostra o processo, não só o resultado.',
    background: 'green',
    reels: [
      {
        id: 301,
        title: 'Oficina',
        duration: '00:13',
        thumbUrl: '/reels/ruda-1.webp',
        videoUrl: '/reels/ruda-1.mp4',
        previewVideoUrl: '/reels/ruda-1-preview.mp4',
        previewFrameUrl: '/reels/ruda-1-frame.webp',
        previewPosterUrl: '/reels/ruda-1-poster.webp',
        previewFrame: frameRuda,
        description:
          'Registro da oficina com depoimentos, planos de detalhe e som ambiente.',
      },
      {
        id: 302,
        title: 'Cobertura',
        duration: '00:07',
        thumbUrl: '/reels/ruda-2.webp',
        videoUrl: '/reels/ruda-2.mp4',
        previewVideoUrl: '/reels/ruda-2-preview.mp4',
        previewFrameUrl: '/reels/ruda-2-frame.webp',
        previewPosterUrl: '/reels/ruda-2-poster.webp',
        previewFrame: frameRuda,
        description:
          'Cobertura de evento com câmera na mão, cortes rápidos e energia de rua.',
      },
      {
        id: 303,
        title: 'Cartaz',
        duration: '01:25',
        thumbUrl: '/reels/ruda-3.webp',
        videoUrl: '/reels/ruda-3.mp4',
        previewVideoUrl: '/reels/ruda-3-preview.mp4',
        previewFrameUrl: '/reels/ruda-3-frame.webp',
        previewPosterUrl: '/reels/ruda-3-poster.webp',
        previewFrame: frameRuda,
        description:
          'Motion de cartaz e informações do evento, com tipografia cinética.',
      },
      {
        id: 304,
        title: 'Depoimento',
        duration: '01:36',
        thumbUrl: '/reels/ruda-4.webp',
        videoUrl: '/reels/ruda-4.mp4',
        previewVideoUrl: '/reels/ruda-4-preview.mp4',
        previewFrameUrl: '/reels/ruda-4-frame.webp',
        previewPosterUrl: '/reels/ruda-4-poster.webp',
        previewFrame: frameRuda,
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
        title: 'Workshop de comunicação',
        duration: '01:39',
        thumbUrl: '/reels/diversos-1.webp',
        videoUrl: '/reels/diversos-1.mp4',
        previewVideoUrl: '/reels/diversos-1-preview.mp4',
        previewFrameUrl: '/reels/diversos-frame.webp',
        previewPosterUrl: '/reels/diversos-1-poster.webp',
        previewFrame: frameDiversos,
        description:
          'Registro do workshop com dinâmicas, depoimentos e bastidores do processo.',
      },
      {
        id: 402,
        title: 'Atividade cultural',
        duration: '00:26',
        thumbUrl: '/reels/diversos-2.webp',
        videoUrl: '/reels/diversos-2.mp4',
        previewVideoUrl: '/reels/diversos-2-preview.mp4',
        previewFrameUrl: '/reels/diversos-frame.webp',
        previewPosterUrl: '/reels/diversos-2-poster.webp',
        previewFrame: frameDiversos,
        description:
          'Cobertura de atividade cultural com câmera solta, som direto e montagem rítmica.',
      },
    ],
  },
]
