# Architecture

## Principles

- **Static first.** Every public page is prerendered for each language at build time (`generateStaticParams` in the `[locale]` root layout). Only the proxy runs per request.
- **Server Components by default.** Client components are limited to interactive parts: mobile navigation, language selector, active link state and forms. Dictionaries stay on the server; client components receive only the strings they need.
- **Typed content.** `en.ts` defines the `Dictionary` type. Other languages must match it exactly, so a missing translation is a build error rather than a blank on the page.
- **Small, reusable components.** UI primitives (`components/ui`) know nothing about content; sections (`components/sections`) receive dictionary slices; pages only compose sections.
- **Stable form values.** Select options submit language-independent keys (`lib/forms/schemas.ts`), ready to be stored by a backend.

## Internationalization

| Concern | Where |
|---|---|
| Supported locales, default locale | `src/i18n/config.ts` |
| Redirect `/` and unprefixed URLs | `src/proxy.ts` (Accept-Language, English by default) |
| Dictionary loading (server only) | `src/i18n/get-dictionary.ts`, `src/i18n/server.ts` |
| hreflang, canonical, Open Graph locale | `src/lib/seo.ts` |
| Language selector (same page, other language) | `src/components/layout/language-switcher.tsx` |

URLs keep the same path in every language (`/en/solutions`, `/fr/solutions`). Localized slugs can be added later in `lib/routes.ts` without touching the pages.

## Future SaaS platform

The public website and the future authenticated application are kept apart:

```
src/app/
  (site)/[locale]/...        public website (this release)
  (platform)/app/...         future authenticated application, own root layout
    dashboard/               suggested entry point: /app/dashboard
  api/...                    future route handlers
```

Already prepared:

- The website uses a route group with its own root layout, so `(platform)` can add another root layout (authenticated shell, different navigation) without affecting public pages.
- `src/proxy.ts` does not touch `/app` and `/api`: locale redirects apply to the public website only. This is also where session checks for `/app` will go.
- `robots.ts` disallows `/app/` and `/api/`.
- Form schemas and the submit contract (`lib/forms`) are framework-agnostic and can be re-used server-side.

Planned modules, in suggested order of implementation (none is implemented in this release):

1. Authentication and customer accounts
2. Customer and project management
3. Application discovery
4. Scope & Complexity Assessment engine (fed by the assessment form data model)
5. Specification Intelligence and Source Code Intelligence
6. Cross-analysis engine (requirements vs. implementation)
7. Gherkin generator and Playwright automation (see the MotionAI framework in `../MotionAI`)
8. CI/CD integration and execution engine
9. Allure reporting
10. Project cost and profitability tracking

Suggested layout for module code, to keep route files thin:

```
src/features/<module>/      domain logic, server actions, components of one module
src/lib/                    cross-cutting utilities (auth client, db client, logging)
```

## Security and privacy

- No secrets in the code. Server-side secrets go in environment variables **without** the `NEXT_PUBLIC_` prefix, and `.env*` files are git-ignored (`.env.example` is the only committed one).
- Inputs are validated on the client today and must be validated again on the server when submission is implemented (same schemas).
- The forms only ask for professional contact details and application information, and they warn visitors not to submit source code, credentials or confidential documents. No upload exists in this release.
- The privacy notice is a draft to be completed (controller, retention, legal basis) before submission is enabled. A cookie consent banner is not needed today: the site sets no cookies and loads no third-party script. Add one before introducing analytics.
