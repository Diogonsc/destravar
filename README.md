# Destravar

Landing page de alta conversão para o produto digital **Destravar** — inglês com foco em conversação real, identificação com a dor do aluno e CTAs claros.

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Stack](#stack)
- [Pré-requisitos](#pré-requisitos)
- [Como rodar localmente](#como-rodar-localmente)
- [Scripts disponíveis](#scripts-disponíveis)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Conteúdo e integrações](#conteúdo-e-integrações)
- [Build e deploy](#build-e-deploy)
- [Licença](#licença)

## Sobre o projeto

Interface **responsiva (mobile-first)**, tipografia e cores alinhadas à identidade (azul `#0F2A44`, laranja `#FF5C00`), seções componentizadas (hero, dores, metodologia, prova social, preço, FAQ, etc.) e copy voltada à **conversão**, em linguagem simples e direta.

## Stack

| Tecnologia | Uso |
|------------|-----|
| [React 19](https://react.dev/) | UI |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem |
| [Vite 8](https://vite.dev/) | Build e dev server |
| [Tailwind CSS v4](https://tailwindcss.com/) + `@tailwindcss/vite` | Estilos |
| [shadcn/ui](https://ui.shadcn.com/) (Radix + CVA) | Button, Card, Accordion |
| [Lucide React](https://lucide.dev/) / react-icons | Ícones |
| [Geist](https://vercel.com/font) + Google Fonts (Manrope, Bebas Neue, Playfair) | Tipografia |

## Pré-requisitos

- **Node.js** 20+ (recomendado LTS)
- **npm** 10+ (ou compatível)

## Como rodar localmente

```bash
git clone https://github.com/Diogonsc/destravar.git
cd destravar
npm install
npm run dev
```

Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Typecheck (`tsc -b`) + build de produção (`vite build`) → pasta `dist/` |
| `npm run preview` | Preview local do build de produção |
| `npm run lint` | ESLint no projeto |

## Estrutura de pastas

```
src/
├── components/       # UI reutilizável (VideoCard, PricingCard, Footer, ui/* …)
├── sections/         # Blocos da landing (Hero, FAQ, Pricing, …)
├── pages/            # LandingPage e composição das seções
├── lib/              # Utilitários (cn, dados da landing, YouTube)
├── App.tsx
├── main.tsx
└── index.css         # Tailwind + tokens de tema (@theme)
```

Alias de import: `@/` → `src/` (ver `vite.config.ts` e `tsconfig.app.json`).

## Conteúdo e integrações

- **Copy e listas** centralizadas em `src/lib/landing-data.ts` (fácil de ajustar sem mexer em layout).
- **YouTube**: IDs ou URLs em `landing-data` / `toYoutubeVideoId` em `src/lib/youtube.ts`; hero com `startSeconds` opcional no `VideoCard`.
- **Imagens de depoimento**: thumbnails via API pública do YouTube (`img.youtube.com`).

Não há variáveis de ambiente obrigatórias para desenvolvimento local.

## Build e deploy

Geração de assets estáticos:

```bash
npm run build
```

A saída fica em **`dist/`**. Hospede em qualquer CDN ou static host (Vercel, Netlify, Cloudflare Pages, S3+CloudFront, etc.) apontando o **build command** para `npm run build` e o **publish directory** para `dist`.

## Licença

Este repositório é **privado** / uso do projeto Destravar. Todos os direitos reservados.

---

**Repositório:** [github.com/Diogonsc/destravar](https://github.com/Diogonsc/destravar)
