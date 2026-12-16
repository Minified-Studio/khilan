# Khilan

Khilan is a home construction and renovation platform. Its website will introduce the company and support customers through project discovery, planning, and booking.

## Project structure

```text
app/                    Next.js App Router routes, layouts, and route-level UI
components/
  layout/               Shared site shell components
  ui/                   Reusable, domain-agnostic UI components
features/               Domain-specific components, data access, and types
  booking/
  customers/
  deals/
  estimator/
  pricing/
  projects/
lib/                    Shared infrastructure and utilities
types/                  Types shared across features
public/                 Static assets
docs/                   Product and engineering documentation
```

Keep route entry points in `app/` focused on composing feature components. Put business rules and UI specific to a capability in its `features/<name>/` module; reserve `components/` for UI shared across multiple features. Keep shared infrastructure in `lib/`, and add to `types/` only for types used by multiple modules. Prefer Server Components by default, adding client-side code only where browser interaction requires it.

The product roadmap is in [docs/PRODUCT_PLAN.md](docs/PRODUCT_PLAN.md).

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

```bash
npm run lint
npm run build
```

## Languages

The site is served in Bangla (default) and English under /bn and /en. Copy lives in lib/i18n/dictionaries/bn.ts (source) and en.ts (must match its shape). Add a string to both, then read it with getDictionary(lang) in server components or useI18n() in client components. proxy.ts redirects bare URLs to the saved language (NEXT_LOCALE cookie) or Bangla.
