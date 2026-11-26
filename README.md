# FreshCart Storefront

A bilingual FreshCart storefront built with Next.js 16 App Router, TypeScript, Tailwind CSS 4, and shadcn/ui.

## Run locally

```bash
npm run dev
```

Open `/en` for English or `/ar` for Arabic.

## Project structure

```text
src/
├── app/
│   ├── [locale]/
│   │   ├── (store)/              # Store routes with shared header and footer
│   │   ├── (auth)/               # Login and account recovery routes
│   │   └── layout.tsx            # Locale, language direction, metadata
│   ├── globals.css               # Tailwind theme and storefront styling
│   └── favicon.ico
├── components/
│   ├── layout/                   # Responsive store header and full footer
│   ├── providers/                # Locale switcher and theme control
│   ├── shared/                   # Cross-feature UI such as placeholders
│   ├── storefront/               # Reusable storefront components, including ProductCard
│   └── ui/                       # shadcn/ui primitives
├── features/
│   └── storefront/
│       └── home/                 # Home page composition and sections
│           └── sections/         # Benefits, categories, promos, newsletter/app
├── i18n/
│   ├── dictionaries/             # Arabic and English copy/content
│   └── config.ts
├── lib/                          # Shared utilities
└── proxy.ts                      # Locale-aware redirects
```

The home screen is split into independent sections so each area can be styled and maintained without turning the route page into a large component. Shared store chrome lives in `components/layout`; reusable storefront UI such as `ProductCard` lives in `components/storefront`.
