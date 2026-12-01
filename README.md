# Access Desk live game

Standalone mobile game with a Cloudflare Pages Function, a dedicated D1 database, and a password-protected live results panel. The public deployment uses Direct Upload and is not connected to a Git provider.

Guests and organisers can select English, French, or German. The selection is remembered in the browser. All 15 requests, explanations, game controls, results, and admin labels are translated; the language choice does not change the answer key or the question timer.

## Develop and verify

Use Node 24.19.0 and pnpm 11.25.0. Run `pnpm install --frozen-lockfile`, `pnpm typecheck`, `pnpm test`, and `pnpm build`.

For local Pages development, create an ignored `.dev.vars` file with `ADMIN_PASSWORD` and `ADMIN_SESSION_KEY` (at least 16 and 32 characters). Initialize local D1 with `pnpm exec wrangler d1 execute access-desk-live-game --local --file schema.sql`, then run `pnpm dev`.

## Deploy

The existing Pages project and D1 binding are declared in `wrangler.jsonc`. Set `ADMIN_PASSWORD` and `ADMIN_SESSION_KEY` as Pages secrets in the Cloudflare dashboard. Never commit their values. Initialize a new remote D1 once with `pnpm exec wrangler d1 execute access-desk-live-game --remote --file schema.sql`. To publish an update, run `pnpm build` followed by `pnpm exec wrangler pages deploy dist --project-name access-desk-live-game --branch main`.

Guest scores are stored in the dedicated D1. The admin panel refreshes every three seconds. The first case has no timer; cases 2–15 have 40 seconds each. Only the first completed run counts toward the ranking.
