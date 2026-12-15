# vue-default: agent guide

The Vue constructor of App ITKP: a pre-rendered business site (landing page, top bar, footer, not-found page) in
Ukrainian (default) and English, and the package `@wawjs/vue-default` (`projects/vue-default`) that holds its SEO
helpers, the vite-ssg pre-render options and the guides for coding agents. The Vue counterpart of
`ngx/ngx-default` and `react-default`.

Source: private `CrackerakiUA/vue-default`. Public copies, one per organization, are written by `update-orgs.yml`
(`<org>/vue-default`, live at `vue.<site>`). Live demo of master's look: `https://vue.webart.work`.

Rule order: `../../AGENTS.md` (workspace), `../AGENTS.md` (App ITKP: sections 1 to 3, 12 and 13), then this file.
Plan and progress: `../plans/react-vue.md`, `../roadmap.md`. A site made from the template reads
`node_modules/@wawjs/vue-default/AI.md` and its `ai/` guides.

## Kind

A **site** (App ITKP section 1): every route without a parameter is pre-rendered at build time by vite-ssg and
hydrated in the browser. Capacitor is prepared (`capacitor.config.ts`, `webDir: dist`); native platforms are added
per project.

Stack: Vue 3 (`<script setup lang="ts">`), Vite, Vue Router, vite-ssg with `@unhead/vue`, TypeScript `strict`
(`vue-tsc`), Tailwind 4 plus SCSS, Vitest, `@wawjs/vue-core`, `@wawjs/vue-translate`, `@wawjs/vue-prime`, all at
exact published versions.

## Layout

```text
src/app/
  app.vue                     meta defaults, html lang, viewport, site head, top bar, router view, footer
  app.routes.ts               lazy routes; the catch-all route is the not-found page
  app.config.ts               translate config (both dictionaries bundled), vue-prime options
  feature/company/            company.json typed and normalized; useCompany() gives texts and routeMeta(path)
  feature/prime/              the vue-prime theme ([data-mode='dark'] selector, primevue CSS layer)
  layouts/topbar, footer      shell; the language menu is a vue-prime Menu (unstyled, Tailwind pass-through)
  pages/landing, not-found
  shared/site-head            author, og:site_name, og:locale, JSON-LD
src/data/company/company.json the company profile, texts per language in "localized"
src/environments/             environment.prod.ts (languages, default language); environment.ts spreads it
src/main.ts                   ViteSSG entry: router, head, translations, vue-prime
vite.config.ts                ssgOptions from defaultSsgOptions() of @wawjs/vue-default/ssg
projects/vue-default/         the package (src, ai guides, docs); built with tsc into dist
documentation/                maintainer docs and org overrides (removed from the org copies)
```

Pre-rendering and hydration follow `../vue-app/AGENTS.md` ("How pre-rendering works"). The vite-ssg options come
from `defaultSsgOptions()` in the package, so the template and sites made from it share one implementation: it sets
`<html lang>` and `data-startup-language` from the environment, moves the not-found page to `404.html` and writes
`sitemap.xml`, `robots.txt` and `llms.txt`. The language menu is a popup, so the page needs no vue-prime styles
in the pre-rendered HTML; a page that renders a styled vue-prime component adds its styles there (see vue-app).

## Rules

- The package changes through a pull request with a changeset (`.changeset/README.md`); the app and the package
  share one version (`scripts/sync-version.mjs`). Releases: `documentation/package-release-workflow.md`.
- The app uses the **published** `@wawjs/vue-default` (exact version), never `projects/` by path, so the org
  copies, which have no `projects/`, build the same way. A package change reaches the app after its release.
- Everything an org copy needs must live under `src/` or the root files that `update-orgs.yml` keeps. Org
  branches hold only overrides (`documentation/org-override-branches.md`).
- Render the same thing on the server and in the first browser render: storage, the theme and the date are read
  in `onMounted` or behind `useHydrated()`.
- Every string through `t()`, Ukrainian in `src/i18n/ua.json` (`i18n.spec.ts` checks it); no em dash anywhere.
- Mobile first: check every change at 375 px and desktop width, light and dark, Ukrainian and English.

## Commands

| Command                | What it does                                                        |
| ---------------------- | ------------------------------------------------------------------- |
| `npm start`            | development server                                                  |
| `npm run build`        | vite-ssg: browser and server builds, pre-render into `dist`         |
| `npm run preview`      | serves `dist` (workspace launch entry `vue-default`)                |
| `npm test`             | Vitest: the app (with a server render of each page) and the package |
| `npm run typecheck`    | `vue-tsc`                                                           |
| `npm run build:lib`    | builds the package into `projects/vue-default/dist`                 |
| `npm run format:check` | Prettier                                                            |

## Changes

The first commit went straight to `master`; every later change is a pull request with a Copilot review, CI
watched to the end. The owner merges, also the release pull request. A push to `master` runs "Update Orgs".
