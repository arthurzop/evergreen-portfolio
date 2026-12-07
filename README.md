# Evergreen Portfolio

Uma das decisões mais importantes desse portfólio foi tratar ele como produto contínuo, não como vitrine que eu refaço todo ano.

Em vez de montar uma “versão 2026” e aposentar ela depois, a ideia aqui é manter uma base perene: a estrutura fica, e o que cresce é o conteúdo — projetos, textos e experimentos visuais entrando no mesmo lugar.

**No ar:** [arturmedeiros.com.br](https://www.arturmedeiros.com.br)

## O que vive aqui

- **Projects** — estudos de caso e trabalhos aplicados.
- **Writing** — notas, pesquisas e textos sobre design além da interface.
- **Visuals** — peças gráficas soltas: social media, email marketing, design gráfico, etc.
- **About** — contexto, trajetória e contato.

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router) + React 19
- [Velite](https://velite.js.org/) + MDX para conteúdo tipado e versionado no Git
- [Tailwind CSS](https://tailwindcss.com/) v4 + `@tailwindcss/typography`
- [Motion](https://motion.dev/) e [GSAP](https://gsap.com/) para microinterações/animações
- [Lucide](https://lucide.dev/) para ícones
- [Vercel Analytics](https://vercel.com/analytics)
- Deploy na [Vercel](https://vercel.com/)

## Estrutura do conteúdo

O conteúdo fica em pastas autocontidas, com o texto e as mídias do lado:

```text
content/
  projects/
    nome-do-projeto/
      index.mdx
      images/
  writing/
    nome-do-artigo/
      index.mdx
      images/
  visuals/
    nome-da-peca/
      index.mdx
      *.png
```

Os schemas são validados pelo Velite no build (`velite.config.ts`), o que ajuda a manter o formato consistente conforme o acervo cresce.

## Rodando localmente

```bash
npm install
npm run dev
```

O projeto roda em `http://localhost:3000`.

Scripts principais:

```bash
npm run dev      # velite (watch) + next dev
npm run build    # velite --clean + next build
npm run start    # serve a build de produção
```

## Direção

No fim, esse portfólio é menos sobre “mostrar trabalhos” e mais sobre manter um arquivo vivo do que eu estou pensando, estudando e construindo.

---

Desenhado e desenvolvido por [Artur Medeiros](https://www.arturmedeiros.com.br).
