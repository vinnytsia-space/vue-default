# Vue Default

A pre-rendered business site for Vue 3: a landing page, top bar, footer and not-found page, in Ukrainian and
English, light and dark, ready for GitHub Pages and for Capacitor. Every page is static HTML with its title,
description, canonical link, social tags and JSON-LD, then hydrates into a single-page app.

Stack: Vue 3, Vite, Vue Router, vite-ssg, TypeScript, Tailwind CSS 4, Vitest, and the `@wawjs/vue-*` packages of
App ITKP (`@wawjs/vue-core`, `@wawjs/vue-translate`, `@wawjs/vue-prime`, `@wawjs/vue-default`).

## Start a project

```bash
git clone https://github.com/vinnytsia-space/vue-default.git PROJECT_NAME
cd PROJECT_NAME
rm -rf .git
git init
npm install
npm start
```

Then set your company in `src/data/company/company.json`, your logo and favicon in `src/assets/`, your colors in
`src/styles/_theme.scss`, your domain in `CNAME`, and push to a new repository:

```bash
git add --all
git commit -m "feat: first version"
git remote add origin https://github.com/vinnytsia-space/PROJECT_NAME.git
git push -u origin master
```

In the repository settings choose Pages > Source: GitHub Actions; `.github/workflows/deploy.yml` builds and
publishes the site on every push to `master`.

## Commands

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm start`         | development server                            |
| `npm run build`     | builds and pre-renders every page into `dist` |
| `npm run preview`   | serves the built site                         |
| `npm test`          | unit tests                                    |
| `npm run typecheck` | TypeScript                                    |

## Structure

```text
src/app/pages/        one folder per page (landing, not-found)
src/app/layouts/      top bar and footer
src/app/feature/      logic per domain (company)
src/app/shared/       UI used in several places
src/data/             bundled content (company profile)
src/i18n/             translations, keyed by the English text
src/environments/     public settings (languages, default language)
src/styles/           Tailwind entry and design tokens
src/assets/           public files
```

Coding agents: read `node_modules/@wawjs/vue-default/AI.md` first.

## License

MIT
