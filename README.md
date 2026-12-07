# Evergreen Portfolio

Portfólio pessoal tratado como produto digital contínuo — um lugar onde projetos, escrita e visuais convivem como partes da mesma prática.

Em vez de refazer o site a cada “versão do ano”, a ideia aqui é manter uma base perene: a estrutura fica, o conteúdo cresce.

**Live:** [arturmedeiros.com.br](https://www.arturmedeiros.com.br)

## O que tem aqui

- **Projects** — estudos de caso e trabalhos aplicados.
- **Writing** — notas, pesquisas e textos sobre design além da interface.
- **Visuals** — peças gráficas soltas (social media, email marketing, design gráfico, etc.).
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

Os schemas são validados pelo Velite no build (`velite.config.ts`), então o conteúdo mantém formato consistente conforme o acervo cresce.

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

Esse portfólio é um arquivo vivo. A evolução acontece por publicação — novos projetos, textos e experimentos entram sem exigir reconstrução do site.

---

Desenhado e desenvolvido por [Artur Medeiros](https://www.arturmedeiros.com.br).
