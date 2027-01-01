# Remaining

## Start here (next session)

1. `git checkout main && git pull`; Node 22 for npm commands (CLAUDE.md,
   "Commands").
2. `gh pr list` for open pull requests, including Dependabot.
3. Ask the owner whether the band has answered the questions below.
4. Every change on its own branch from a fresh `main`, with the pull
   request template.

State on 2027-01-01: open pull requests, in merge order:

1. #7 privacy: local video thumbnails, Datenschutz text
2. #8 security headers (builds on #7)
3. #9 dependency updates, CI on Node 22, Dependabot. Before merging,
   switch the required status checks on `main` from `build (20.x)` to
   `build` and `audit`.
4. #10 accessibility checks and fixes, PR template (builds on #8; needs
   Node 22 from #9)
5. #11 structured data (independent). Open question: separate pages per
   Termin, which Google needs for event rich results.
6. #12: CLAUDE.md, agents, docs.

## Waiting on the band

- Impressum and Datenschutz: full postal address of Gerd "Benno" Hofmann
  (required by § 5 DDG). The placeholder was removed on request.
- A legal check of the Datenschutz text is advisable.
- Termine 2027, entered as interpreted: Winterzauber 17:00 - 20:30 Uhr
  (source said "17: 20:30"), Honky Tonk "ab 19:00 Uhr" (source said
  "19:00 - 12:00"), Ochsenfurt postcode 97199.
- 2026 Bad Kissingen: "Bismarkstraße" is probably "Bismarckstraße".
- Whether the band has existed ~40 years (TODO at the top of content.ts).

## Next steps (code)

1. Lighthouse CI with mobile budgets (after #9, which changes ci.yml).
2. Prettier: 37 files are not formatted; format the repo in one commit,
   then add `npm run format:check` to CI.
3. Remove old files: DESIGN_PASS_SUMMARY.md, DESIGN_SYSTEM.md,
   screenshot-kontakt.mjs, verify-object-contain.mjs (check first that
   nothing uses them).
4. After #11 is live: Google Rich Results Test and Search Console.
5. Monthly: datenschutz and seo agents.
