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

| Script                 | Purpose                |
| ---------------------- | ---------------------- |
| `npm run dev`          | Start dev server       |
| `npm run build`        | Production build       |
| `npm run start`        | Serve production build |
| `npm run lint`         | ESLint                 |
| `npm run typecheck`    | TypeScript (no emit)   |
| `npm run format`       | Prettier write         |
| `npm run format:check` | Prettier check         |

## Folder structure

```
src/
  app/                  App Router (page, layout, icons, share image)
    page.tsx            The whole site: one page, one section per menu item
  components/
    ui/                 Shared layout pieces (Button, Container)
    layout/             Header, Footer
    sections/           Page sections (Hero, Products, About, ...)
    products/           Product-specific components
  config/               Site details, contact details, palette
  constants/            Routes, navigation
  data/                 Static placeholder data
  lib/                  Utilities (cn)
  services/             Data access layer (swap for API/DB later)
  types/                Shared TypeScript types
public/
  images/, video/, logo/
```

Import alias: `@/*` maps to `src/*`.

## Branching workflow

There are two long-lived branches:

| Branch        | Purpose                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------ |
| `production`  | Live code. Only changes merged through pull requests land here.                                  |
| `development` | Testing copy. Merge a feature branch in to try it before release, or reset it from `production`. |

For every change:

```bash
git checkout production
git pull
git checkout -b feature/short-description   # or fix/..., chore/...
# ...make the change, commit...
git push -u origin feature/short-description
```

Pushing the branch opens a pull request into `production` automatically
(`.github/workflows/open-pr-to-production.yml`). Review it, then merge. Delete the branch after merging.

To test a branch on `development` first:

```bash
git checkout development
git pull
git merge feature/short-description
git push
```

To reset `development` to match `production` again: `git checkout development && git reset --hard origin/production && git push --force-with-lease`.
