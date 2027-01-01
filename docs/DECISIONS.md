# Decisions

Recorded decisions for the Alegría! website. Do not undo one without the
owner asking. Newest topics at the end of each section.

## Content

- One page with sections (Bandvorstellung, Musiker, Termine, Fotos,
  Videos, Kontakt) plus Impressum and Datenschutz.
- German only, "Sie" form.
- All texts and facts live in `src/data/content.ts`, typed once.
- Termine are grouped by year, newest year first and open by default.
  Only one year is open at a time. Dates are written "Sa., 20. März"; the
  weekday must match the date (tested).

## Design

- Colours and fonts as in `src/app/globals.css` (primary #bd221e,
  Playfair Display for headings, Lato for text).
- 2027-01-01, accessibility: text that failed 4.5:1 contrast uses the same
  colour at a higher opacity (footer ink 70%, Kontakt labels full cream,
  hero location pill full red, video note ink 70%). Text links are
  underlined. (PR #10)

## Privacy (DSGVO, TDDDG)

- No cookie banner. The site sets no cookies, stores nothing in the
  browser and uses no analytics. Keep it that way, or add a consent
  solution and update the Datenschutz text first. (2027-01-01)
- No request to another server before consent. YouTube videos use a
  click-to-play facade: the thumbnails are stored in
  `public/images/video_thumbnails/`, and youtube-nocookie.com loads only
  after a click on play. A note under the videos says so. (PR #7)
- Fonts are self-hosted through next/font.
- The Datenschutz text names the controller (Gerd "Benno" Hofmann),
  Vercel as host (EU-US Data Privacy Framework), YouTube, the rights and
  the BayLDA as the supervisory authority. (PR #7)

## Security

- Security headers in `vercel.json` (static export: Next.js `headers()`
  does not apply). CSP allows only this site plus youtube-nocookie.com
  frames; `'unsafe-inline'` for scripts and styles because Next.js writes
  inline scripts and styles into the static HTML. HSTS stays as Vercel
  sends it, without preload. (PR #8)
- `main` is protected: pull request and passing CI required, no direct
  or force pushes, also for admins. No required approvals (one developer).

## Browser support

- Works in browsers from about 2021 (Chrome 88, Safari 14, Firefox 78).
  `browserslist` in package.json compiles the JavaScript down;
  `@csstools/postcss-cascade-layers` removes Tailwind's `@layer`, which
  older browsers ignore entirely. The lightbox CSS is imported in
  `globals.css` so it keeps its priority after flattening. Tested in
  Chromium 93 and 109. (PR #6)
- Not supported: Internet Explorer, Windows XP/Vista, iPhone 6 and older,
  Android 7.0 and older (TLS and certificate limits).

## Tooling

- TypeScript: `typescript` is aliased to `@typescript/typescript6`
  because typescript-eslint and the Next.js build need the TypeScript API,
  which TypeScript 7 does not have; `tsc` is TypeScript 7 from
  `@typescript/native`. `experimental.useTypeScriptCli` is off because it
  needs a `tsc` binary in the `typescript` package. (PR #5)
- ESLint flat config (`eslint.config.mjs`), `next lint` no longer exists.
- Node 22 (`.nvmrc`), exact dependency versions (`.npmrc`), Dependabot
  with a 14-day cooldown. (PR #9)

## SEO

- JSON-LD: one MusicGroup and one MusicEvent per Termin, built from
  `content.ts` at build time, with the Europe/Berlin offset. (PR #11)
