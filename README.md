# Eduardo Bachosky — Portfolio

My personal portfolio, built from scratch with Next.js. It's fully bilingual (English / Brazilian Portuguese) and has a light and a dark "glass" theme.

**🔗 Live: [voronll-portfolio.vercel.app](https://voronll-portfolio.vercel.app)**

[![Portfolio preview](https://voronll-portfolio.vercel.app/en-US/opengraph-image)](https://voronll-portfolio.vercel.app)

## Highlights

- **Internationalization with locale routing.** Every page lives under `/en-US` or `/pt-BR`. A Next.js proxy (formerly middleware) detects the visitor's language from `Accept-Language` and redirects, and a language switcher keeps you on the same page. All copy lives in per-locale JSON message files, so the components never hardcode text.
- **Dark / light theme with a circular reveal.** The theme toggle uses the View Transitions API to expand the new theme from the click position. It falls back to an instant switch when the browser doesn't support it or the user prefers reduced motion.
- **Glassmorphism design system.** Theme colors, glass surfaces and blur values are CSS variables that Tailwind CSS v4 reads through `@theme inline`, so both themes share the same components.
- **Generated social previews.** Each locale gets its own Open Graph image, rendered at build time with `next/og`, plus canonical and `hreflang` alternate links for SEO.
- **Statically generated.** Both locales are prerendered with `generateStaticParams`.

## Tech stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| i18n | [next-intl](https://next-intl.dev) |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) |
| Hosting | Vercel |

## Getting started

Requires Node.js 20.9+.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Project structure

```
app/
  [locale]/              # localized routes: layout, page, OG image
  layout.tsx             # root <html>, font, theme provider
components/
  sections/              # Hero, About (Sobre), Experience, Projects
  ui/                    # GlassCard, Button
i18n/                    # supported locales + request config
messages/                # en-US.json, pt-BR.json — all site copy
proxy.ts                 # locale detection / redirects
```

Each section keeps its content in a typed constant at the top of the file: URLs, tech stack and status, plus translation keys. To add a project, add an entry to `PROJETOS` in `components/sections/Projetos.tsx` and the matching keys in both message files.

## Contact

- LinkedIn: [Eduardo Bachosky](https://www.linkedin.com/in/eduardobachosky/)
- GitHub: [voronll](https://github.com/voronll)
