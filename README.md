# LinksLyzi

Landing page premium no estilo "Linktree Premium" para branding pessoal, criada com foco em conversao, performance e experiencia mobile-first.

## Visao Geral

O projeto foi desenvolvido para a criadora Lyziane Santos, reunindo links estrategicos, presenca visual sofisticada e elementos de marca voltados para os nichos de:

- financiamento imobiliario
- lifestyle
- tecnologia
- desenvolvimento pessoal

A interface segue uma direcao visual dark luxury com glassmorphism, glow dourado sutil, animacoes fluidas e composicao cinematografica para desktop e mobile.

## Stack

- React
- Vite
- TypeScript
- TailwindCSS
- Framer Motion
- GSAP
- Lenis Smooth Scroll
- React Router DOM
- Lucide React
- shadcn/ui pattern

## Principais Recursos

- Hero premium com foto central, glow dourado e animacao de entrada
- Cards de links renderizados dinamicamente por configuracao
- Estrutura reutilizavel para imagens e assets
- Elementos decorativos com floating motion e parallax suave
- Rodape estilo terminal com typing animation
- SEO base com meta tags, Open Graph e favicon
- Layout responsivo com foco em mobile first
- Build pronto para deploy na Vercel

## Estrutura

```txt
src/
  assets/              # SVGs e imagens reutilizaveis
  components/          # Componentes visuais e blocos da landing
  hooks/               # Hooks de animacao e comportamento
  lib/
    links.ts           # Configuracao dos botoes/links
    media.ts           # Centralizacao dos assets visuais
    site.ts            # Dados globais de marca/SEO
  pages/
    home-page.tsx      # Single page principal
```

## Como Rodar

Instale as dependencias:

```bash
npm install
```

Inicie em desenvolvimento:

```bash
npm run dev
```

Gere a build de producao:

```bash
npm run build
```

Visualize a build localmente:

```bash
npm run preview
```

## Personalizacao Rapida

### 1. Alterar links externos

Edite o arquivo `src/lib/links.ts`.

Exemplo:

```ts
export const links = [
  {
    title: "YouTube",
    description: "Assista aos videos",
    url: "https://youtube.com/...",
    icon: Play,
    ariaLabel: "Abrir canal no YouTube",
  },
];
```

### 2. Trocar imagens

Adicione seus arquivos em `src/assets/` e atualize `src/lib/media.ts`.

Exemplo:

```ts
import minhaFoto from "@/assets/minha-foto.webp";

export const mediaAssets = {
  profileImage: minhaFoto,
  showcaseImage: homePreview,
  deviceMockup: phoneOverlay,
} as const;
```

Suporta facilmente imagens como:

- SVG
- PNG
- WEBP
- imagens com transparencia

### 3. Atualizar dados de marca

Edite `src/lib/site.ts` para alterar:

- nome
- subtitulo
- descricao
- URL do projeto

## SEO

As configuracoes iniciais de SEO estao em `index.html`:

- title
- meta description
- keywords
- Open Graph
- Twitter Card
- favicon

## Deploy na Vercel

O projeto esta pronto para deploy com Vite.

Passos:

1. Envie o repositorio para o GitHub.
2. Importe o projeto na Vercel.
3. Use os comandos padrao:

```txt
Build Command: npm run build
Output Directory: dist
```

## Observacoes

- Os links atuais estao com URLs placeholder e devem ser substituidos pelos links reais.
- Os assets visuais atuais servem como base e podem ser trocados pelos materiais finais da marca.
- O build de producao ja foi validado localmente com sucesso.
