# Alex Rivera — Portfólio (Bento Tech + Ícones 3D)

Portfólio de 4 páginas construído com Vite + React 19 + TypeScript + Tailwind CSS,
seguindo a direção de arte descrita em `../DESING.md`.

## Rodar o projeto

```bash
cd site
npm install
npm run dev
```

Abra o endereço mostrado no terminal (por padrão `http://localhost:5173`).

```bash
npm run build     # TypeScript + build de produção em dist/
npm run preview   # serve o build localmente
npm run lint      # oxlint
```

## Onde editar

Todo o conteúdo está centralizado em **`src/data/portfolio.ts`**:

| Campo | O que muda |
| --- | --- |
| `profile` | nome, cargo, cidade, bio, e-mail, WhatsApp, LinkedIn, métricas, foto |
| `specialties` | os 4 cards de especialidade da home |
| `experience` / `education` / `tools` | currículo |
| `designProjects` | portfólio de design (a capa é a URL em `coverUrl`) |
| `showreel` / `videoProjects` | portfólio de vídeo |

### Vídeos

Em `videoProjects` e `showreel`, preencha `videoUrl` com:

- link do YouTube (`https://youtu.be/ID` ou `https://www.youtube.com/watch?v=ID`)
- link do Vimeo (`https://vimeo.com/ID`)
- URL direta de um `.mp4` / `.webm`

Com `videoUrl: null` o modal mostra um preview ilustrado.

### Currículo em PDF

Coloque o PDF em `public/` (ex.: `public/cv.pdf`) e ajuste:

```ts
cvUrl: '/cv.pdf'
```

O botão "Baixar CV (PDF)" abre o arquivo; sem `cvUrl`, ele apenas exibe o toast.

### Fotos

Troque `profile.portraitUrl` e os `coverUrl`/`thumbUrl` por imagens locais
(ex.: `/fotos/retrato.jpg` dentro de `public/`). As URLs atuais usam o serviço
[placehold.co](https://placehold.co) apenas como placeholder.

## Estrutura

```
src/
  components/   Navbar, MobileNav, ContactModal, ContactBanner, MediaModal,
                Toast, Modal, MaximalistIcon, VideoPlayer, LogoMark...
  context/      UIContext (modal de contato, toast, copiar e-mail)
  data/         portfolio.ts (todo o conteúdo editável)
  lib/          media.ts (conversão de YouTube/Vimeo em embed)
  pages/        Home, Resume, DesignPortfolio, VideoPortfolio
```

## Rotas

| Rota | Página |
| --- | --- |
| `/` | Sobre Mim |
| `/curriculo` | Currículo |
| `/design` | Portfólio de Design |
| `/videomaker` | Portfólio Videomaker |

Como usa `BrowserRouter`, em hospedagem estática é preciso configurar fallback
para `index.html` (SPA rewrite). `npm run dev` e `npm run preview` já fazem isso.
