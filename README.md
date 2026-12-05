# MotionIA: corporate website

*Quality Engineering, powered by AI.*

Corporate website of MotionIA, available in English (default) and French. It is also the foundation of the future MotionIA SaaS platform (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)).

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · lucide-react · ESLint.
No other runtime dependency: internationalization and form validation are implemented in a few typed files.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000 (redirects to /en or /fr based on the browser language)
npm run build    # production build (every public page is prerendered)
npm start        # serves the production build
npm run lint
```

Configuration: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the public URL (canonical URLs, hreflang, Open Graph, sitemap).

## Structure

```
src/
  app/
    (site)/[locale]/          public website, one root layout per language
      page.tsx                Home
      solutions/  how-it-works/  technology/  about/
      contact/  request-an-assessment/  privacy/
      og/route.tsx            Open Graph image per language (/en/og, /fr/og)
      not-found.tsx, [...rest]/   localized 404
    sitemap.ts, robots.ts
    globals.css               design tokens (Tailwind @theme)
  proxy.ts                    redirects URLs without a language to /en or /fr
  i18n/
    config.ts                 supported locales
    dictionaries/en.ts        reference dictionary: defines the Dictionary type
    dictionaries/fr.ts        typed against it: a missing key fails the build
  components/
    ui/                       Button, Container, Section, Badge, IconTile
    layout/                   Header, Footer, MobileNav, LanguageSwitcher, Logo
    sections/                 page sections (hero, workflow, solutions, timeline…)
    forms/                    fields, contact and assessment forms
  lib/
    routes.ts                 page paths and href() helper
    seo.ts                    metadata: canonical, hreflang, Open Graph
    forms/                    validation, schemas, placeholder submit handler
docs/ARCHITECTURE.md          decisions and future SaaS preparation
```

## Content

- All copy lives in `src/i18n/dictionaries/`. Edit `en.ts` first; TypeScript then lists what is missing in `fr.ts`.
- To add a language, add it to `src/i18n/config.ts` and create its dictionary. Routes, the sitemap and the language selector follow automatically.
- Content rules: no invented customer names, testimonials, case studies, certifications or statistics. Technologies are shown as text badges, never as logos implying a partnership.

## Forms

The contact and assessment forms are validated in the browser only. **Nothing is sent**: `src/lib/forms/submit.ts` is a documented placeholder, and the interface tells the visitor that the submission is not connected yet. The steps to connect a real delivery channel are listed in that file. Update the privacy notice (`privacy` in the dictionaries, currently a draft) before going live.

## Testing

The pages use accessible names (labels, roles, live regions `role="alert"` and `role="status"`), and form labels contain the exact visible text only. They can be tested with the MotionAI framework (`../MotionAI`) through `getByLabel` and `getByRole`.
