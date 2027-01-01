@AGENTS.md

# Project notes for Claude (Alegría!)

One-page website of Alegría!, a live band from Nordheim am Main (Latin,
Gipsy and Pop in an acoustic sound). German only, "Sie" form. Live at
https://alegria-band.de, hosted on Vercel. Visitors are often on a phone,
and some on old computers.

## Documentation

- At the start of every session read "Start here" in `docs/REMAINING.md`:
  where the work stands, what the band still has to answer, next steps.
- Read `docs/DECISIONS.md` before changing design, colours, fonts, page
  structure, privacy, security or browser support. Do not undo a recorded
  decision unless the owner asks. A new decision gets an entry there in the
  same commit.
- Update `docs/REMAINING.md` at the end of every task.

## Stack

- Next.js 16 (App Router) with `output: 'export'`: a static site, no
  server code runs for visitors. React 18, Tailwind CSS 4, TypeScript.
- TypeScript: `typescript` is an alias for `@typescript/typescript6` (for
  ESLint and the Next.js build); `tsc` (`npm run typecheck`) is TypeScript 7
  from `@typescript/native`. See DECISIONS.
- Older browsers: `browserslist` in package.json and
  `@csstools/postcss-cascade-layers` in postcss.config.mjs. See DECISIONS.
- Security headers live in `vercel.json` (Next.js `headers()` does not
  apply to a static export).

## Structure

```
src/app/page.tsx              the one page: all sections in order
src/app/layout.tsx            fonts, metadata, JSON-LD
src/app/impressum, datenschutz legal pages
src/components/sections/      one component per section
src/components/               shared components (navbar, lite-youtube, ...)
src/data/content.ts           ALL texts and facts (one source of truth)
src/lib/structured-data.ts    JSON-LD built from content.ts
e2e/                          Playwright tests
public/images/                images (video thumbnails are stored here too)
```

## Commands

```bash
npm run dev          # http://localhost:3000
npm run build        # static export to out/
npm run typecheck
npm run lint -- --max-warnings=0
npm run test:e2e     # Playwright, starts the dev server itself
```

- Node 22 (`.nvmrc`). The machine default is Node 20; `nvm use` does not
  carry over between shell commands, so put it in the same command:
  `source ~/.nvm/nvm.sh && nvm use >/dev/null && npm run build`.
- Install packages with the default Node 20 (npm 11). npm 10 (Node 22)
  drops the `libc` lines from package-lock.json. After any install check:
  `git diff package-lock.json | grep -c '^-.*"libc"'` must be 0.
- Never run `npm ci` while a dev server is running (it deletes
  node_modules under it). Stop a server by its pid
  (`ss -ltnp | grep :3000`), never with `pkill -f`.

## Rules

- Content: texts, dates, contact details only in `src/data/content.ts`.
  Components read from there. Every fact is typed once.
- Termine: each event needs `date` ("Sa., 20. März"), `time`, `city`,
  `venue`, `address`. The weekday must match the date;
  `e2e/termine-data.spec.ts` checks it. Newest year first.
- Design: keep colours, fonts and layout unless the owner asks. Use the
  colour tokens in `src/app/globals.css`. No emojis in the UI.
- Accessibility: one h1 per visible layout, contrast at least 4.5:1, text
  links underlined, accessible names contain the visible label.
  `e2e/a11y.spec.ts` (axe) must pass.
- Privacy (DSGVO/TDDDG): no request to another server before consent. The
  only outside content is YouTube, loaded after a click on play; the
  thumbnails are local. `e2e/privacy.spec.ts` checks it. A new service,
  font, embed or script is not done until the Datenschutz text covers it
  and `vercel.json` allows it.
- No cookie banner: the site sets no cookies and stores nothing. Adding
  analytics or anything that stores data changes that; ask first.
- Dependencies: exact versions (`.npmrc`), at least two weeks old, a reason
  for each new one. `npm audit --omit=dev` must find nothing.

## Git

- Feature branches only (`feat/`, `fix/`, `chore/`, `docs/`, `test/`),
  Conventional Commits. `main` is protected: pull request and passing CI
  required, no direct or force pushes, also for admins.
- Pull `main` before creating a branch. Merge `main` into a pushed branch,
  do not rebase it.
- Every pull request: the template's definition of done, screenshots at
  375px and 1440px for visual changes.
- Vercel builds a preview for every branch; production deploys from
  `main` only.

## Agents

In `.claude/agents/`, read only, each writes one report to `docs/reviews/`
(git-ignored).

- reviewer: before every pull request, and for full audits.
- datenschutz: after adding any service, embed, font or script, after
  changing legal texts, and once a month.
- seo: after changing texts, Termine or metadata, and once a month.
- visual-checker: after layout or styling changes.
