# AGENTS.md

## Project

AgencyRadar24 — Next.js web app. Current repo has minimal project docs; inspect code before implementing.

## Source of truth

- GitHub is the source of truth.
- Work on feature branches only.
- Do not commit secrets, `.env*`, local build output, or deployment tokens.

## Runtime

- Node/npm project with `package-lock.json`; use npm commands.
- Next.js 16 / React 19. Treat framework APIs as current and verify docs/patterns in installed packages when unsure.

## Commands

- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Start: `npm run start`

## Verification

- At minimum run `npm run lint` for code changes.
- Run `npm run build` before treating production-facing changes as done.
- Add real tests before relying on automated correctness for business logic; this repo currently does not expose a test script.

## Architecture rules

- Inspect `app/`, `components/`, and config files before broad changes.
- Prefer existing Next.js/Tailwind/component patterns.
- Keep changes scoped; do not introduce new state/data layers without a concrete reason.

## Definition of Done

- Lint passes.
- Build passes when runtime or route behavior changed.
- No secrets committed.
- PR/body includes test plan and known risks.
