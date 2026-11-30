# Grace Furniture

Next.js 16 + TypeScript + Tailwind CSS v4 storefront.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script                 | Purpose                      |
| ---------------------- | ---------------------------- |
| `npm run dev`          | Start dev server             |
| `npm run build`        | Production build             |
| `npm run start`        | Serve production build       |
| `npm run lint`         | ESLint                       |
| `npm run typecheck`    | TypeScript (no emit)         |
| `npm run format`       | Prettier write               |
| `npm run format:check` | Prettier check               |

## Folder structure

```
src/
  app/                  App Router (routes, layouts, API)
    (marketing)/        about, contact
    (shop)/             products, categories, cart
    api/                Route handlers
  components/
    ui/                 Primitive, reusable UI (Button, Container)
    layout/             Header, Footer
    sections/           Page sections (Hero)
    products/           Product-specific components
  config/               Site config, env access
  constants/            Routes, navigation
  data/                 Static placeholder data
  hooks/                Client hooks
  lib/                  Utilities (cn, formatters)
  services/             Data access layer (swap for API/DB later)
  store/                Global client state (Zustand/Context)
  styles/               Extra CSS beyond globals.css
  types/                Shared TypeScript types
public/
  images/, icons/, fonts/
```

Import alias: `@/*` maps to `src/*`.
