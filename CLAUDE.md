# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio/blog site for João Vitor Soares, built with Angular 20 (standalone components, signals) and Bootstrap 5. No backend: all content (translations, experience, projects, blog posts) lives in TypeScript files.

## Commands

- `npm start` (`ng serve`): dev server at http://localhost:4200
- `npm run build`: production build to `dist/website/browser`. Production budgets apply: initial bundle warns at 500kB and errors at 1MB; **per-component CSS warns at 4kB and errors at 8kB**. Put shared styles in `src/styles.css`, not component CSS.
- `npm test` (`ng test`): Karma + Jasmine in Chrome. Run one spec with `ng test --include src/app/preferences.spec.ts`. Add `--watch=false` for a single run.
- No linter is configured. Prettier settings are in `package.json` (HTML uses the `angular` parser). `.editorconfig` uses 2-space indent and single quotes in TS.

## Deployment

Every push to `main` deploys to Azure Static Web Apps (`.github/workflows/azure-static-web-apps-*.yml`): `npm ci`, then `npm run build`, then upload `dist/website/browser`. CI runs no tests, so a broken build or blown budget on `main` stops the deploy.

## Architecture

- **Bootstrap**: `src/main.ts` → `App` (`src/app/app.ts`), a shell of nav menu + `<router-outlet>` + footer. Providers are in `app.config.ts`, and routes are in `app.routes.ts`. Blog routes are lazy-loaded with `loadComponent`. The Home page embeds `LatestPosts`, `Services` and `Contact` as child components; there are no separate projects or contact routes (the nav links to `/#contact`).
- **i18n is custom, not Angular i18n.** `LanguageService` (`src/app/language.service.ts`) holds a `language` signal (`'en' | 'pt-BR'`, default `en`) and one flat `translations` dictionary per language. Templates call `languageService.t('key')`, and a missing key renders as the key itself. Any new user-facing string needs a key in **both** `pt-BR` and `en`. Component data, such as the experience list in `home.ts`, often stores translation keys instead of text.
- **Page titles**: route `title` values are translation keys. `AppTitleStrategy` translates them, uses the post's own title for `blog/:slug`, and appends the site name. It reapplies the title when the language changes.
- **Theming**: `ThemeService` sets `data-theme="light|dark"` on `<html>` (default `light`). Colors are CSS custom properties in `src/styles.css` under `:root` and `[data-theme='dark']`. Use these variables instead of hard-coded colors. The palette is neutral with one violet accent (`--primary`) kept for links, focus and hover; home sections share the `.section` layout (label column + content, hairline on top) from `styles.css`.
- **Preferences**: language and theme are saved in `localStorage` (`language`, `theme`). Invalid saved values fall back to the defaults without being overwritten. `src/app/preferences.spec.ts` covers this behavior.
- **Blog**: posts are static data in `src/app/blog/posts.ts`. Each `Post` has a `slug`, an ISO `date`, `tags`, and `content` for both languages, made of typed `PostBlock`s (`p`, `h2`, `list`, `quote`, `code`). Longer code samples are top-level template-string constants. `sortedPosts`, `findPost`, `readingMinutes` and `formatPostDate` are the helpers. `rich-text.ts` renders inline `` `code` `` and `**bold**`, and has a small regex syntax highlighter for `csharp | json | sql`. Its output is bound with `[innerHTML]`. It escapes HTML first, but it is meant only for trusted local content. To support a new code language, extend `CodeLanguage` and add a pattern in `rich-text.ts`.
- **Static assets**: `public/` is served from the site root. CV PDFs (`public/cv/`) are chosen by language in `home.ts`.
