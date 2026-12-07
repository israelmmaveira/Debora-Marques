# Débora Marques — Portfólio

Site de portfólio de **Débora Marques** (designer, social media e videomaker mobile),
com estética editorial maximalista, mockups de reels e conteúdo centralizado para edição.

**Site publicado:** https://israelmmaveira.github.io/Debora-Marques/

## Stack

Vite + React 19 + TypeScript + Tailwind CSS + Framer Motion + Lucide.

## Rodar o projeto

```bash
cd portifolio
npm install
npm run dev
```

Abra `http://localhost:5173`.

```bash
npm run build       # TypeScript + build de produção em dist/ (GitHub Pages)
npm run preview     # serve o build localmente
npm run lint        # oxlint
```

## Hospedagem local

Para gerar uma versão de produção na subpasta `site/` e servir em
`http://localhost:8080/`:

```bash
npm run serve:local
```

O `site/` é gerado pelo comando e ignorado pelo Git. A base do build local é `/`,
porque a própria pasta `site/` é a raiz do servidor. Para apenas regerar o build
ou reiniciar o servidor:

```bash
npm run build:local
npm run host:local
```

O servidor local já faz o fallback das rotas do site para `index.html`. Se for
servir o `site/` com Apache, Nginx ou outro servidor, configure o fallback das
rotas para `index.html` e use `site/` como raiz do site.

## Onde editar

Todo o conteúdo está centralizado em **`src/data/portfolio.ts`**:

| Campo | O que muda |
| --- | --- |
| `profile` | nome, cargo, cidade, bio, e-mail, WhatsApp, LinkedIn, métricas |
| `specialties` | os 4 cards de especialidade da home |
| `experience` / `education` / `certifications` / `tools` | currículo |
| `designProjects` | portfólio de design (`coverUrl` é a imagem de capa e `caseStudy` alimenta a página do projeto) |
| `showreel` / `videoSectors` | showreel e reels organizados por setor |

### Vídeos

Em `showreel` e em `videoSectors[].reels[]`, preencha `videoUrl` com:

- link do YouTube (`https://youtu.be/ID` ou `https://www.youtube.com/watch?v=ID`)
- link do Vimeo (`https://vimeo.com/ID`)
- URL direta de um `.mp4` / `.webm`

Com `videoUrl: null`, o modal mostra o preview com o mockup do reel.

Para exibir um vídeo direto no mockup do card (em vez da imagem estática),
preencha também `previewVideoUrl` (arquivo `.mp4`/`.webm`), `previewFrameUrl`
(moldura com a tela transparente) e `previewPosterUrl`.

### Currículo em PDF

Coloque o PDF em `public/` (ex.: `public/cv.pdf`) e ajuste:

```ts
cvUrl: '/cv.pdf'
```

Sem `cvUrl`, o botão exibe um aviso de que o PDF está em breve.

### Imagens

- Elementos gráficos recoloridos: `public/brand/`
- Mockups dos reels: `public/reels/`
- Para trocar uma capa de projeto, use `coverUrl` em `designProjects`.

## Rotas

| Rota | Página |
| --- | --- |
| `/` | Sobre Mim |
| `/curriculo` | Currículo |
| `/design` | Portfólio de Design |
| `/design/:slug` | Estudo de caso do projeto |
| `/videomaker` | Portfólio Videomaker |

## Deploy

O deploy é feito pelo GitHub Actions em `.github/workflows/deploy.yml` a cada push
na `main`. O site é publicado em **GitHub Pages** sob `/Debora-Marques/`:

- `vite.config.ts` aplica `base: '/Debora-Marques/'` somente no build.
- `BrowserRouter` usa `import.meta.env.BASE_URL` como basename.
- O workflow copia `dist/index.html` para `dist/404.html` para o fallback das rotas
  do SPA no GitHub Pages.

## Estrutura

```
src/
  components/   Navbar, MobileNav, ContactModal, ContactBanner, MediaModal,
                Toast, Modal, MaximalistIcon, VideoPlayer, PhoneMockup,
                ProjectCover, GraphicSticker, SectionHeading...
  context/      UIContext (modal de contato, toast, copiar e-mail)
  data/         portfolio.ts (todo o conteúdo editável)
  lib/          media.ts (YouTube/Vimeo) e assets.ts (base do Vite)
  pages/        Home, Resume, DesignPortfolio, VideoPortfolio
```
